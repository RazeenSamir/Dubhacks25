const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc } = require('firebase/firestore');

// Firebase config (you'll need to replace with your actual config)
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const sampleTailgates = [
  {
    name: "Husky Football Tailgate - UW vs Oregon",
    description: "Join us for the biggest game of the season! Food, drinks, and great company.",
    location: {
      latitude: 47.6553,
      longitude: -122.3035,
      address: "Husky Stadium Parking Lot E1"
    },
    date: "2024-11-23",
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
    name: "Basketball Game Pre-Party",
    description: "Pre-game celebration before the basketball match. Free food and drinks!",
    location: {
      latitude: 47.6553,
      longitude: -122.3035,
      address: "Alaska Airlines Arena Parking"
    },
    date: "2024-12-15",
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
    name: "Graduation Celebration Tailgate",
    description: "Celebrate the graduating class with food, music, and memories!",
    location: {
      latitude: 47.6553,
      longitude: -122.3035,
      address: "Red Square"
    },
    date: "2024-06-15",
    time: "12:00",
    hostId: "host3",
    hostName: "Class of 2024",
    maxGuests: 100,
    currentGuests: 67,
    price: 10,
    tags: ["graduation", "celebration", "seniors"],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const sampleExperiences = [
  {
    name: "Campus Tour for New Students",
    description: "Join our guided tour of the beautiful UW campus. Learn about history and traditions.",
    location: {
      latitude: 47.6553,
      longitude: -122.3035,
      address: "Red Square, University of Washington"
    },
    date: "2024-09-15",
    time: "10:00",
    organizerId: "org1",
    organizerName: "UW Admissions Office",
    maxParticipants: 25,
    currentParticipants: 12,
    price: 0,
    category: "academic",
    tags: ["campus", "new-students", "tour"],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    name: "Husky Pride Photo Session",
    description: "Professional photos with the Husky mascot and campus landmarks.",
    location: {
      latitude: 47.6553,
      longitude: -122.3035,
      address: "Drumheller Fountain"
    },
    date: "2024-10-20",
    time: "15:00",
    organizerId: "org2",
    organizerName: "UW Photography Club",
    maxParticipants: 15,
    currentParticipants: 8,
    price: 5,
    category: "social",
    tags: ["photos", "mascot", "memories"],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    name: "Study Group: Advanced Calculus",
    description: "Collaborative study session for MATH 126. Bring your textbooks and questions!",
    location: {
      latitude: 47.6553,
      longitude: -122.3035,
      address: "Odegaard Undergraduate Library"
    },
    date: "2024-11-10",
    time: "19:00",
    organizerId: "org3",
    organizerName: "Math Study Group",
    maxParticipants: 20,
    currentParticipants: 14,
    price: 0,
    category: "academic",
    tags: ["study", "math", "collaborative"],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

async function seedFirestore() {
  try {
    console.log('Starting to seed Firestore...');
    
    // Add tailgates
    for (const tailgate of sampleTailgates) {
      const docRef = await addDoc(collection(db, 'tailgates'), tailgate);
      console.log('Added tailgate with ID:', docRef.id);
    }
    
    // Add experiences
    for (const experience of sampleExperiences) {
      const docRef = await addDoc(collection(db, 'experiences'), experience);
      console.log('Added experience with ID:', docRef.id);
    }
    
    console.log('Firestore seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding Firestore:', error);
  }
}

seedFirestore();
