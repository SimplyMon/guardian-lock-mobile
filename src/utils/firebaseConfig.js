// src/utils/firebaseConfig.ts
import { initializeApp, getApp, getApps } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getDatabase } from "firebase/database";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDrZ-nKqUqQi7qhDS4FQRoyw1ghaYn_yvA",
  authDomain: "guardian-lock.firebaseapp.com",
  databaseURL:
    "https://guardian-lock-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "guardian-lock",
  storageBucket: "guardian-lock.appspot.com",
  messagingSenderId: "317878590127",
  appId: "1:317878590127:web:dcdb4e3f2111de4fc7125a",
  measurementId: "G-DZ93BLC6CW",
};

// Initialize Firebase only once
if (getApps().length === 0) {
  console.log("Initializing Firebase");
  initializeApp(firebaseConfig);
} else {
  console.log("Firebase already initialized");
}

const app = getApp();

// Initialize Firebase Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

const database = getDatabase(app);

// Export Firebase services
export { app, auth, database };
