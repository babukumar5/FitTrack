import { create } from 'zustand';
import type { 
  DailyWorkoutLog, 
  WorkoutCategory, 
  MuscleGroup, 
  ExerciseDefinition 
} from '../types/workout';
import { 
  DEFAULT_CATEGORIES, 
  DEFAULT_MUSCLE_GROUPS, 
  DEFAULT_EXERCISES 
} from '../types/workout';
import { workoutService } from '../services/firestore/workoutService';
import { useAuthStore } from './useAuthStore';

// Helper to get today's date in YYYY-MM-DD
export const getTodayDateString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

interface WorkoutState {
  // Static + Custom Data
  categories: WorkoutCategory[];
  muscleGroups: MuscleGroup[];
  exercises: ExerciseDefinition[];
  
  // Active Daily Log
  dailyLog: DailyWorkoutLog | null;
  currentDate: string; // YYYY-MM-DD
  
  isLoading: boolean;
  error: string | null;

  // Actions
  initialize: () => Promise<void>;
  
  // Daily Log Actions
  loadDailyLog: (dateStr?: string) => Promise<void>;
  incrementSet: (exerciseId: string, muscleGroupId: string, categoryId: string) => Promise<void>;
  decrementSet: (exerciseId: string, muscleGroupId: string, categoryId: string) => Promise<void>;
  
  // Custom Data Actions
  addCustomCategory: (name: string, description: string) => Promise<void>;
  addCustomMuscleGroup: (categoryId: string, name: string) => Promise<void>;
  addCustomExercise: (muscleGroupId: string, name: string) => Promise<void>;
  updateCustomExercise: (exerciseId: string, name: string) => Promise<void>;
  deleteCustomExercise: (exerciseId: string) => Promise<void>;
  
  clearWorkoutData: () => void;
}

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
  categories: DEFAULT_CATEGORIES,
  muscleGroups: DEFAULT_MUSCLE_GROUPS,
  exercises: DEFAULT_EXERCISES,
  
  dailyLog: null,
  currentDate: getTodayDateString(),
  
  isLoading: false,
  error: null,

  initialize: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    set({ isLoading: true, error: null });
    try {
      // Fetch custom definitions
      const [customCats, customMuscles, customExercises] = await Promise.all([
        workoutService.fetchCustomCategories(user.uid),
        workoutService.fetchCustomMuscleGroups(user.uid),
        workoutService.fetchCustomExercises(user.uid)
      ]);
      
      set({
        categories: [...DEFAULT_CATEGORIES, ...customCats],
        muscleGroups: [...DEFAULT_MUSCLE_GROUPS, ...customMuscles],
        exercises: [...DEFAULT_EXERCISES, ...customExercises],
      });
      
      // Load today's log by default
      await get().loadDailyLog(getTodayDateString());
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  loadDailyLog: async (dateStr = getTodayDateString()) => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    set({ isLoading: true, currentDate: dateStr });
    
    try {
      const log = await workoutService.fetchDailyLog(user.uid, dateStr);
      if (log) {
        set({ dailyLog: log, isLoading: false });
      } else {
        // Create an empty log for today if it doesn't exist yet
        const emptyLog: DailyWorkoutLog = {
          id: dateStr,
          userId: user.uid,
          date: dateStr,
          exerciseSets: {},
          muscleGroupTotals: {},
          categoryTotals: {},
          overallTotal: 0,
          lastUpdated: Date.now()
        };
        set({ dailyLog: emptyLog, isLoading: false });
      }
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  incrementSet: async (exerciseId, muscleGroupId, categoryId) => {
    const user = useAuthStore.getState().user;
    const { dailyLog, currentDate } = get();
    if (!user || !dailyLog) return;
    
    // Check if the date has changed (e.g. past midnight)
    const today = getTodayDateString();
    if (today !== currentDate) {
      await get().loadDailyLog(today);
      // Wait for load to finish and call increment again on new day
      return get().incrementSet(exerciseId, muscleGroupId, categoryId);
    }
    
    const newLog = { ...dailyLog };
    newLog.exerciseSets[exerciseId] = (newLog.exerciseSets[exerciseId] || 0) + 1;
    newLog.muscleGroupTotals[muscleGroupId] = (newLog.muscleGroupTotals[muscleGroupId] || 0) + 1;
    newLog.categoryTotals[categoryId] = (newLog.categoryTotals[categoryId] || 0) + 1;
    newLog.overallTotal += 1;
    newLog.lastUpdated = Date.now();
    
    // Optimistic Update
    set({ dailyLog: newLog });
    
    try {
      await workoutService.updateDailyLog(user.uid, currentDate, newLog);
    } catch (e) {
      // Revert if error? For now just log it
      console.error("Failed to update daily log", e);
    }
  },

  decrementSet: async (exerciseId, muscleGroupId, categoryId) => {
    const user = useAuthStore.getState().user;
    const { dailyLog, currentDate } = get();
    if (!user || !dailyLog) return;
    
    // Check if the date has changed
    const today = getTodayDateString();
    if (today !== currentDate) {
      await get().loadDailyLog(today);
      return get().decrementSet(exerciseId, muscleGroupId, categoryId);
    }
    
    const currentSets = dailyLog.exerciseSets[exerciseId] || 0;
    if (currentSets <= 0) return; // Cannot decrement below 0
    
    const newLog = { ...dailyLog };
    newLog.exerciseSets[exerciseId] -= 1;
    newLog.muscleGroupTotals[muscleGroupId] = Math.max(0, (newLog.muscleGroupTotals[muscleGroupId] || 0) - 1);
    newLog.categoryTotals[categoryId] = Math.max(0, (newLog.categoryTotals[categoryId] || 0) - 1);
    newLog.overallTotal = Math.max(0, newLog.overallTotal - 1);
    newLog.lastUpdated = Date.now();
    
    // Optimistic Update
    set({ dailyLog: newLog });
    
    try {
      await workoutService.updateDailyLog(user.uid, currentDate, newLog);
    } catch (e) {
      console.error("Failed to update daily log", e);
    }
  },

  addCustomCategory: async (name, description) => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    try {
      const newCat = await workoutService.addCustomCategory(user.uid, { name, description });
      set(state => ({ categories: [...state.categories, newCat] }));
    } catch (e: any) {
      set({ error: e.message });
    }
  },
  
  addCustomMuscleGroup: async (categoryId, name) => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    try {
      const newMg = await workoutService.addCustomMuscleGroup(user.uid, { categoryId, name });
      set(state => ({ muscleGroups: [...state.muscleGroups, newMg] }));
    } catch (e: any) {
      set({ error: e.message });
    }
  },
  
  addCustomExercise: async (muscleGroupId, name) => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    try {
      const newEx = await workoutService.addCustomExercise(user.uid, { muscleGroupId, name });
      set(state => ({ exercises: [newEx, ...state.exercises] }));
    } catch (e: any) {
      set({ error: e.message });
    }
  },
  
  updateCustomExercise: async (exerciseId, name) => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    set(state => ({
      exercises: state.exercises.map(ex => ex.id === exerciseId ? { ...ex, name } : ex)
    }));
    
    try {
      await workoutService.updateCustomExercise(user.uid, exerciseId, { name });
    } catch (e: any) {
      set({ error: e.message });
    }
  },
  
  deleteCustomExercise: async (exerciseId) => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    set(state => ({
      exercises: state.exercises.filter(ex => ex.id !== exerciseId)
    }));
    
    try {
      await workoutService.deleteCustomExercise(user.uid, exerciseId);
    } catch (e: any) {
      set({ error: e.message });
    }
  },

  clearWorkoutData: () => {
    set({ 
      categories: DEFAULT_CATEGORIES,
      muscleGroups: DEFAULT_MUSCLE_GROUPS,
      exercises: DEFAULT_EXERCISES,
      dailyLog: null,
      error: null 
    });
  }
}));
