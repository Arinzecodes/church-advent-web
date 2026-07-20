// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCitpE3steDGktvPhwOKsLeod_x1YLLpBY",
  authDomain: "church-of-the-advent.firebaseapp.com",
  projectId: "church-of-the-advent",
  storageBucket: "church-of-the-advent.firebasestorage.app",
  messagingSenderId: "753074260247",
  appId: "1:753074260247:web:65f14706b154ef8aa00f52"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export the specific services we need
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);