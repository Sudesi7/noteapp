// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

// ✅ Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCK6JIt6r5fu0rdaZF8OJg8uwhdd_b9nqw",
  authDomain: "noteapp-39f4d.firebaseapp.com",
  projectId: "noteapp-39f4d",
  storageBucket: "noteapp-39f4d.firebasestorage.app",
  messagingSenderId: "231817828813",
  appId: "1:231817828813:web:f280209ea9f92db6368c84",
  measurementId: "G-41LQKVFHVT",
  databaseURL: "https://noteapp-39f4d-default-rtdb.asia-southeast1.firebasedatabase.app/"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const realtimeDB = getDatabase(app);
