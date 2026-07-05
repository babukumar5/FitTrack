/**
 * Input — Glassmorphism Text Input
 *
 * Supports left/right icons, secure text entry (password toggle),
 * and error states.
 */
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TextInputProps,
  Pressable,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Eye, EyeOff } from 'lucide-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';
import { LabelText, CaptionText } from '../common/Typography';
import { spacing } from '../../constants/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  isPassword?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  isPassword,
  containerStyle,
  onFocus,
  onBlur,
  ...props
}) => {
  const { colors, blur, radii, isDark } = useTheme();
  
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const focusAnim = useSharedValue(0);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    focusAnim.value = withTiming(1, { duration: 200 });
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    focusAnim.value = withTiming(0, { duration: 200 });
    onBlur?.(e);
  };

  const animatedBorderStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(
      focusAnim.value,
      [0, 1],
      [error ? colors.accent.error : colors.glass.border, error ? colors.accent.error : colors.accent.primary]
    );
    return { borderColor };
  });

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <LabelText size="sm" color={error ? 'notification' : 'primary'} style={styles.label}>
          {label}
        </LabelText>
      )}

      <Animated.View
        style={[
          styles.inputContainer,
          { borderRadius: radii.lg },
          animatedBorderStyle,
        ]}
      >
        <BlurView
          intensity={blur.light}
          tint={isDark ? 'dark' : 'light'}
          style={StyleSheet.absoluteFill}
        />
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: colors.glass.background },
          ]}
        />
        
        <View style={styles.contentRow}>
          {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
          
          <TextInput
            style={[
              styles.input,
              { color: colors.text.primary },
            ]}
            placeholderTextColor={colors.text.tertiary}
            secureTextEntry={isPassword && !isPasswordVisible}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />

          {isPassword && (
            <Pressable
              onPress={() => setIsPasswordVisible(!isPasswordVisible)}
              style={styles.rightIcon}
              hitSlop={8}
            >
              {isPasswordVisible ? (
                <EyeOff color={colors.text.tertiary} size={20} />
              ) : (
                <Eye color={colors.text.tertiary} size={20} />
              )}
            </Pressable>
          )}
        </View>
      </Animated.View>

      {error && (
        <CaptionText color="notification" style={styles.errorText}>
          {error}
        </CaptionText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    marginBottom: spacing.xs,
    marginLeft: spacing.xs,
  },
  inputContainer: {
    overflow: 'hidden',
    borderWidth: 1,
    height: 52,
  },
  contentRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    zIndex: 1,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    fontFamily: 'System',
  },
  leftIcon: {
    marginRight: spacing.sm,
  },
  rightIcon: {
    marginLeft: spacing.sm,
  },
  errorText: {
    marginTop: spacing.xs,
    marginLeft: spacing.xs,
  },
});
