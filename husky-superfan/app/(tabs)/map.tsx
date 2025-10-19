import React from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { useLocalSearchParams } from 'expo-router';

const HTML = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link
  rel="stylesheet"
  href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
/>
<style>
  html, body, #map {
    height: 100%;
    margin: 0;
    padding: 0;
  }
  .custom-popup {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
         .custom-popup h3 {
           margin: 0 0 8px 0;
           color: #4B2E83;
           font-size: 16px;
         }
  .custom-popup p {
    margin: 4px 0;
    font-size: 14px;
    color: #666;
  }
         .price-badge {
           background: #4B2E83;
           color: white;
           padding: 4px 8px;
           border-radius: 12px;
           font-size: 12px;
           font-weight: bold;
           display: inline-block;
           margin-top: 8px;
         }
</style>
</head>
<body>
<div id="map"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
  // UW area centered on Husky Stadium
  const map = L.map('map').setView([47.6553, -122.3035], 15);
  
  // Add OpenStreetMap tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  const tailgates = [
    {
      id: "uw-oregon-fb",
      title: "Husky Football Tailgate - UW vs Oregon",
      when: "Nov 23, 2025 • 2:00 PM",
      locationName: "Husky Stadium Parking Lot E1",
      lat: 47.6553,
      lng: -122.3035,
      price: 15,
      guests: "23/50 guests"
    },
    {
      id: "uw-bball",
      title: "Basketball Game Pre-Party",
      when: "Dec 15, 2025 • 6:30 PM",
      locationName: "Alaska Airlines Arena Parking",
      lat: 47.6553,
      lng: -122.3035,
      price: 0,
      guests: "18/30 guests"
    },
    {
      id: "uw-ohio-fb",
      title: "UW vs Ohio State Tailgate",
      when: "Sep 27, 2025 • 4:00 PM",
      locationName: "Husky Stadium Parking Lot E3",
      lat: 47.6553,
      lng: -122.3035,
      price: 20,
      guests: "42/75 guests"
    }
  ];

  // Add markers for each tailgate
  tailgates.forEach(t => {
    const marker = L.marker([t.lat, t.lng]).addTo(map);
    
    const popupContent = \`
      <div class="custom-popup">
        <h3>\${t.title}</h3>
        <p><strong>When:</strong> \${t.when}</p>
        <p><strong>Location:</strong> \${t.locationName}</p>
        <p><strong>Guests:</strong> \${t.guests}</p>
        <div class="price-badge">\${t.price === 0 ? 'FREE' : '$' + t.price}</div>
      </div>
    \`;
    
    marker.bindPopup(popupContent, {
      maxWidth: 300,
      className: 'custom-popup'
    });
  });

  // Add a custom icon for UW
  const uwIcon = L.divIcon({
    className: 'uw-marker',
    html: '🏈',
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });

  // Add UW Stadium marker
  L.marker([47.6553, -122.3035], { icon: uwIcon }).addTo(map)
    .bindPopup('<b>Husky Stadium</b><br/>University of Washington');
</script>
</body>
</html>
`;

export default function MapScreen() {
  const params = useLocalSearchParams<{ focus?: string }>();
  
  return (
    <View style={{ flex: 1 }}>
      <WebView
        originWhitelist={["*"]}
        javaScriptEnabled
        domStorageEnabled
        source={{ html: HTML }}
        style={{ flex: 1 }}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.warn('WebView error: ', nativeEvent);
        }}
        onHttpError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.warn('WebView HTTP error: ', nativeEvent);
        }}
      />
    </View>
  );
}

// No styles needed for WebView implementation
