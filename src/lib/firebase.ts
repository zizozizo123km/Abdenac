import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "nacero-8199e",
  appId: "1:362369948125:web:c73d4507a1714a1f18be34",
  apiKey: "AIzaSyDKZ5mVnoggVlqft1P6iwk4GKA-2vATG3U",
  authDomain: "nacero-8199e.firebaseapp.com",
  storageBucket: "nacero-8199e.firebasestorage.app",
  messagingSenderId: "362369948125",
  measurementId: "G-1RX57TMKBS"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
