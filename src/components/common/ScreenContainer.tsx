/**
 * ScreenContainer — Full-screen wrapper with gradient background.
 *
 * Provides:
 *   - SafeAreaView for notch/status bar
 *   - LinearGradient background
 *   - StatusBar configuration
 *   - Consistent screen padding
 */
import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { screenPadding } from '../../constants/layout';

interface ScreenContainerProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  gradient?: readonly [string, string, ...string[]];
  noPadding?: boolean;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  style,
  gradient,
  noPadding = false,
  edges = ['top', 'left', 'right'],
}) => {
  const { colors, isDark } = useTheme();
  
  const activeGradient = gradient ?? colors.background.gradient;

  return (
    <LinearGradient
      colors={activeGradient as [string, string, ...string[]]}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.5, y: 1 }}
    >
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView style={styles.safeArea} edges={edges}>
        <View
          style={[
            styles.content,
            !noPadding && styles.padded,
            style,
          ]}
        >
          {children}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: screenPadding.horizontal,
  },
});
