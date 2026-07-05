/**
 * Button — Tactile, animated primary/secondary/ghost button.
 *
 * Uses useTheme hook for dynamic light/dark colors.
 */
import React, { useCallback } from 'react';
import {
  StyleSheet,
  Pressable,
  ActivityIndicator,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { LabelText } from './Typography';
import { useTheme } from '../../hooks/useTheme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
}) => {
  const { colors, radii, spacing, animation } = useTheme();
  
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.96, animation.spring);
  }, [scale, animation]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, animation.spring);
  }, [scale, animation]);

  const variantStyles: Record<ButtonVariant, ViewStyle> = {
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

  const sizeStyles: Record<ButtonSize, ViewStyle> = {
    sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg },
    md: { paddingVertical: spacing.md, paddingHorizontal: spacing.xl },
    lg: { paddingVertical: spacing.lg, paddingHorizontal: spacing['2xl'] },
  };

  const heightStyles: Record<ButtonSize, number> = {
    sm: 36,
    md: 44,
    lg: 52,
  };

  const variantStyle = variantStyles[variant];
  const textColor = variant === 'primary' ? 'inverse' : 'primary';

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[
        animatedStyle,
        { opacity: disabled ? 0.4 : 1 },
        fullWidth && { width: '100%' },
      ]}
    >
      <View
        style={[
          styles.base,
          { borderRadius: radii.lg },
          variantStyle,
          sizeStyles[size],
          { minHeight: heightStyles[size] },
          fullWidth && { width: '100%' },
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator
            color={variant === 'primary' ? colors.text.inverse : colors.text.primary}
            size="small"
          />
        ) : (
          <View style={[styles.contentRow, { gap: spacing.sm }]}>
            {leftIcon && <View style={{ marginRight: spacing.xs }}>{leftIcon}</View>}
            <LabelText
              size={size === 'sm' ? 'sm' : 'md'}
              color={textColor}
            >
              {title}
            </LabelText>
            {rightIcon && <View style={{ marginLeft: spacing.xs }}>{rightIcon}</View>}
          </View>
        )}
      </View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
