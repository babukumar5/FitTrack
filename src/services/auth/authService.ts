/**
 * Auth Service
 *
 * Encapsulates all Firebase Authentication operations.
 * Separates Firebase specifics from our UI and State Management.
 */
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User as FirebaseUser,
} from 'firebase/auth';
import { auth } from '../firebase/config';
import { useAuthStore, type User } from '../../stores/useAuthStore';
import { getAuthErrorMessage } from '../../utils/authErrors';

/**
 * Maps a Firebase user to our app's User interface.
 */
const mapUser = (firebaseUser: FirebaseUser | null): User | null => {
  if (!firebaseUser) return null;
  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email,
    displayName: firebaseUser.displayName,
    photoURL: firebaseUser.photoURL,
  };
};

/**
 * Initializes the Firebase authentication listener.
 * This should be called once when the app boots.
 */
export const initAuthListener = () => {
  const { setUser } = useAuthStore.getState();

  return onAuthStateChanged(auth, (firebaseUser) => {
    setUser(mapUser(firebaseUser));
  });
};

export const login = async (email: string, password: string): Promise<void> => {
  const { setAuthenticating } = useAuthStore.getState();
  try {
    setAuthenticating(true);
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  } finally {
    setAuthenticating(false);
  }
};

export const signup = async (email: string, password: string): Promise<void> => {
  const { setAuthenticating } = useAuthStore.getState();
  try {
    setAuthenticating(true);
    await createUserWithEmailAndPassword(auth, email, password);
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  } finally {
    setAuthenticating(false);
  }
};

export const logout = async (): Promise<void> => {
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  }
};

export const forgotPassword = async (email: string): Promise<void> => {
  const { setAuthenticating } = useAuthStore.getState();
  try {
    setAuthenticating(true);
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  } finally {
    setAuthenticating(false);
  }
};
