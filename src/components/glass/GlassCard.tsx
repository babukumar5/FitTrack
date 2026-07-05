/**
 * GlassCard — The signature Liquid Glass component.
 *
 * Uses expo-blur for the frosted glass backdrop, subtle white border,
 * and Reanimated-powered press animation (scale + opacity).
 *
 * Uses useTheme hook for dynamic light/dark colors.
 */
import React, { useCallback } from 'react';
import {
  StyleSheet,
  View,
  ViewStyle,
  StyleProp,
  Pressable,
} from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: 'light' | 'medium' | 'heavy' | 'ultra';
  radius?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full';
  padding?: number;
  onPress?: () => void;
  disableAnimation?: boolean;
  bordered?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  intensity = 'medium',
  radius = 'xl',
  padding,
  onPress,
  disableAnimation = false,
  bordered = true,
}) => {
  const { colors, blur, radii, spacing, animation, isDark } = useTheme();
  
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const _padding = padding ?? spacing.lg;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePressIn = useCallback(() => {
    if (disableAnimation) return;
    scale.value = withSpring(0.97, animation.spring);
    opacity.value = withSpring(0.85, animation.spring);
  }, [disableAnimation, scale, opacity, animation]);

  const handlePressOut = useCallback(() => {
    if (disableAnimation) return;
    scale.value = withSpring(1, animation.spring);
    opacity.value = withSpring(1, animation.spring);
  }, [disableAnimation, scale, opacity, animation]);

  const containerStyle: ViewStyle = {
    borderRadius: radii[radius],
    overflow: 'hidden',
    ...(bordered && {
      borderWidth: 1,
      borderColor: colors.glass.border,
    }),
  };

  const content = (
    <View style={[containerStyle, styles.wrapper, style]}>
      <BlurView
        intensity={blur[intensity]}
        tint={isDark ? 'dark' : 'light'}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: colors.glass.background },
        ]}
      />
      <View style={[styles.content, { padding: _padding }]}>
        {children}
      </View>
    </View>
  );

  if (onPress) {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={animatedStyle}
      >
        {content}
      </AnimatedPressable>
    );
  }

  return (
    <Animated.View style={animatedStyle}>
      {content}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
  },
  content: {
    zIndex: 1,
  },
});
