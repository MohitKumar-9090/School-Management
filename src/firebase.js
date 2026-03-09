import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyB74NPM8V30dgUMkEHrBwJQ9FB5K_VzU-w',
  authDomain: 'school-project-7f9cc.firebaseapp.com',
  projectId: 'school-project-7f9cc',
  storageBucket: 'school-project-7f9cc.firebasestorage.app',
  messagingSenderId: '986762578239',
  appId: '1:986762578239:web:b26abfe648617101e66b8a',
  measurementId: 'G-TLHGB5WNSR',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export default app;
