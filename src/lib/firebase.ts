// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDqEu-wn1St8Rcc0B7pPq89G3rn51jm9AM",
  authDomain: "studio-5335541692-4652e.firebaseapp.com",
  projectId: "studio-5335541692-4652e",
  storageBucket: "studio-5335541692-4652e.firebasestorage.app",
  messagingSenderId: "436107358322",
  appId: "1:436107358322:web:9b43a2a43bc36bdedcd2eb",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
