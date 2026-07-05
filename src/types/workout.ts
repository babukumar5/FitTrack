export interface WorkoutCategory {
  id: string; // 'gym', 'calisthenics', 'yoga', etc
  name: string;
  description: string;
  isCustom?: boolean;
}

export interface MuscleGroup {
  id: string;
  categoryId: string;
  name: string;
  isCustom?: boolean;
}

export interface ExerciseDefinition {
  id: string;
  muscleGroupId: string;
  name: string;
  createdAt?: number;
  isCustom?: boolean;
}

export interface DailyWorkoutLog {
  id: string; // YYYY-MM-DD
  userId: string;
  date: string; // YYYY-MM-DD
  exerciseSets: Record<string, number>; // exerciseId -> sets completed
  muscleGroupTotals: Record<string, number>; // muscleGroupId -> total sets
  categoryTotals: Record<string, number>; // categoryId -> total sets
  overallTotal: number;
  lastUpdated: number;
}

// ─── Default Data ───────────────────────────────────────

export const DEFAULT_CATEGORIES: WorkoutCategory[] = [
  { id: 'gym', name: 'Gym', description: 'Build Strength & Muscle' },
  { id: 'calisthenics', name: 'Calisthenics', description: 'Bodyweight Training' },
  { id: 'yoga', name: 'Yoga', description: 'Mobility & Flexibility' },
];

export const DEFAULT_MUSCLE_GROUPS: MuscleGroup[] = [
  { id: 'chest', categoryId: 'gym', name: 'Chest' },
  { id: 'back', categoryId: 'gym', name: 'Back' },
  { id: 'shoulders', categoryId: 'gym', name: 'Shoulders' },
  { id: 'biceps', categoryId: 'gym', name: 'Biceps' },
  { id: 'triceps', categoryId: 'gym', name: 'Triceps' },
  { id: 'legs', categoryId: 'gym', name: 'Legs' },
  { id: 'core', categoryId: 'gym', name: 'Core' },
  { id: 'cardio', categoryId: 'gym', name: 'Cardio' },
];

export const DEFAULT_EXERCISES: ExerciseDefinition[] = [
  // Chest
  { id: 'bench_press', muscleGroupId: 'chest', name: 'Bench Press' },
  { id: 'incline_bench_press', muscleGroupId: 'chest', name: 'Incline Bench Press' },
  { id: 'decline_bench_press', muscleGroupId: 'chest', name: 'Decline Bench Press' },
  { id: 'dumbbell_bench_press', muscleGroupId: 'chest', name: 'Dumbbell Bench Press' },
  { id: 'incline_dumbbell_press', muscleGroupId: 'chest', name: 'Incline Dumbbell Press' },
  { id: 'machine_chest_press', muscleGroupId: 'chest', name: 'Machine Chest Press' },
  { id: 'cable_fly', muscleGroupId: 'chest', name: 'Cable Fly' },
  { id: 'chest_fly', muscleGroupId: 'chest', name: 'Chest Fly' },
  { id: 'push_ups', muscleGroupId: 'chest', name: 'Push Ups' },
  { id: 'dips', muscleGroupId: 'chest', name: 'Dips' },

  // Back
  { id: 'pull_ups', muscleGroupId: 'back', name: 'Pull Ups' },
  { id: 'lat_pulldown', muscleGroupId: 'back', name: 'Lat Pulldown' },
  { id: 'barbell_row', muscleGroupId: 'back', name: 'Barbell Row' },
  { id: 'seated_cable_row', muscleGroupId: 'back', name: 'Seated Cable Row' },
  { id: 't_bar_row', muscleGroupId: 'back', name: 'T-Bar Row' },
  { id: 'deadlift', muscleGroupId: 'back', name: 'Deadlift' },
  { id: 'dumbbell_row', muscleGroupId: 'back', name: 'Dumbbell Row' },
  { id: 'face_pull', muscleGroupId: 'back', name: 'Face Pull' },
  { id: 'straight_arm_pulldown', muscleGroupId: 'back', name: 'Straight Arm Pulldown' },
  { id: 'hyperextension', muscleGroupId: 'back', name: 'Hyperextension' },

  // Shoulders
  { id: 'overhead_press', muscleGroupId: 'shoulders', name: 'Overhead Press' },
  { id: 'arnold_press', muscleGroupId: 'shoulders', name: 'Arnold Press' },
  { id: 'lateral_raise', muscleGroupId: 'shoulders', name: 'Lateral Raise' },
  { id: 'front_raise', muscleGroupId: 'shoulders', name: 'Front Raise' },
  { id: 'rear_delt_fly', muscleGroupId: 'shoulders', name: 'Rear Delt Fly' },
  { id: 'upright_row', muscleGroupId: 'shoulders', name: 'Upright Row' },
  { id: 'machine_shoulder_press', muscleGroupId: 'shoulders', name: 'Machine Shoulder Press' },
  { id: 'dumbbell_press', muscleGroupId: 'shoulders', name: 'Dumbbell Press' },
  { id: 'shrugs', muscleGroupId: 'shoulders', name: 'Shrugs' },
  { id: 'cable_lateral_raise', muscleGroupId: 'shoulders', name: 'Cable Lateral Raise' },

  // Biceps
  { id: 'barbell_curl', muscleGroupId: 'biceps', name: 'Barbell Curl' },
  { id: 'ez_bar_curl', muscleGroupId: 'biceps', name: 'EZ Bar Curl' },
  { id: 'dumbbell_curl', muscleGroupId: 'biceps', name: 'Dumbbell Curl' },
  { id: 'hammer_curl', muscleGroupId: 'biceps', name: 'Hammer Curl' },
  { id: 'concentration_curl', muscleGroupId: 'biceps', name: 'Concentration Curl' },
  { id: 'cable_curl', muscleGroupId: 'biceps', name: 'Cable Curl' },
  { id: 'incline_curl', muscleGroupId: 'biceps', name: 'Incline Curl' },
  { id: 'preacher_curl', muscleGroupId: 'biceps', name: 'Preacher Curl' },
  { id: 'reverse_curl', muscleGroupId: 'biceps', name: 'Reverse Curl' },
  { id: 'spider_curl', muscleGroupId: 'biceps', name: 'Spider Curl' },

  // Triceps
  { id: 'pushdown', muscleGroupId: 'triceps', name: 'Pushdown' },
  { id: 'overhead_extension', muscleGroupId: 'triceps', name: 'Overhead Extension' },
  { id: 'skull_crushers', muscleGroupId: 'triceps', name: 'Skull Crushers' },
  { id: 'close_grip_bench_press', muscleGroupId: 'triceps', name: 'Close Grip Bench Press' },
  { id: 'rope_pushdown', muscleGroupId: 'triceps', name: 'Rope Pushdown' },
  { id: 'kickback', muscleGroupId: 'triceps', name: 'Kickback' },
  { id: 'bench_dips', muscleGroupId: 'triceps', name: 'Bench Dips' },
  { id: 'dumbbell_extension', muscleGroupId: 'triceps', name: 'Dumbbell Extension' },
  { id: 'machine_dip', muscleGroupId: 'triceps', name: 'Machine Dip' },
  { id: 'cable_overhead_extension', muscleGroupId: 'triceps', name: 'Cable Overhead Extension' },

  // Legs
  { id: 'squat', muscleGroupId: 'legs', name: 'Squat' },
  { id: 'leg_press', muscleGroupId: 'legs', name: 'Leg Press' },
  { id: 'romanian_deadlift', muscleGroupId: 'legs', name: 'Romanian Deadlift' },
  { id: 'leg_extension', muscleGroupId: 'legs', name: 'Leg Extension' },
  { id: 'leg_curl', muscleGroupId: 'legs', name: 'Leg Curl' },
  { id: 'walking_lunges', muscleGroupId: 'legs', name: 'Walking Lunges' },
  { id: 'bulgarian_split_squat', muscleGroupId: 'legs', name: 'Bulgarian Split Squat' },
  { id: 'standing_calf_raise', muscleGroupId: 'legs', name: 'Standing Calf Raise' },
  { id: 'seated_calf_raise', muscleGroupId: 'legs', name: 'Seated Calf Raise' },
  { id: 'hack_squat', muscleGroupId: 'legs', name: 'Hack Squat' },

  // Core
  { id: 'plank', muscleGroupId: 'core', name: 'Plank' },
  { id: 'side_plank', muscleGroupId: 'core', name: 'Side Plank' },
  { id: 'hanging_leg_raise', muscleGroupId: 'core', name: 'Hanging Leg Raise' },
  { id: 'crunch', muscleGroupId: 'core', name: 'Crunch' },
  { id: 'bicycle_crunch', muscleGroupId: 'core', name: 'Bicycle Crunch' },
  { id: 'russian_twist', muscleGroupId: 'core', name: 'Russian Twist' },
  { id: 'mountain_climber', muscleGroupId: 'core', name: 'Mountain Climber' },
  { id: 'ab_wheel_rollout', muscleGroupId: 'core', name: 'Ab Wheel Rollout' },
  { id: 'reverse_crunch', muscleGroupId: 'core', name: 'Reverse Crunch' },
  { id: 'flutter_kicks', muscleGroupId: 'core', name: 'Flutter Kicks' },

  // Cardio
  { id: 'running', muscleGroupId: 'cardio', name: 'Running' },
  { id: 'walking', muscleGroupId: 'cardio', name: 'Walking' },
  { id: 'cycling', muscleGroupId: 'cardio', name: 'Cycling' },
  { id: 'rowing', muscleGroupId: 'cardio', name: 'Rowing' },
  { id: 'stair_climber', muscleGroupId: 'cardio', name: 'Stair Climber' },
  { id: 'jump_rope', muscleGroupId: 'cardio', name: 'Jump Rope' },
  { id: 'hiit', muscleGroupId: 'cardio', name: 'HIIT' },
  { id: 'elliptical', muscleGroupId: 'cardio', name: 'Elliptical' },
  { id: 'swimming', muscleGroupId: 'cardio', name: 'Swimming' },
  { id: 'sprint', muscleGroupId: 'cardio', name: 'Sprint' },
];
