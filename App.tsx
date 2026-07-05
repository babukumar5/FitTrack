/**
 * FitTrack — App Entry Point
 *
 * Sets up:
 *   - GestureHandlerRootView (required by React Navigation + Gesture Handler)
 *   - SafeAreaProvider (required by react-native-safe-area-context)
 *   - RootNavigator (main navigation tree)
 */
import React from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <RootNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
