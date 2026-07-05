/**
 * useTheme — Dynamic theme resolution hook.
 *
 * Resolves the active theme based on user preference (system/light/dark).
 * Returns the full design system tokens (colors + spacing, radii, etc.).
 */
import { useColorScheme } from 'react-native';
import { useThemeStore } from '../stores/useThemeStore';
import { lightColors, darkColors, spacing, radii, blur, animation } from '../constants/theme';

export const useTheme = () => {
  const systemColorScheme = useColorScheme();
  const themeMode = useThemeStore((state) => state.mode);

  const isDark =
    themeMode === 'dark' || (themeMode === 'system' && systemColorScheme === 'dark');

  const colors = isDark ? darkColors : lightColors;

  return {
    isDark,
    colors,
    spacing,
    radii,
    blur,
    animation,
    shadows: colors.shadows,
  };
};
