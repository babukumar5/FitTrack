/**
 * FitTrack Design System — Theme Engine
 *
 * Apple Liquid Glass–inspired design system.
 * Supports Light and Dark modes.
 */

// ─── Spacing Scale ─────────────────────────────────────────
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
  '7xl': 80,
} as const;

// ─── Border Radii ──────────────────────────────────────────
export const radii = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
} as const;

// ─── Blur Intensities ─────────────────────────────────────
export const blur = {
  light: 15,
  medium: 25,
  heavy: 40,
  ultra: 60,
} as const;

// ─── Animation Durations ───────────────────────────────────
export const animation = {
  fast: 150,
  normal: 250,
  slow: 400,
  spring: {
    damping: 15,
    stiffness: 150,
    mass: 0.8,
  },
  springBouncy: {
    damping: 10,
    stiffness: 180,
    mass: 0.6,
  },
} as const;

// ─── Shared Category Colors ───────────────────────────────
export const categories = {
  gym: '#6C63FF',
  calisthenics: '#00D4FF',
  yoga: '#FF6B9D',
  running: '#00E676',
  mobility: '#FFB74D',
  stretching: '#CE93D8',
  cardio: '#FF5252',
} as const;

// ─── Dark Theme Colors ─────────────────────────────────────
export const darkColors = {
  mode: 'dark' as const,
  glass: {
    background: '#1A1A24',
    backgroundLight: 'rgba(26, 26, 36, 0.85)',
    backgroundMedium: 'rgba(26, 26, 36, 0.5)',
    border: 'rgba(255, 255, 255, 0.05)',
    borderLight: 'rgba(255, 255, 255, 0.1)',
    highlight: 'rgba(255, 255, 255, 0.1)',
    innerShadow: 'rgba(255, 255, 255, 0.02)',
  },
  background: {
    primary: '#0B0B14',
    secondary: '#1A1A24',
    tertiary: '#151522',
    gradient: ['#0B0B14', '#0B0B14'] as const,
    gradientAccent: ['#0B0B14', '#15102A'] as const,
  },
  accent: {
    primary: '#7C4DFF',
    primaryLight: '#9E7CFF',
    primaryDark: '#5E2BFF',
    secondary: '#00D4FF',
    secondaryLight: '#33DFFF',
    success: '#00E676',
    successLight: '#33EB91',
    warning: '#FFB74D',
    error: '#FF5252',
    errorLight: '#FF7B7B',
  },
  text: {
    primary: '#FFFFFF',
    secondary: 'rgba(255, 255, 255, 0.70)',
    tertiary: 'rgba(255, 255, 255, 0.45)',
    disabled: 'rgba(255, 255, 255, 0.25)',
    inverse: '#07070F',
    notification: '#FF5252',
  },
  shadows: {
    sm: { shadowColor: '#000000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 2 },
    md: { shadowColor: '#000000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 4 },
    lg: { shadowColor: '#000000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 16, elevation: 8 },
  },
  categories,
} as const;

// ─── Light Theme Colors ────────────────────────────────────
export const lightColors = {
  mode: 'light' as const,
  glass: {
    background: 'rgba(255, 255, 255, 0.7)',
    backgroundLight: 'rgba(255, 255, 255, 0.85)',
    backgroundMedium: 'rgba(255, 255, 255, 0.6)',
    border: 'rgba(255, 255, 255, 0.6)',
    borderLight: 'rgba(255, 255, 255, 0.9)',
    highlight: 'rgba(255, 255, 255, 1)',
    innerShadow: 'rgba(255, 255, 255, 0.5)',
  },
  background: {
    primary: '#F8F9FA',
    secondary: '#E9ECEF',
    tertiary: '#DEE2E6',
    gradient: ['#F8F9FA', '#E9ECEF', '#DEE2E6'] as const,
    gradientAccent: ['#F8F9FA', '#E2E6FA', '#C4CEF0'] as const,
  },
  accent: {
    primary: '#7C3AED',
    primaryLight: '#6C63FF',
    primaryDark: '#3A32A8',
    secondary: '#00B4DB',
    secondaryLight: '#00D4FF',
    success: '#00C853',
    successLight: '#00E676',
    warning: '#F57C00',
    error: '#D32F2F',
    errorLight: '#FF5252',
  },
  text: {
    primary: '#1A1A1A',
    secondary: 'rgba(26, 26, 26, 0.70)',
    tertiary: 'rgba(26, 26, 26, 0.45)',
    disabled: 'rgba(26, 26, 26, 0.25)',
    inverse: '#FFFFFF',
    notification: '#D32F2F',
  },
  shadows: {
    sm: { shadowColor: '#9E9E9E', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4, elevation: 2 },
    md: { shadowColor: '#9E9E9E', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
    lg: { shadowColor: '#9E9E9E', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.25, shadowRadius: 16, elevation: 8 },
  },
  categories,
} as const;

export type ThemeColors = typeof darkColors;
