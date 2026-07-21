import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCvnGeqmeRWb1d89XQ00v0Yk_qz4n2058U",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "lisan-blog.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "lisan-blog",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "lisan-blog.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "807655637244",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:807655637244:web:dde5cf792ce1192394d779",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-Y7DZ5F89R3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
