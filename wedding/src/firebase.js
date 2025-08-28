// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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
const db = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);