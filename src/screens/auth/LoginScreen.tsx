/**
 * LoginScreen — Email/password login.
 *
 * Implements MVVM with Firebase Auth via authService.
 */
import React, { useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Mail, Lock } from 'lucide-react-native';
import Animated from 'react-native-reanimated';
import {
  ScreenContainer,
  DisplayMedium,
  BodyText,
  Button,
  GlassCard,
  Spacer,
  Input,
} from '../../components';
import { useAnimatedEntry } from '../../hooks/useAnimatedEntry';
import { useTheme } from '../../hooks/useTheme';
import { spacing } from '../../constants/theme';
import { login } from '../../services/auth/authService';
import { useAuthStore } from '../../stores/useAuthStore';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const isAuthenticating = useAuthStore((state) => state.isAuthenticating);

  const { animatedStyle: logoAnim } = useAnimatedEntry({ delay: 0, translateY: 30 });
  const { animatedStyle: formAnim } = useAnimatedEntry({ delay: 150 });
  const { animatedStyle: footerAnim } = useAnimatedEntry({ delay: 300 });

  const validate = (): boolean => {
    setError(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password.trim()) {
      setError('Please enter both email and password.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return false;
    }
    return true;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    try {
      await login(email.trim(), password);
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
          <Animated.View style={[logoAnim, styles.logoSection]}>
            <DisplayMedium align="center">FitTrack</DisplayMedium>
            <Spacer height={spacing.sm} />
            <BodyText color="secondary" align="center">
              Track. Improve. Repeat.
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
                placeholder="Enter your password"
                value={password}
                onChangeText={(text) => { setPassword(text); setError(null); }}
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
                title="Sign In"
                onPress={handleLogin}
                variant="primary"
                fullWidth
                loading={isAuthenticating}
              />

              <Spacer height={spacing.md} />

              <Button
                title="Forgot Password?"
                onPress={() => navigation.navigate('ForgotPassword')}
                variant="ghost"
                fullWidth
                disabled={isAuthenticating}
              />
            </GlassCard>
          </Animated.View>

          <Animated.View style={[footerAnim, styles.footer]}>
            <BodyText color="secondary" align="center">
              Don't have an account?
            </BodyText>
            <Spacer height={spacing.sm} />
            <Button
              title="Create Account"
              onPress={() => navigation.navigate('Signup')}
              variant="secondary"
              fullWidth
              disabled={isAuthenticating}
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
  logoSection: {
    alignItems: 'center',
    marginBottom: spacing['4xl'],
  },
  errorContainer: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
  footer: {
    marginTop: spacing['3xl'],
  },
});
