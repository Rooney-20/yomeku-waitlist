import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// COLLE TA CONFIG FIREBASE ICI (celle de l'étape 3)
const firebaseConfig = {
  apiKey: "AIzaSyD5IZLQLtWyI1CiYZm_NMCjm7DUckwsq9U",
  authDomain: "yomeku-2d06c.firebaseapp.com",
  projectId: "yomeku-2d06c",
  storageBucket: "yomeku-2d06c.firebasestorage.app",
  messagingSenderId: "622368957101",
  appId: "1:622368957101:web:8b74452dd037ba321b5c24"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);