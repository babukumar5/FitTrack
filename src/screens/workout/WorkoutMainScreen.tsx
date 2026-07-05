import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, TextInput, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as LucideIcons from 'lucide-react-native';
import { ScreenContainer, DisplayMedium, BodyText, Spacer } from '../../components';
import { useTheme } from '../../hooks/useTheme';
import { useWorkoutStore } from '../../stores/useWorkoutStore';
import type { WorkoutStackParamList } from '../../types/navigation';
import { useAnimatedEntry } from '../../hooks/useAnimatedEntry';
import Animated from 'react-native-reanimated';
import { tabBar } from '../../constants/layout';
import type { WorkoutCategory } from '../../types/workout';

type Props = NativeStackScreenProps<WorkoutStackParamList, 'WorkoutMain'>;

export const WorkoutMainScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();
  const { animatedStyle } = useAnimatedEntry({ delay: 50 });
  const { categories, dailyLog, initialize, addCustomCategory } = useWorkoutStore();

  const [modalVisible, setModalVisible] = useState(false);
  const [categoryName, setCategoryName] = useState('');
  const [categoryDesc, setCategoryDesc] = useState('');

  useEffect(() => {
    initialize();
  }, []);

  const handleCreateCategory = async () => {
    if (!categoryName.trim()) return;
    await addCustomCategory(categoryName.trim(), categoryDesc.trim());
    setModalVisible(false);
    setCategoryName('');
    setCategoryDesc('');
  };

  const getIconForCategory = (catId: string) => {
    switch (catId) {
      case 'gym': return 'Dumbbell';
      case 'calisthenics': return 'Flame';
      case 'yoga': return 'Wind';
      default: return 'FolderPlus';
    }
  };

  const renderCategoryCard = (category: WorkoutCategory) => {
    const Icon = (LucideIcons as any)[getIconForCategory(category.id)] || LucideIcons.Activity;
    // Show today's sets for the category
    const setsToday = dailyLog?.categoryTotals[category.id] || 0;

    return (
      <TouchableOpacity
        key={category.id}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('MuscleGroupList', { categoryId: category.id, categoryName: category.name })}
        style={[styles.card, { backgroundColor: '#1A1A24', shadowColor: '#000', elevation: 3 }]}
      >
        <View style={styles.cardLeft}>
          <View style={[styles.iconContainer, { backgroundColor: colors.accent.primary + '15' }]}>
            <Icon color={colors.accent.primary} size={22} />
          </View>
          <View style={styles.cardTextContainer}>
            <BodyText style={styles.cardTitle}>{category.name}</BodyText>
            {!!category.description && (
              <BodyText style={styles.cardDescription}>{category.description}</BodyText>
            )}
            <BodyText style={styles.sessionCount}>{setsToday} Sets Today</BodyText>
          </View>
        </View>
        <LucideIcons.ArrowRight color={colors.accent.primary} size={20} />
      </TouchableOpacity>
    );
  };

  return (
    <ScreenContainer noPadding edges={['top', 'left', 'right']}>
      <Animated.View style={[animatedStyle, { flex: 1 }]}>
        <ScrollView 
          contentContainerStyle={[styles.scrollContent, { paddingBottom: tabBar.height + 90 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <DisplayMedium style={styles.headerTitle}>Workout</DisplayMedium>
            <TouchableOpacity style={styles.bellIcon}>
              <LucideIcons.Bell color={colors.text.primary} size={24} />
            </TouchableOpacity>
          </View>

          <View style={styles.categoriesContainer}>
            {categories.map(cat => renderCategoryCard(cat))}
          </View>
        </ScrollView>

        {/* Fixed bottom button */}
        <View style={[styles.fixedBottomContainer, { bottom: tabBar.height + 12 }]}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={[styles.addButton, { backgroundColor: colors.accent.primary }]}
            onPress={() => setModalVisible(true)}
          >
            <LucideIcons.Plus color="#FFFFFF" size={20} style={{ marginRight: 6 }} />
            <BodyText style={styles.addButtonText}>Add Category</BodyText>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Create Custom Category Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardContainer}
          >
            <View style={styles.modalContent}>
              <BodyText style={styles.modalHeader}>Create Category</BodyText>
              
              <Spacer size="md" />

              <BodyText style={styles.modalLabel}>Category Name</BodyText>
              <TextInput
                style={[styles.modalInput, { color: colors.text.primary }]}
                placeholder="e.g. Powerlifting"
                placeholderTextColor="rgba(255,255,255,0.3)"
                value={categoryName}
                onChangeText={setCategoryName}
                autoFocus
              />

              <BodyText style={styles.modalLabel}>Description (Optional)</BodyText>
              <TextInput
                style={[styles.modalInput, { color: colors.text.primary, marginBottom: 8 }]}
                placeholder="e.g. Heavy lifting focused"
                placeholderTextColor="rgba(255,255,255,0.3)"
                value={categoryDesc}
                onChangeText={setCategoryDesc}
              />

              <Spacer size="lg" />

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => {
                    setModalVisible(false);
                    setCategoryName('');
                    setCategoryDesc('');
                  }}
                >
                  <BodyText style={styles.cancelBtnText}>Cancel</BodyText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.createBtn, { backgroundColor: colors.accent.primary, opacity: categoryName.trim() ? 1 : 0.5 }]}
                  onPress={handleCreateCategory}
                  disabled={!categoryName.trim()}
                >
                  <BodyText style={styles.createBtnText}>Create</BodyText>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: Platform.OS === 'android' ? 12 : 0,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
  },
  bellIcon: {
    padding: 6,
  },
  categoriesContainer: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderRadius: 18,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  cardTextContainer: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  cardDescription: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  sessionCount: {
    fontSize: 13,
    color: '#7C4DFF',
    fontWeight: '600',
    marginTop: 4,
  },
  fixedBottomContainer: {
    position: 'absolute',
    left: 20,
    right: 20,
    zIndex: 10,
  },
  addButton: {
    height: 52,
    borderRadius: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7C4DFF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  keyboardContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1A1A24',
    borderRadius: 18,
    width: '100%',
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  modalHeader: {
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
  modalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    paddingHorizontal: 16,
    height: 48,
    fontSize: 16,
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 15,
    fontWeight: '600',
  },
  createBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
