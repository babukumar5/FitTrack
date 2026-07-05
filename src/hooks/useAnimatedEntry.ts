/**
 * useAnimatedEntry — Reusable fade-in + slide-up entry animation.
 *
 * Usage:
 *   const { animatedStyle } = useAnimatedEntry({ delay: 200 });
 *   <Animated.View style={animatedStyle}>...</Animated.View>
 */
import { useEffect } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  WithSpringConfig,
} from 'react-native-reanimated';
import { animation } from '../constants/theme';

interface UseAnimatedEntryOptions {
  /** Delay before animation starts (ms) */
  delay?: number;
  /** Vertical offset to slide from (px) */
  translateY?: number;
  /** Spring config override */
  springConfig?: WithSpringConfig;
}

export const useAnimatedEntry = ({
  delay = 0,
  translateY = 20,
  springConfig = animation.spring,
}: UseAnimatedEntryOptions = {}) => {
  const opacity = useSharedValue(0);
  const translate = useSharedValue(translateY);

  useEffect(() => {
    opacity.value = withDelay(delay, withSpring(1, springConfig));
    translate.value = withDelay(delay, withSpring(0, springConfig));
  }, [delay, springConfig, opacity, translate]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translate.value }],
  }));

  return { animatedStyle, opacity, translate };
};
