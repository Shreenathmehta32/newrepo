
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
      "projectId": "studio-5335541692-4652e",
      "appId": "1:436107358322:web:9b43a2a43bc36bdedcd2eb",
      "storageBucket": "studio-5335541692-4652e.firebasestorage.app",
      "apiKey": "AIzaSyDqEu-wn1St8Rcc0B7pPq89G3rn51jm9AM",
      "authDomain": "studio-5335541692-4652e.firebaseapp.com",
      "messagingSenderId": "436107358322"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
