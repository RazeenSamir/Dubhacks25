import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { router } from 'expo-router';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Tailgate, Experience } from '@/lib/types';

export default function HomeScreen() {
  const [tailgates, setTailgates] = useState<Tailgate[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      // Temporarily use hardcoded data while Firestore is being set up
      const hardcodedTailgates: Tailgate[] = [
        {
          id: '1',
          name: "Husky Football Tailgate - UW vs Oregon",
          description: "Join us for the biggest game of the season! Food, drinks, and great company.",
          location: {
            latitude: 47.6553,
            longitude: -122.3035,
            address: "Husky Stadium Parking Lot E1"
          },
          date: "2025-11-23",
          time: "14:00",
          hostId: "host1",
          hostName: "UW Alumni Association",
          maxGuests: 50,
          currentGuests: 23,
          price: 15,
          tags: ["football", "alumni", "food"],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: '2',
          name: "Basketball Game Pre-Party",
          description: "Pre-game celebration before the basketball match. Free food and drinks!",
          location: {
            latitude: 47.6553,
            longitude: -122.3035,
            address: "Alaska Airlines Arena Parking"
          },
          date: "2025-12-15",
          time: "18:30",
          hostId: "host2",
          hostName: "Student Activities Board",
          maxGuests: 30,
          currentGuests: 18,
          price: 0,
          tags: ["basketball", "students", "free"],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: '3',
          name: "UW vs Ohio State Tailgate",
          description: "Big game against the Buckeyes! Join us for the ultimate pre-game experience with food, drinks, and Husky spirit!",
          location: {
            latitude: 47.6553,
            longitude: -122.3035,
            address: "Husky Stadium Parking Lot E3"
          },
          date: "2025-09-27",
          time: "16:00",
          hostId: "host3",
          hostName: "Husky Football Club",
          maxGuests: 75,
          currentGuests: 42,
          price: 20,
          tags: ["football", "ohio-state", "big-game"],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];

      const hardcodedExperiences: Experience[] = [
        {
          id: '1',
          name: "Meet & Greet with Jonah Coleman",
          description: "Meet UW's star running back Jonah Coleman! Get autographs, take photos, and hear about his journey to the Huskies.",
          location: {
            latitude: 47.6553,
            longitude: -122.3035,
            address: "Husky Stadium, Player Lounge"
          },
          date: "2025-10-05",
          time: "14:00",
          organizerId: "org1",
          organizerName: "UW Athletics",
          maxParticipants: 30,
          currentParticipants: 18,
          price: 15,
          category: "sports",
          tags: ["football", "autograph", "meet-greet"],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: '2',
          name: "Autograph Session with Demond Williams",
          description: "Get your memorabilia signed by UW's starting quarterback Demond Williams! Bring your jerseys, footballs, or photos.",
          location: {
            latitude: 47.6553,
            longitude: -122.3035,
            address: "Husky Stadium, Team Store"
          },
          date: "2025-10-12",
          time: "16:30",
          organizerId: "org2",
          organizerName: "UW Football Program",
          maxParticipants: 25,
          currentParticipants: 22,
          price: 20,
          category: "sports",
          tags: ["football", "autograph", "quarterback"],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: '3',
          name: "Haircut with Adam Mohammed",
          description: "Get a fresh cut from UW football player Adam Mohammed! Professional styling and great conversation about football.",
          location: {
            latitude: 47.6553,
            longitude: -122.3035,
            address: "Student Union Building, Barbershop"
          },
          date: "2025-10-18",
          time: "13:00",
          organizerId: "org3",
          organizerName: "UW Football Team",
          maxParticipants: 12,
          currentParticipants: 8,
          price: 25,
          category: "social",
          tags: ["haircut", "football", "personal"],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setTailgates(hardcodedTailgates);
      setExperiences(hardcodedExperiences);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleTailgatePress = (tailgate: Tailgate) => {
    router.push({
      pathname: '/(tabs)/map',
      params: { focus: `${tailgate.location.latitude},${tailgate.location.longitude}` }
    });
  };

  const handleExperiencePress = () => {
    router.push('/(tabs)/experiences');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4A90E2" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>Husky Superfan</Text>
        <Text style={styles.subtitle}>Your UW Community Hub</Text>
      </View>

      {/* Tailgates Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Tailgates</Text>
        {tailgates.map((tailgate) => (
          <TouchableOpacity
            key={tailgate.id}
            style={styles.tailgateCard}
            onPress={() => handleTailgatePress(tailgate)}
          >
            <View style={styles.tailgateHeader}>
              <Text style={styles.tailgateName}>{tailgate.name}</Text>
              <Text style={styles.tailgatePrice}>
                {tailgate.price === 0 ? 'FREE' : `$${tailgate.price}`}
              </Text>
            </View>
            <Text style={styles.tailgateDescription}>{tailgate.description}</Text>
            <View style={styles.tailgateInfo}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Date:</Text>
                <Text style={styles.infoValue}>{formatDate(tailgate.date)}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Time:</Text>
                <Text style={styles.infoValue}>{formatTime(tailgate.time)}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Location:</Text>
                <Text style={styles.infoValue}>{tailgate.location.address}</Text>
              </View>
            </View>
            <View style={styles.tailgateFooter}>
              <Text style={styles.guestCount}>
                {tailgate.currentGuests}/{tailgate.maxGuests} guests
              </Text>
              <Text style={styles.tapHint}>Tap to view on map</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Experiences Preview Section */}
      <View style={styles.section}>
        <View style={styles.experiencesHeader}>
          <Text style={styles.sectionTitle}>Featured Experiences</Text>
          <TouchableOpacity onPress={handleExperiencePress}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        {experiences.map((experience) => (
          <View key={experience.id} style={styles.experienceCard}>
            <View style={styles.experienceHeader}>
              <Text style={styles.experienceName}>{experience.name}</Text>
            </View>
            <Text style={styles.experienceDescription}>{experience.description}</Text>
            <View style={styles.experienceInfo}>
              <Text style={styles.experienceDate}>
                {formatDate(experience.date)} at {formatTime(experience.time)}
              </Text>
              <Text style={styles.experiencePrice}>
                {experience.price === 0 ? 'FREE' : `$${experience.price}`}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#4B2E83',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 15,
  },
  experiencesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  seeAllText: {
    fontSize: 16,
    color: '#4B2E83',
    fontWeight: '600',
  },
  tailgateCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tailgateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  tailgateName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E1E1E',
    flex: 1,
    marginRight: 10,
  },
  tailgatePrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4B2E83',
  },
  tailgateDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  tailgateInfo: {
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    width: 60,
  },
  infoValue: {
    fontSize: 14,
    color: '#1E1E1E',
    flex: 1,
  },
  tailgateFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  guestCount: {
    fontSize: 12,
    color: '#666',
  },
  tapHint: {
    fontSize: 12,
    color: '#4B2E83',
    fontStyle: 'italic',
  },
  experienceCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  experienceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E1E1E',
    flex: 1,
    marginRight: 10,
  },
  experienceCategory: {
    fontSize: 12,
    color: '#4B2E83',
    backgroundColor: '#B7A57A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    textTransform: 'capitalize',
  },
  experienceDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  experienceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  experienceDate: {
    fontSize: 12,
    color: '#666',
  },
  experiencePrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4B2E83',
  },
});
