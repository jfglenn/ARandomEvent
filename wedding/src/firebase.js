// firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAePid-uRzv52uiPKBnraLyHsOZGVpYxZo",
  authDomain: "arandomevent-1317c.firebaseapp.com",
  projectId: "arandomevent-1317c",
  storageBucket: "arandomevent-1317c.firebasestorage.app",
  messagingSenderId: "82938702541",
  appId: "1:82938702541:web:2b357881d4ef7b1e179784",
  measurementId: "G-BLZVKP24HN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore and export it
export const db = getFirestore(app);
