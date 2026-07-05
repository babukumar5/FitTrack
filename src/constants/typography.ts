/**
 * FitTrack Typography System
 *
 * Defines all text sizes, weights, and line heights.
 * Uses system fonts for native iOS/Android feel.
 * SF Pro on iOS, Roboto on Android — both via Platform defaults.
 */
import { Platform, TextStyle } from 'react-native';

const fontFamily = Platform.select({
  ios: 'System',
  android: 'Roboto',
  default: 'System',
});

// ─── Font Sizes ────────────────────────────────────────────
export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 34,
  '5xl': 40,
  '6xl': 48,
} as const;

// ─── Font Weights (iOS numeric, Android string fallback) ──
export const fontWeight = {
  regular: '400' as TextStyle['fontWeight'],
  medium: '500' as TextStyle['fontWeight'],
  semibold: '600' as TextStyle['fontWeight'],
  bold: '700' as TextStyle['fontWeight'],
  heavy: '800' as TextStyle['fontWeight'],
};

// ─── Line Heights ──────────────────────────────────────────
export const lineHeight = {
  xs: 14,
  sm: 18,
  md: 22,
  lg: 24,
  xl: 28,
  '2xl': 32,
  '3xl': 36,
  '4xl': 42,
  '5xl': 50,
  '6xl': 58,
} as const;

// ─── Letter Spacing ────────────────────────────────────────
export const letterSpacing = {
  tight: -0.5,
  normal: 0,
  wide: 0.5,
  wider: 1.0,
  widest: 2.0,
} as const;

// ─── Pre-composed Text Styles ──────────────────────────────
export const textStyles = {
  // Display — Hero text, large greeting
  displayLarge: {
    fontFamily,
    fontSize: fontSize['6xl'],
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight['6xl'],
    letterSpacing: letterSpacing.tight,
  } as TextStyle,

  displayMedium: {
    fontFamily,
    fontSize: fontSize['5xl'],
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight['5xl'],
    letterSpacing: letterSpacing.tight,
  } as TextStyle,

  // Heading — Section headers
  headingLarge: {
    fontFamily,
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight['4xl'],
    letterSpacing: letterSpacing.tight,
  } as TextStyle,

  headingMedium: {
    fontFamily,
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.semibold,
    lineHeight: lineHeight['3xl'],
  } as TextStyle,

  headingSmall: {
    fontFamily,
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.semibold,
    lineHeight: lineHeight['2xl'],
  } as TextStyle,

  // Title — Card titles, list items
  titleLarge: {
    fontFamily,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    lineHeight: lineHeight.xl,
  } as TextStyle,

  titleMedium: {
    fontFamily,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    lineHeight: lineHeight.lg,
  } as TextStyle,

  // Body — Paragraph text
  bodyLarge: {
    fontFamily,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.regular,
    lineHeight: lineHeight.lg,
  } as TextStyle,

  bodyMedium: {
    fontFamily,
    fontSize: fontSize.md,
    fontWeight: fontWeight.regular,
    lineHeight: lineHeight.md,
  } as TextStyle,

  bodySmall: {
    fontFamily,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.regular,
    lineHeight: lineHeight.sm,
  } as TextStyle,

  // Caption — Small text, labels
  caption: {
    fontFamily,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.regular,
    lineHeight: lineHeight.xs,
    letterSpacing: letterSpacing.wide,
  } as TextStyle,

  // Label — Button text, tags
  labelLarge: {
    fontFamily,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    lineHeight: lineHeight.lg,
    letterSpacing: letterSpacing.wide,
  } as TextStyle,

  labelMedium: {
    fontFamily,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    lineHeight: lineHeight.md,
    letterSpacing: letterSpacing.wide,
  } as TextStyle,

  labelSmall: {
    fontFamily,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    lineHeight: lineHeight.sm,
    letterSpacing: letterSpacing.wider,
  } as TextStyle,
} as const;

export type TextStyleKey = keyof typeof textStyles;
