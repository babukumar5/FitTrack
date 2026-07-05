/**
 * Auth Store (Zustand)
 *
 * Manages authentication state globally.
 * Business logic is separated — this store only holds state and simple setters.
 * Firebase interactions happen in services/firebase/, not here.
 */
import { create } from 'zustand';

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface AuthState {
  /** Current authenticated user, null if logged out */
  user: User | null;
  /** True during initial auth check on app boot */
  isLoading: boolean;
  /** True when a login/signup request is in progress */
  isAuthenticating: boolean;

  // ─── Actions ──────────────────────────────────────────
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setAuthenticating: (authenticating: boolean) => void;
  reset: () => void;
}

const initialState = {
  user: null,
  isLoading: true,
  isAuthenticating: false,
};

export const useAuthStore = create<AuthState>((set) => ({
  ...initialState,

  setUser: (user) => set({ user, isLoading: false }),

  setLoading: (isLoading) => set({ isLoading }),

  setAuthenticating: (isAuthenticating) => set({ isAuthenticating }),

  reset: () => set(initialState),
}));
