import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  // getAuth() throws at import time on an empty key, which breaks `next build`
  // when env vars are absent. Requests still fail at runtime until a real key is set.
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_APIKEY || "missing-api-key",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTHDOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECTID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGEBUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGINGSEMDERID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APPID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASURMENTID,
};

if (!process.env.NEXT_PUBLIC_FIREBASE_APIKEY) {
  console.warn("Firebase env vars are not set; see README for required variables.");
}

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
