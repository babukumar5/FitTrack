/**
 * Typography Components
 *
 * Pre-styled text components that enforce the design system.
 */
import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { textStyles, TextStyleKey } from '../../constants/typography';
import { useTheme } from '../../hooks/useTheme';

type TextColor = 'primary' | 'secondary' | 'tertiary' | 'disabled' | 'inverse' | 'notification';

interface TypographyProps extends TextProps {
  color?: TextColor;
  align?: TextStyle['textAlign'];
  children: React.ReactNode;
}

// ─── Generic styled text ──────────────────────────────────
const createTextComponent = (defaultStyle: TextStyleKey) => {
  const Component: React.FC<TypographyProps> = ({
    color = 'primary',
    align,
    style,
    children,
    ...rest
  }) => {
    const { colors } = useTheme();
    return (
      <Text
        style={[
          textStyles[defaultStyle],
          { color: colors.text[color] },
          align ? { textAlign: align } : undefined,
          style,
        ]}
        {...rest}
      >
        {children}
      </Text>
    );
  };

  Component.displayName = `Typography(${defaultStyle})`;
  return Component;
};

// ─── Display ──────────────────────────────────────────────
export const DisplayLarge = createTextComponent('displayLarge');
export const DisplayMedium = createTextComponent('displayMedium');

// ─── Heading ──────────────────────────────────────────────
interface HeadingProps extends TypographyProps {
  size?: 'sm' | 'md' | 'lg';
}

const headingSizeMap: Record<string, TextStyleKey> = {
  sm: 'headingSmall',
  md: 'headingMedium',
  lg: 'headingLarge',
};

export const HeadingText: React.FC<HeadingProps> = ({
  size = 'md',
  color = 'primary',
  align,
  style,
  children,
  ...rest
}) => {
  const { colors } = useTheme();
  return (
    <Text
      style={[
        textStyles[headingSizeMap[size]],
        { color: colors.text[color] },
        align ? { textAlign: align } : undefined,
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};

// ─── Title ────────────────────────────────────────────────
interface TitleProps extends TypographyProps {
  size?: 'md' | 'lg';
}

const titleSizeMap: Record<string, TextStyleKey> = {
  md: 'titleMedium',
  lg: 'titleLarge',
};

export const TitleText: React.FC<TitleProps> = ({
  size = 'md',
  color = 'primary',
  align,
  style,
  children,
  ...rest
}) => {
  const { colors } = useTheme();
  return (
    <Text
      style={[
        textStyles[titleSizeMap[size]],
        { color: colors.text[color] },
        align ? { textAlign: align } : undefined,
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};

// ─── Body ─────────────────────────────────────────────────
interface BodyProps extends TypographyProps {
  size?: 'sm' | 'md' | 'lg';
}

const bodySizeMap: Record<string, TextStyleKey> = {
  sm: 'bodySmall',
  md: 'bodyMedium',
  lg: 'bodyLarge',
};

export const BodyText: React.FC<BodyProps> = ({
  size = 'md',
  color = 'secondary',
  align,
  style,
  children,
  ...rest
}) => {
  const { colors } = useTheme();
  return (
    <Text
      style={[
        textStyles[bodySizeMap[size]],
        { color: colors.text[color] },
        align ? { textAlign: align } : undefined,
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};

// ─── Caption ──────────────────────────────────────────────
export const CaptionText = createTextComponent('caption');

// ─── Label ────────────────────────────────────────────────
interface LabelProps extends TypographyProps {
  size?: 'sm' | 'md' | 'lg';
}

const labelSizeMap: Record<string, TextStyleKey> = {
  sm: 'labelSmall',
  md: 'labelMedium',
  lg: 'labelLarge',
};

export const LabelText: React.FC<LabelProps> = ({
  size = 'md',
  color = 'primary',
  align,
  style,
  children,
  ...rest
}) => {
  const { colors } = useTheme();
  return (
    <Text
      style={[
        textStyles[labelSizeMap[size]],
        { color: colors.text[color] },
        align ? { textAlign: align } : undefined,
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};
