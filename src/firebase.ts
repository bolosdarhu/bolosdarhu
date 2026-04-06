// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCdarLsmXhsx5cBegs_rqRk2RpM9O1rvnk",
  authDomain: "bolos-da-rhu.firebaseapp.com",
  projectId: "bolos-da-rhu",
  storageBucket: "bolos-da-rhu.firebasestorage.app",
  messagingSenderId: "328288148548",
  appId: "1:328288148548:web:64dd5a93719143c7793011",
  measurementId: "G-FTYMHGH62B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
export const auth = getAuth(app);
