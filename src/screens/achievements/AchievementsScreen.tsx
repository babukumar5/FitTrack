/**
 * AchievementsScreen — Badges and milestones.
 *
 * Phase 1: Placeholder.
 * Phase 8: Full implementation.
 */
import React from 'react';
import Animated from 'react-native-reanimated';
import {
  ScreenContainer,
  HeadingText,
  BodyText,
  GlassCard,
  Spacer,
} from '../../components';
import { useAnimatedEntry } from '../../hooks/useAnimatedEntry';
import { spacing } from '../../constants/theme';

export const AchievementsScreen: React.FC = () => {
  const { animatedStyle: titleAnim } = useAnimatedEntry({ delay: 0 });
  const { animatedStyle: cardAnim } = useAnimatedEntry({ delay: 150 });

  return (
    <ScreenContainer>
      <Spacer height={spacing['2xl']} />

      <Animated.View style={titleAnim}>
        <HeadingText size="lg">Achievements</HeadingText>
        <Spacer height={spacing.xs} />
        <BodyText color="secondary">
          Earn badges as you progress
        </BodyText>
      </Animated.View>

      <Spacer height={spacing['2xl']} />

      <Animated.View style={cardAnim}>
        <GlassCard>
          <BodyText color="tertiary" align="center">
            Your achievements and badges{'\n'}will be unlocked as you work out.
          </BodyText>
        </GlassCard>
      </Animated.View>
    </ScreenContainer>
  );
};
