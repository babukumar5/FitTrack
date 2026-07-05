import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { WorkoutStackParamList } from '../types/navigation';

import { WorkoutMainScreen } from '../screens/workout/WorkoutMainScreen';
import { MuscleGroupListScreen } from '../screens/workout/MuscleGroupListScreen';
import { ExerciseListScreen } from '../screens/workout/ExerciseListScreen';

const Stack = createNativeStackNavigator<WorkoutStackParamList>();

export const WorkoutStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="WorkoutMain" component={WorkoutMainScreen} />
      <Stack.Screen name="MuscleGroupList" component={MuscleGroupListScreen} />
      <Stack.Screen name="ExerciseList" component={ExerciseListScreen} />
    </Stack.Navigator>
  );
};
