import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth }      from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAozcx4ht7DwN0U4lXAeu4P1lPNP8i_tqo",
  authDomain: "agroalert-2ca7a.firebaseapp.com",
  projectId: "agroalert-2ca7a",
  storageBucket: "agroalert-2ca7a.firebasestorage.app",
  messagingSenderId: "201844845644",
  appId: "1:201844845644:web:4e516c1a949e170ca2d8e9"
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

export const auth = getAuth(app);
export const db   = getFirestore(app);
export default app;
