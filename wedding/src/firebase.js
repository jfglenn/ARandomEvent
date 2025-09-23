// firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";

if (window.location.hostname === "localhost") {
  self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
}



const firebaseConfig = {
  apiKey: "AIzaSyAePid-uRzv52uiPKBnraLyHsOZGVpYxZo",
  authDomain: "arandomevent-1317c.firebaseapp.com",
  projectId: "arandomevent-1317c",
  storageBucket: "arandomevent-1317c.firebasestorage.app",
  messagingSenderId: "82938702541",
  appId: "1:82938702541:web:2b357881d4ef7b1e179784",
  measurementId: "G-BLZVKP24HN"
};

const app = initializeApp(firebaseConfig);

// initialize App Check BEFORE using Firestore:
const appCheck = initializeAppCheck(app, {
  provider: new ReCaptchaV3Provider(process.env.VUE_APP_RECAPTCHA_SITE_KEY), // public site key
  isTokenAutoRefreshEnabled: true
});

// Initialize Firestore and export it
export const db = getFirestore(app);
