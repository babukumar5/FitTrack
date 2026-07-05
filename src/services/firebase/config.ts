/**
 * Firebase Configuration
 *
 * Initializes the Firebase JS SDK using environment variables.
 * Values are loaded from .env via Expo's EXPO_PUBLIC_ prefix convention.
 *
 * @see https://docs.expo.dev/guides/environment-variables/
 * @see https://firebase.google.com/docs/web/setup
 */
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
// @ts-expect-error — getReactNativePersistence exists at runtime in Firebase v12
//                     but type definitions are currently missing this export.
import { initializeAuth, getReactNativePersistence, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Validate that required config values are present
const requiredKeys: (keyof typeof firebaseConfig)[] = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'appId',
];

for (const key of requiredKeys) {
  if (!firebaseConfig[key]) {
    console.error(
      `[Firebase] Missing required config: ${key}. ` +
        'Check your .env file has the correct EXPO_PUBLIC_FIREBASE_* variables.'
    );
  }
}

// Prevent re-initialization during hot-reload
const app: FirebaseApp =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Use initializeAuth with AsyncStorage persistence for React Native.
// This is required for auth state to persist across app restarts in Expo Go.
// Note: initializeAuth must only be called once; on hot-reload getApp() is reused
//       but auth is already initialized.
let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  // Auth was already initialized (hot-reload) — retrieve the existing instance
  const { getAuth } = require('firebase/auth');
  auth = getAuth(app);
}

export { auth };
export const db: Firestore = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);

export default app;
