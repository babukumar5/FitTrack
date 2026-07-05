/**
 * ProfileScreen
 *
 * User profile, settings, achievements, and theme toggling.
 */
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { LogOut, Moon, Sun, Monitor } from 'lucide-react-native';
import Animated from 'react-native-reanimated';
import {
  ScreenContainer,
  GlassCard,
  HeadingText,
  BodyText,
  TitleText,
  IconButton,
  Button,
  Spacer,
} from '../../components';
import { useAnimatedEntry } from '../../hooks/useAnimatedEntry';
import { useThemeStore, ThemeMode } from '../../stores/useThemeStore';
import { useAuthStore } from '../../stores/useAuthStore';
import { logout } from '../../services/auth/authService';
import { useTheme } from '../../hooks/useTheme';
import { spacing } from '../../constants/theme';

export const ProfileScreen: React.FC = () => {
  const { colors } = useTheme();
  const { mode, setMode } = useThemeStore();
  const user = useAuthStore((state) => state.user);
  
  const { animatedStyle: headerAnimatedStyle } = useAnimatedEntry({ delay: 0 });
  const { animatedStyle: cardAnimatedStyle } = useAnimatedEntry({ delay: 100 });
  const { animatedStyle: settingsAnimatedStyle } = useAnimatedEntry({ delay: 200 });

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'User';
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View style={[styles.header, headerAnimatedStyle]}>
          <HeadingText size="lg">Profile</HeadingText>
          <IconButton
            icon={<LogOut color={colors.accent.error} size={20} />}
            onPress={handleLogout}
            variant="ghost"
          />
        </Animated.View>

        <Spacer size="xl" />

        <Animated.View style={cardAnimatedStyle}>
          <GlassCard intensity="heavy" padding={spacing['2xl']}>
            <View style={styles.userRow}>
              <View
                style={[
                  styles.avatarPlaceholder,
                  { backgroundColor: colors.accent.primary },
                ]}
              >
                <TitleText color="inverse">{initial}</TitleText>
              </View>
              <View style={styles.userInfo}>
                <TitleText>{displayName}</TitleText>
                <BodyText color="secondary">{user?.email}</BodyText>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        <Spacer size="xl" />

        <Animated.View style={settingsAnimatedStyle}>
          <GlassCard intensity="medium" padding={spacing['2xl']}>
            <TitleText>Theme Preferences</TitleText>
            <Spacer size="lg" />
            <View style={styles.themeRow}>
              <Button
                title="System"
                variant={mode === 'system' ? 'primary' : 'secondary'}
                onPress={() => setMode('system')}
                leftIcon={<Monitor color={mode === 'system' ? colors.text.inverse : colors.text.primary} size={16} />}
                size="sm"
                style={styles.themeBtn}
              />
              <Spacer size="sm" horizontal />
              <Button
                title="Light"
                variant={mode === 'light' ? 'primary' : 'secondary'}
                onPress={() => setMode('light')}
                leftIcon={<Sun color={mode === 'light' ? colors.text.inverse : colors.text.primary} size={16} />}
                size="sm"
                style={styles.themeBtn}
              />
              <Spacer size="sm" horizontal />
              <Button
                title="Dark"
                variant={mode === 'dark' ? 'primary' : 'secondary'}
                onPress={() => setMode('dark')}
                leftIcon={<Moon color={mode === 'dark' ? colors.text.inverse : colors.text.primary} size={16} />}
                size="sm"
                style={styles.themeBtn}
              />
            </View>
          </GlassCard>
        </Animated.View>
        
        {/* Extra space for Bottom Tab Bar */}
        <Spacer size="6xl" />
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: spacing.xl,
    paddingBottom: spacing['7xl'],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    marginLeft: spacing.lg,
  },
  themeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  themeBtn: {
    flex: 1,
  }
});
