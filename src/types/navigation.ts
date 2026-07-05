/**
 * Navigation Type Definitions
 *
 * Centralized param list types for type-safe navigation.
 * Every navigator and screen references these types.
 */

// ─── Auth Stack ───────────────────────────────────────────
export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
};

// ─── Workout Stack ────────────────────────────────────────
export type WorkoutStackParamList = {
  WorkoutMain: undefined;
  MuscleGroupList: { categoryId: string; categoryName: string };
  ExerciseList: { muscleGroupId: string; muscleGroupName: string };
};

// ─── Progress Stack ───────────────────────────────────────
export type ProgressStackParamList = {
  ProgressMain: undefined;
};

// ─── Achievements Stack ───────────────────────────────────
export type AchievementsStackParamList = {
  AchievementsMain: undefined;
};

// ─── Profile Stack ────────────────────────────────────────
export type ProfileStackParamList = {
  ProfileMain: undefined;
  Settings: undefined;
};

// ─── Main Tab Navigator ──────────────────────────────────
export type MainTabParamList = {
  Workout: undefined;
  Progress: undefined;
  Profile: undefined;
};

// ─── Root Navigator ──────────────────────────────────────
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};
