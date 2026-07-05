/**
 * FitTrack Layout Constants
 *
 * Screen padding, header heights, tab bar dimensions, and breakpoints.
 */
import { Dimensions, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// ─── Screen Dimensions ────────────────────────────────────
export const screen = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
} as const;

// ─── Screen Padding ───────────────────────────────────────
export const screenPadding = {
  horizontal: 20,
  top: Platform.select({ ios: 16, android: 24, default: 16 }),
  bottom: 24,
} as const;

// ─── Header ───────────────────────────────────────────────
export const header = {
  height: 56,
  iconSize: 24,
  avatarSize: 40,
} as const;

// ─── Tab Bar ──────────────────────────────────────────────
export const tabBar = {
  height: Platform.select({ ios: 88, android: 72, default: 72 }),
  iconSize: 24,
  labelSize: 11,
  paddingBottom: Platform.select({ ios: 28, android: 12, default: 12 }),
} as const;

// ─── Cards ────────────────────────────────────────────────
export const card = {
  minHeight: 80,
  padding: 16,
  gap: 12,
} as const;

// ─── Hit Slop ─────────────────────────────────────────────
export const hitSlop = {
  default: { top: 8, bottom: 8, left: 8, right: 8 },
  large: { top: 12, bottom: 12, left: 12, right: 12 },
} as const;
