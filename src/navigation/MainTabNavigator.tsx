/**
 * MainTabNavigator
 *
 * Implements the Apple Liquid Glass tab bar aesthetic:
 *   - Absolute positioned over the content
 *   - Frosted glass backdrop (expo-blur)
 *   - Subtle white border and shadow
 *   - 4 Tabs: Home, Workout, Progress, Profile
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import {
  Home,
  Activity,
  TrendingUp,
  UserCircle,
} from 'lucide-react-native';
import { ProgressScreen } from '../screens/progress/ProgressScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { useTheme } from '../hooks/useTheme';
import { tabBar } from '../constants/layout';
import { WorkoutStackNavigator } from './WorkoutStackNavigator';
import type { MainTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabNavigator: React.FC = () => {
  const { colors, blur, spacing, isDark } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          {
            height: tabBar.height,
            paddingBottom: tabBar.paddingBottom,
            borderTopColor: colors.glass.border,
            backgroundColor: 'transparent',
          }
        ],
        tabBarBackground: () => (
          <View style={styles.tabBarBackground}>
            <BlurView
              intensity={blur.ultra}
              tint={isDark ? 'dark' : 'light'}
              style={StyleSheet.absoluteFill}
            />
            {/* Subtle color overlay on top of blur for branding */}
            <View
              style={[
                StyleSheet.absoluteFill,
                { backgroundColor: colors.glass.backgroundMedium }
              ]}
            />
          </View>
        ),
        tabBarActiveTintColor: colors.accent.primary,
        tabBarInactiveTintColor: colors.text.tertiary,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tab.Screen
        name="Workout"
        component={WorkoutStackNavigator}
        options={{
          tabBarIcon: ({ color, size }) => <Activity color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          tabBarIcon: ({ color, size }) => <TrendingUp color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => <UserCircle color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    borderTopWidth: 1,
    elevation: 0,
  },
  tabBarBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: -4,
  },
});
