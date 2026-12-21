import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";

export const isFirebaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_FIREBASE_APIKEY && process.env.NEXT_PUBLIC_FIREBASE_PROJECTID
);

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

if (!isFirebaseConfigured) {
  console.warn("Firebase env vars are not set; see README for required variables.");
}

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

if (process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATORS === "true") {
  // Next can evaluate this module more than once per process (server layers, HMR),
  // and connecting the same instance twice throws.
  const g = globalThis as typeof globalThis & { __cre8Emulated?: WeakSet<object> };
  g.__cre8Emulated ??= new WeakSet();
  if (!g.__cre8Emulated.has(db)) {
    connectAuthEmulator(auth, "http://127.0.0.1:9095", { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", 8085);
    g.__cre8Emulated.add(db);
  }
}
