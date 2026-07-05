/**
 * SplashScreen
 *
 * Shown when the app first loads and determines authentication state.
 * Features a smooth glassmorphism breathing animation.
 */
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { ScreenContainer, DisplayMedium, BodyText } from '../../components';
import { spacing } from '../../constants/theme';

export const SplashScreen: React.FC = () => {
  const opacity = useSharedValue(0.4);
  const scale = useSharedValue(0.95);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1000 }),
        withTiming(0.4, { duration: 1000 })
      ),
      -1,
      true
    );
    scale.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1000 }),
        withTiming(0.95, { duration: 1000 })
      ),
      -1,
      true
    );
  }, [opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <Animated.View style={[styles.content, animatedStyle]}>
          <DisplayMedium align="center">FitTrack</DisplayMedium>
          <View style={styles.spacer} />
          <BodyText color="secondary" align="center">
            Initializing...
          </BodyText>
        </Animated.View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  spacer: {
    height: spacing.sm,
  },
});
