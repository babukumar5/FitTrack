/**
 * ForgotPasswordScreen
 *
 * Handles sending a password reset email via Firebase.
 */
import React, { useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react-native';
import Animated from 'react-native-reanimated';
import {
  ScreenContainer,
  HeadingText,
  BodyText,
  Button,
  GlassCard,
  Spacer,
  Input,
} from '../../components';
import { useAnimatedEntry } from '../../hooks/useAnimatedEntry';
import { useTheme } from '../../hooks/useTheme';
import { spacing } from '../../constants/theme';
import { forgotPassword } from '../../services/auth/authService';
import { useAuthStore } from '../../stores/useAuthStore';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();
  
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const isAuthenticating = useAuthStore((state) => state.isAuthenticating);

  const { animatedStyle: headerAnim } = useAnimatedEntry({ delay: 0, translateY: 20 });
  const { animatedStyle: formAnim } = useAnimatedEntry({ delay: 150 });
  const { animatedStyle: footerAnim } = useAnimatedEntry({ delay: 300 });

  const handleResetPassword = async () => {
    setError(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Please enter your email address.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      await forgotPassword(trimmedEmail);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View style={[headerAnim, styles.header]}>
            <HeadingText size="lg">Reset Password</HeadingText>
            <Spacer height={spacing.xs} />
            <BodyText color="secondary">
              Enter your email and we'll send you instructions to reset your password.
            </BodyText>
          </Animated.View>

          <Animated.View style={formAnim}>
            <GlassCard>
              {success ? (
                <View style={styles.successContainer}>
                  <CheckCircle2 color={colors.accent.primary} size={48} />
                  <Spacer height={spacing.md} />
                  <HeadingText size="md" align="center">Email Sent</HeadingText>
                  <Spacer height={spacing.sm} />
                  <BodyText color="secondary" align="center">
                    Check your inbox for a link to reset your password.
                  </BodyText>
                </View>
              ) : (
                <>
                  <Input
                    label="Email Address"
                    placeholder="you@example.com"
                    value={email}
                    onChangeText={(text) => { setEmail(text); setError(null); }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    leftIcon={<Mail color={colors.text.tertiary} size={20} />}
                    editable={!isAuthenticating}
                  />

                  {error && (
                    <View style={styles.errorContainer}>
                      <BodyText color="notification" size="sm">
                        {error}
                      </BodyText>
                    </View>
                  )}

                  <Spacer height={spacing['2xl']} />

                  <Button
                    title="Send Reset Link"
                    onPress={handleResetPassword}
                    variant="primary"
                    fullWidth
                    loading={isAuthenticating}
                  />
                </>
              )}
            </GlassCard>
          </Animated.View>

          <Animated.View style={[footerAnim, styles.footer]}>
            <Button
              title="Back to Login"
              onPress={() => navigation.navigate('Login')}
              variant="ghost"
              fullWidth
              disabled={isAuthenticating}
              leftIcon={<ArrowLeft color={colors.text.primary} size={20} />}
            />
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: spacing['4xl'],
    paddingTop: spacing['2xl'],
  },
  header: {
    marginBottom: spacing['3xl'],
  },
  errorContainer: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  footer: {
    marginTop: spacing['3xl'],
  },
});
