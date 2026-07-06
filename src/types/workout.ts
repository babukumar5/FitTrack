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

  // Calisthenics
  { id: 'c_push', categoryId: 'calisthenics', name: 'Push' },
  { id: 'c_pull', categoryId: 'calisthenics', name: 'Pull' },
  { id: 'c_legs', categoryId: 'calisthenics', name: 'Legs' },
  { id: 'c_core', categoryId: 'calisthenics', name: 'Core' },
  { id: 'c_skills', categoryId: 'calisthenics', name: 'Skills' },
  { id: 'c_cardio', categoryId: 'calisthenics', name: 'Cardio' },

  // Yoga
  { id: 'y_beginner', categoryId: 'yoga', name: 'Beginner' },
  { id: 'y_intermediate', categoryId: 'yoga', name: 'Intermediate' },
  { id: 'y_advanced', categoryId: 'yoga', name: 'Advanced' },
  { id: 'y_flexibility', categoryId: 'yoga', name: 'Flexibility' },
  { id: 'y_balance', categoryId: 'yoga', name: 'Balance' },
  { id: 'y_relaxation', categoryId: 'yoga', name: 'Relaxation' },
  { id: 'y_breathing', categoryId: 'yoga', name: 'Breathing' },
  { id: 'y_mobility', categoryId: 'yoga', name: 'Mobility' },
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

  // --- Calisthenics ---
  // Push
  { id: 'c_push_ups', muscleGroupId: 'c_push', name: 'Push Ups' },
  { id: 'c_dips', muscleGroupId: 'c_push', name: 'Dips' },
  { id: 'c_pseudo_push_ups', muscleGroupId: 'c_push', name: 'Pseudo Push Ups' },
  { id: 'c_diamond_push_ups', muscleGroupId: 'c_push', name: 'Diamond Push Ups' },
  { id: 'c_archer_push_ups', muscleGroupId: 'c_push', name: 'Archer Push Ups' },
  { id: 'c_pike_push_ups', muscleGroupId: 'c_push', name: 'Pike Push Ups' },
  { id: 'c_handstand_push_ups', muscleGroupId: 'c_push', name: 'Handstand Push Ups' },
  { id: 'c_ring_push_ups', muscleGroupId: 'c_push', name: 'Ring Push Ups' },
  { id: 'c_planche_lean', muscleGroupId: 'c_push', name: 'Planche Lean' },
  { id: 'c_planche_push_ups', muscleGroupId: 'c_push', name: 'Planche Push Ups' },

  // Pull
  { id: 'c_pull_ups', muscleGroupId: 'c_pull', name: 'Pull Ups' },
  { id: 'c_chin_ups', muscleGroupId: 'c_pull', name: 'Chin Ups' },
  { id: 'c_australian_pull_ups', muscleGroupId: 'c_pull', name: 'Australian Pull Ups' },
  { id: 'c_muscle_ups', muscleGroupId: 'c_pull', name: 'Muscle Ups' },
  { id: 'c_front_lever_pulls', muscleGroupId: 'c_pull', name: 'Front Lever Pulls' },
  { id: 'c_front_lever_rows', muscleGroupId: 'c_pull', name: 'Front Lever Rows' },
  { id: 'c_commando_pull_ups', muscleGroupId: 'c_pull', name: 'Commando Pull Ups' },
  { id: 'c_typewriter_pull_ups', muscleGroupId: 'c_pull', name: 'Typewriter Pull Ups' },
  { id: 'c_scapular_pull_ups', muscleGroupId: 'c_pull', name: 'Scapular Pull Ups' },
  { id: 'c_dead_hang', muscleGroupId: 'c_pull', name: 'Dead Hang' },

  // Legs
  { id: 'c_bw_squats', muscleGroupId: 'c_legs', name: 'Bodyweight Squats' },
  { id: 'c_jump_squats', muscleGroupId: 'c_legs', name: 'Jump Squats' },
  { id: 'c_pistol_squats', muscleGroupId: 'c_legs', name: 'Pistol Squats' },
  { id: 'c_bulgarian_split_squats', muscleGroupId: 'c_legs', name: 'Bulgarian Split Squats' },
  { id: 'c_lunges', muscleGroupId: 'c_legs', name: 'Lunges' },
  { id: 'c_step_ups', muscleGroupId: 'c_legs', name: 'Step Ups' },
  { id: 'c_wall_sit', muscleGroupId: 'c_legs', name: 'Wall Sit' },
  { id: 'c_calf_raises', muscleGroupId: 'c_legs', name: 'Calf Raises' },
  { id: 'c_nordic_curl', muscleGroupId: 'c_legs', name: 'Nordic Curl' },
  { id: 'c_shrimp_squat', muscleGroupId: 'c_legs', name: 'Shrimp Squat' },

  // Core
  { id: 'c_plank', muscleGroupId: 'c_core', name: 'Plank' },
  { id: 'c_side_plank', muscleGroupId: 'c_core', name: 'Side Plank' },
  { id: 'c_l_sit', muscleGroupId: 'c_core', name: 'L Sit' },
  { id: 'c_hanging_knee_raise', muscleGroupId: 'c_core', name: 'Hanging Knee Raise' },
  { id: 'c_hanging_leg_raise', muscleGroupId: 'c_core', name: 'Hanging Leg Raise' },
  { id: 'c_dragon_flag', muscleGroupId: 'c_core', name: 'Dragon Flag' },
  { id: 'c_mountain_climber', muscleGroupId: 'c_core', name: 'Mountain Climber' },
  { id: 'c_v_ups', muscleGroupId: 'c_core', name: 'V Ups' },
  { id: 'c_flutter_kicks', muscleGroupId: 'c_core', name: 'Flutter Kicks' },
  { id: 'c_russian_twist', muscleGroupId: 'c_core', name: 'Russian Twist' },

  // Skills
  { id: 'c_handstand', muscleGroupId: 'c_skills', name: 'Handstand' },
  { id: 'c_planche', muscleGroupId: 'c_skills', name: 'Planche' },
  { id: 'c_front_lever', muscleGroupId: 'c_skills', name: 'Front Lever' },
  { id: 'c_back_lever', muscleGroupId: 'c_skills', name: 'Back Lever' },
  { id: 'c_human_flag', muscleGroupId: 'c_skills', name: 'Human Flag' },
  { id: 'c_elbow_lever', muscleGroupId: 'c_skills', name: 'Elbow Lever' },
  { id: 'c_crow_pose', muscleGroupId: 'c_skills', name: 'Crow Pose' },
  { id: 'c_one_arm_pull_up', muscleGroupId: 'c_skills', name: 'One Arm Pull Up' },
  { id: 'c_one_arm_push_up', muscleGroupId: 'c_skills', name: 'One Arm Push Up' },
  { id: 'c_muscle_up', muscleGroupId: 'c_skills', name: 'Muscle Up' },

  // Cardio
  { id: 'c_jump_rope', muscleGroupId: 'c_cardio', name: 'Jump Rope' },
  { id: 'c_burpees', muscleGroupId: 'c_cardio', name: 'Burpees' },
  { id: 'c_high_knees', muscleGroupId: 'c_cardio', name: 'High Knees' },
  { id: 'c_mountain_climbers', muscleGroupId: 'c_cardio', name: 'Mountain Climbers' },
  { id: 'c_bear_crawl', muscleGroupId: 'c_cardio', name: 'Bear Crawl' },
  { id: 'c_sprint', muscleGroupId: 'c_cardio', name: 'Sprint' },
  { id: 'c_jogging', muscleGroupId: 'c_cardio', name: 'Jogging' },
  { id: 'c_running', muscleGroupId: 'c_cardio', name: 'Running' },
  { id: 'c_cycling', muscleGroupId: 'c_cardio', name: 'Cycling' },
  { id: 'c_rowing', muscleGroupId: 'c_cardio', name: 'Rowing' },

  // --- Yoga ---
  // Beginner
  { id: 'y_mountain_pose', muscleGroupId: 'y_beginner', name: 'Mountain Pose' },
  { id: 'y_child_pose', muscleGroupId: 'y_beginner', name: 'Child Pose' },
  { id: 'y_cat_cow', muscleGroupId: 'y_beginner', name: 'Cat Cow' },
  { id: 'y_cobra', muscleGroupId: 'y_beginner', name: 'Cobra' },
  { id: 'y_downward_dog', muscleGroupId: 'y_beginner', name: 'Downward Dog' },
  { id: 'y_bridge_pose', muscleGroupId: 'y_beginner', name: 'Bridge Pose' },
  { id: 'y_easy_pose', muscleGroupId: 'y_beginner', name: 'Easy Pose' },
  { id: 'y_tree_pose', muscleGroupId: 'y_beginner', name: 'Tree Pose' },
  { id: 'y_butterfly_pose', muscleGroupId: 'y_beginner', name: 'Butterfly Pose' },
  { id: 'y_happy_baby', muscleGroupId: 'y_beginner', name: 'Happy Baby' },

  // Intermediate
  { id: 'y_warrior_1', muscleGroupId: 'y_intermediate', name: 'Warrior I' },
  { id: 'y_warrior_2', muscleGroupId: 'y_intermediate', name: 'Warrior II' },
  { id: 'y_triangle_pose', muscleGroupId: 'y_intermediate', name: 'Triangle Pose' },
  { id: 'y_chair_pose', muscleGroupId: 'y_intermediate', name: 'Chair Pose' },
  { id: 'y_boat_pose', muscleGroupId: 'y_intermediate', name: 'Boat Pose' },
  { id: 'y_camel_pose', muscleGroupId: 'y_intermediate', name: 'Camel Pose' },
  { id: 'y_half_moon', muscleGroupId: 'y_intermediate', name: 'Half Moon' },
  { id: 'y_crow_pose', muscleGroupId: 'y_intermediate', name: 'Crow Pose' },
  { id: 'y_reverse_warrior', muscleGroupId: 'y_intermediate', name: 'Reverse Warrior' },
  { id: 'y_dolphin_pose', muscleGroupId: 'y_intermediate', name: 'Dolphin Pose' },

  // Advanced
  { id: 'y_headstand', muscleGroupId: 'y_advanced', name: 'Headstand' },
  { id: 'y_forearm_stand', muscleGroupId: 'y_advanced', name: 'Forearm Stand' },
  { id: 'y_scorpion', muscleGroupId: 'y_advanced', name: 'Scorpion' },
  { id: 'y_wheel_pose', muscleGroupId: 'y_advanced', name: 'Wheel Pose' },
  { id: 'y_king_pigeon', muscleGroupId: 'y_advanced', name: 'King Pigeon' },
  { id: 'y_firefly', muscleGroupId: 'y_advanced', name: 'Firefly' },
  { id: 'y_eight_angle', muscleGroupId: 'y_advanced', name: 'Eight Angle Pose' },
  { id: 'y_side_crow', muscleGroupId: 'y_advanced', name: 'Side Crow' },
  { id: 'y_standing_split', muscleGroupId: 'y_advanced', name: 'Standing Split' },
  { id: 'y_lotus', muscleGroupId: 'y_advanced', name: 'Lotus' },

  // Flexibility
  { id: 'y_hamstring_stretch', muscleGroupId: 'y_flexibility', name: 'Hamstring Stretch' },
  { id: 'y_hip_opener', muscleGroupId: 'y_flexibility', name: 'Hip Opener' },
  { id: 'y_butterfly_stretch', muscleGroupId: 'y_flexibility', name: 'Butterfly' },
  { id: 'y_wide_leg_forward_fold', muscleGroupId: 'y_flexibility', name: 'Wide Leg Forward Fold' },
  { id: 'y_pigeon_pose', muscleGroupId: 'y_flexibility', name: 'Pigeon Pose' },
  { id: 'y_lizard_pose', muscleGroupId: 'y_flexibility', name: 'Lizard Pose' },
  { id: 'y_seated_forward_fold', muscleGroupId: 'y_flexibility', name: 'Seated Forward Fold' },
  { id: 'y_low_lunge', muscleGroupId: 'y_flexibility', name: 'Low Lunge' },
  { id: 'y_frog_pose', muscleGroupId: 'y_flexibility', name: 'Frog Pose' },
  { id: 'y_standing_forward_fold', muscleGroupId: 'y_flexibility', name: 'Standing Forward Fold' },

  // Balance
  { id: 'y_tree_balance', muscleGroupId: 'y_balance', name: 'Tree Pose' },
  { id: 'y_eagle_pose', muscleGroupId: 'y_balance', name: 'Eagle Pose' },
  { id: 'y_half_moon_balance', muscleGroupId: 'y_balance', name: 'Half Moon' },
  { id: 'y_dancer_pose', muscleGroupId: 'y_balance', name: 'Dancer Pose' },
  { id: 'y_warrior_3', muscleGroupId: 'y_balance', name: 'Warrior III' },
  { id: 'y_standing_knee_hold', muscleGroupId: 'y_balance', name: 'Standing Knee Hold' },
  { id: 'y_chair_twist', muscleGroupId: 'y_balance', name: 'Chair Twist' },
  { id: 'y_side_plank_balance', muscleGroupId: 'y_balance', name: 'Side Plank' },
  { id: 'y_crow_balance', muscleGroupId: 'y_balance', name: 'Crow Pose' },
  { id: 'y_boat_balance', muscleGroupId: 'y_balance', name: 'Boat Pose' },

  // Relaxation
  { id: 'y_corpse_pose', muscleGroupId: 'y_relaxation', name: 'Corpse Pose' },
  { id: 'y_legs_up_wall', muscleGroupId: 'y_relaxation', name: 'Legs Up Wall' },
  { id: 'y_reclining_butterfly', muscleGroupId: 'y_relaxation', name: 'Reclining Butterfly' },
  { id: 'y_supported_child_pose', muscleGroupId: 'y_relaxation', name: 'Supported Child Pose' },
  { id: 'y_happy_baby_relaxation', muscleGroupId: 'y_relaxation', name: 'Happy Baby' },
  { id: 'y_seated_meditation', muscleGroupId: 'y_relaxation', name: 'Seated Meditation' },
  { id: 'y_deep_breathing', muscleGroupId: 'y_relaxation', name: 'Deep Breathing' },
  { id: 'y_supine_twist', muscleGroupId: 'y_relaxation', name: 'Supine Twist' },
  { id: 'y_supported_bridge', muscleGroupId: 'y_relaxation', name: 'Supported Bridge' },
  { id: 'y_mindfulness_pose', muscleGroupId: 'y_relaxation', name: 'Mindfulness Pose' },
];
