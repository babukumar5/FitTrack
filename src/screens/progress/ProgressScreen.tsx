/**
 * ProgressScreen
 *
 * Placeholder for analytics and charts.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  ScreenContainer,
  GlassCard,
  HeadingText,
  BodyText,
  TitleText,
  Spacer,
} from '../../components';
import { useAnimatedEntry } from '../../hooks/useAnimatedEntry';
import { useTheme } from '../../hooks/useTheme';
import { spacing } from '../../constants/theme';

export const ProgressScreen: React.FC = () => {
  const { colors } = useTheme();
  
  const { animatedStyle: headerAnimatedStyle } = useAnimatedEntry({ delay: 0 });
  const { animatedStyle: cardAnimatedStyle } = useAnimatedEntry({ delay: 100 });

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Animated.View style={[styles.header, headerAnimatedStyle]}>
          <HeadingText size="lg">Progress</HeadingText>
        </Animated.View>

        <Spacer size="xl" />

        <Animated.View style={cardAnimatedStyle}>
          <GlassCard intensity="heavy" padding={spacing['2xl']}>
            <TitleText>Analytics Hub</TitleText>
            <Spacer size="sm" />
            <BodyText color="secondary">
              Charts and detailed statistics will be implemented here using Victory Native XL.
            </BodyText>
          </GlassCard>
        </Animated.View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.xl,
    paddingBottom: spacing['7xl'],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
