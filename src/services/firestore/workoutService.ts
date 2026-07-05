import { 
  collection, 
  doc, 
  setDoc, 
  getDoc,
  getDocs, 
  query, 
  orderBy, 
  deleteDoc, 
  updateDoc 
} from 'firebase/firestore';
import { db } from '../firebase/config';
import type { 
  DailyWorkoutLog, 
  WorkoutCategory, 
  MuscleGroup, 
  ExerciseDefinition 
} from '../../types/workout';

const getDailyLogsRef = (userId: string) => collection(db, `users/${userId}/daily_logs`);
const getCustomCategoriesRef = (userId: string) => collection(db, `users/${userId}/custom_categories`);
const getCustomMuscleGroupsRef = (userId: string) => collection(db, `users/${userId}/custom_muscle_groups`);
const getCustomExercisesRef = (userId: string) => collection(db, `users/${userId}/custom_exercises`);

export const workoutService = {
  // ─── Daily Logs ────────────────────────────────────────────────
  async fetchDailyLog(userId: string, date: string): Promise<DailyWorkoutLog | null> {
    const ref = doc(getDailyLogsRef(userId), date);
    const snapshot = await getDoc(ref);
    if (snapshot.exists()) {
      return snapshot.data() as DailyWorkoutLog;
    }
    return null;
  },

  async updateDailyLog(userId: string, date: string, log: DailyWorkoutLog): Promise<void> {
    const ref = doc(getDailyLogsRef(userId), date);
    await setDoc(ref, log, { merge: true });
  },

  // ─── Custom Categories ──────────────────────────────────────────
  async fetchCustomCategories(userId: string): Promise<WorkoutCategory[]> {
    const q = query(getCustomCategoriesRef(userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as WorkoutCategory);
  },

  async addCustomCategory(userId: string, category: Omit<WorkoutCategory, 'id' | 'isCustom'>): Promise<WorkoutCategory> {
    const ref = doc(getCustomCategoriesRef(userId));
    const newCategory: WorkoutCategory = {
      ...category,
      id: ref.id,
      isCustom: true,
    };
    await setDoc(ref, newCategory);
    return newCategory;
  },

  // ─── Custom Muscle Groups ───────────────────────────────────────
  async fetchCustomMuscleGroups(userId: string): Promise<MuscleGroup[]> {
    const q = query(getCustomMuscleGroupsRef(userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as MuscleGroup);
  },

  async addCustomMuscleGroup(userId: string, muscleGroup: Omit<MuscleGroup, 'id' | 'isCustom'>): Promise<MuscleGroup> {
    const ref = doc(getCustomMuscleGroupsRef(userId));
    const newMuscleGroup: MuscleGroup = {
      ...muscleGroup,
      id: ref.id,
      isCustom: true,
    };
    await setDoc(ref, newMuscleGroup);
    return newMuscleGroup;
  },

  // ─── Custom Exercises ───────────────────────────────────────────
  async fetchCustomExercises(userId: string): Promise<ExerciseDefinition[]> {
    const q = query(getCustomExercisesRef(userId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as ExerciseDefinition);
  },

  async addCustomExercise(userId: string, exercise: Omit<ExerciseDefinition, 'id' | 'createdAt' | 'isCustom'>): Promise<ExerciseDefinition> {
    const ref = doc(getCustomExercisesRef(userId));
    const newExercise: ExerciseDefinition = {
      ...exercise,
      id: ref.id,
      createdAt: Date.now(),
      isCustom: true,
    };
    await setDoc(ref, newExercise);
    return newExercise;
  },
  
  async deleteCustomExercise(userId: string, exerciseId: string): Promise<void> {
    const ref = doc(getCustomExercisesRef(userId), exerciseId);
    await deleteDoc(ref);
  },
  
  async updateCustomExercise(userId: string, exerciseId: string, updates: Partial<ExerciseDefinition>): Promise<void> {
    const ref = doc(getCustomExercisesRef(userId), exerciseId);
    await updateDoc(ref, updates);
  }
};
