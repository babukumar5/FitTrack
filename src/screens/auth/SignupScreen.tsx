/**
 * SignupScreen
 *
 * Implements Firebase Auth signup with MVVM.
 */
import React, { useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Mail, Lock, ArrowLeft } from 'lucide-react-native';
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
import { signup } from '../../services/auth/authService';
import { useAuthStore } from '../../stores/useAuthStore';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Signup'>;

export const SignupScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const isAuthenticating = useAuthStore((state) => state.isAuthenticating);

  const { animatedStyle: headerAnim } = useAnimatedEntry({ delay: 0, translateY: 20 });
  const { animatedStyle: formAnim } = useAnimatedEntry({ delay: 150 });
  const { animatedStyle: footerAnim } = useAnimatedEntry({ delay: 300 });

  const validate = (): boolean => {
    setError(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password.trim() || !confirmPassword.trim()) {
      setError('Please fill in all fields.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return false;
    }
    return true;
  };

  const handleSignup = async () => {
    if (!validate()) return;
    try {
      await signup(email.trim(), password);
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
            <HeadingText size="lg">Create Account</HeadingText>
            <Spacer height={spacing.xs} />
            <BodyText color="secondary">
              Join FitTrack to start your journey.
            </BodyText>
          </Animated.View>

          <Animated.View style={formAnim}>
            <GlassCard>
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
              
              <Spacer height={spacing.lg} />
              
              <Input
                label="Password"
                placeholder="Create a password"
                value={password}
                onChangeText={(text) => { setPassword(text); setError(null); }}
                isPassword
                leftIcon={<Lock color={colors.text.tertiary} size={20} />}
                editable={!isAuthenticating}
              />

              <Spacer height={spacing.lg} />
              
              <Input
                label="Confirm Password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChangeText={(text) => { setConfirmPassword(text); setError(null); }}
                isPassword
                leftIcon={<Lock color={colors.text.tertiary} size={20} />}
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
                title="Sign Up"
                onPress={handleSignup}
                variant="primary"
                fullWidth
                loading={isAuthenticating}
              />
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
  footer: {
    marginTop: spacing['3xl'],
  },
});
