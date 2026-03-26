import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyPlaceholderKey_DO_NOT_USE",
  authDomain: "kheloyaar-placeholder.firebaseapp.com",
  databaseURL: "https://kheloyaar-placeholder.firebaseio.com",
  projectId: "kheloyaar-placeholder",
  storageBucket: "kheloyaar-placeholder.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};

let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export const auth = getAuth(app);
export const rtdb = getDatabase(app);
export const db = getFirestore(app);
