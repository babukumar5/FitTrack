/**
 * IconButton — A circular, animated button specifically for icons.
 *
 * Uses useTheme hook for dynamic light/dark colors.
 */
import React, { useCallback } from 'react';
import {
  StyleSheet,
  Pressable,
  ViewStyle,
  StyleProp,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type IconButtonVariant = 'primary' | 'secondary' | 'ghost';

interface IconButtonProps {
  icon: React.ReactNode;
  onPress: () => void;
  variant?: IconButtonVariant;
  size?: number; // Size of the button itself, not the icon
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onPress,
  variant = 'secondary',
  size = 44,
  disabled = false,
  style,
}) => {
  const { colors, animation } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.9, animation.spring);
  }, [scale, animation]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, animation.spring);
  }, [scale, animation]);

  const variantStyles: Record<IconButtonVariant, ViewStyle> = {
    primary: {
      backgroundColor: colors.accent.primary,
    },
    secondary: {
      backgroundColor: colors.glass.background,
      borderWidth: 1,
      borderColor: colors.glass.border,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        animatedStyle,
        styles.base,
        variantStyles[variant],
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          opacity: disabled ? 0.4 : 1,
        },
        style,
      ]}
    >
      {icon}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
