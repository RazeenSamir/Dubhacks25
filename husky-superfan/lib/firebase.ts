import Constants from "expo-constants";
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyD1Tj4UGIlIepazl-D4K9NVTpxYuQ5VLus",
  authDomain: "husky-superfan.firebaseapp.com",
  projectId: "husky-superfan",
  storageBucket: "husky-superfan.firebasestorage.app",
  messagingSenderId: "762511967763",
  appId: "1:762511967763:web:474d467ab364fd141021e6",
};

// Initialize Firebase


const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
