/**
 * Spacer — Flexible whitespace component based on theme tokens.
 *
 * Usage:
 *   <Spacer size="xl" />            // Vertical spacing (default)
 *   <Spacer size="sm" horizontal /> // Horizontal spacing
 *   <Spacer flex />                 // Flex spacer (pushes items apart)
 */
import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

type SpacingSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl';

interface SpacerProps {
  size?: SpacingSize;
  horizontal?: boolean;
  flex?: boolean;
  height?: number;
  width?: number;
}

export const Spacer: React.FC<SpacerProps> = ({ size, horizontal, flex, height, width }) => {
  const { spacing } = useTheme();

  if (flex) {
    return <View style={{ flex: 1 }} />;
  }

  if (height !== undefined || width !== undefined) {
    return <View style={{ height, width }} />;
  }

  const dimension = size ? spacing[size] : spacing.md;

  if (horizontal) {
    return <View style={{ width: dimension }} />;
  }

  return <View style={{ height: dimension }} />;
};
