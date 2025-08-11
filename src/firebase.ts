'use client'

import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyD-7cKnShY_YH7KMsFR-ePqyX1c1MIZv88",
  authDomain: "container-2681c.firebaseapp.com",
  projectId: "container-2681c",
  storageBucket: "container-2681c.firebasestorage.app",
  messagingSenderId: "58697717685",
  appId: "1:58697717685:web:0389ebe060d9ad6d60ebfc",
  measurementId: "G-Y3RQ3GMP2P"
}

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const microsoftProvider = new OAuthProvider("microsoft.com");