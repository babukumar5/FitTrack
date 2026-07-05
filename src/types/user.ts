/**
 * User Types
 *
 * Firestore user document shape and related types.
 */
export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  height: number | null; // cm
  weight: number | null; // kg
  goalWeight: number | null; // kg
  workoutDays: number[]; // 0=Sun, 1=Mon, ..., 6=Sat
  createdAt: Date;
  updatedAt: Date;
}

export interface UserStats {
  totalWorkouts: number;
  totalReps: number;
  currentStreak: number;
  longestStreak: number;
  personalRecords: number;
}
