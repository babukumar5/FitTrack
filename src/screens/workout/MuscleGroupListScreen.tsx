import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, TextInput, Platform, KeyboardAvoidingView, ScrollView, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as LucideIcons from 'lucide-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { ScreenContainer, DisplayMedium, BodyText, Spacer } from '../../components';
import { useTheme } from '../../hooks/useTheme';
import { useWorkoutStore } from '../../stores/useWorkoutStore';
import type { WorkoutStackParamList } from '../../types/navigation';
import { tabBar } from '../../constants/layout';
import type { MuscleGroup } from '../../types/workout';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = NativeStackScreenProps<WorkoutStackParamList, 'MuscleGroupList'>;

export const MuscleGroupListScreen: React.FC<Props> = ({ route, navigation }) => {
  const { categoryId, categoryName } = route.params;
  const { colors } = useTheme();
  const { muscleGroups, dailyLog, addCustomMuscleGroup } = useWorkoutStore();

  const [modalVisible, setModalVisible] = useState(false);
  const [muscleGroupName, setMuscleGroupName] = useState('');

  const filteredGroups = muscleGroups.filter(mg => mg.categoryId === categoryId);

  const handleCreateGroup = async () => {
    if (!muscleGroupName.trim()) return;
    await addCustomMuscleGroup(categoryId, muscleGroupName.trim());
    setModalVisible(false);
    setMuscleGroupName('');
  };

  const renderMuscleGroupCard = (group: MuscleGroup) => {
    const setsToday = dailyLog?.muscleGroupTotals[group.id] || 0;
    const isActive = setsToday > 0;
    
    // Independent animated values per card
    const scale = useSharedValue(1);
    
    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }]
    }));

    return (
      <AnimatedPressable
        key={group.id}
        onPressIn={() => { scale.value = withSpring(0.97); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        onPress={() => navigation.navigate('ExerciseList', { muscleGroupId: group.id, muscleGroupName: group.name })}
        style={[
          styles.card,
          animatedStyle,
          { backgroundColor: '#1A1A24', elevation: 3 },
          isActive && {
            borderColor: colors.accent.primary,
            borderWidth: 1,
            shadowColor: colors.accent.primary,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 8,
          }
        ]}
      >
        <View style={styles.cardLeft}>
          <View style={styles.cardTextContainer}>
            <BodyText style={styles.cardTitle}>{group.name}</BodyText>
            <BodyText style={[styles.sessionCount, isActive && { color: colors.accent.primary }]}>
              Today's Sets: {setsToday}
            </BodyText>
          </View>
        </View>
        <LucideIcons.ArrowRight color={isActive ? colors.accent.primary : colors.text.tertiary} size={20} />
      </AnimatedPressable>
    );
  };

  return (
    <ScreenContainer noPadding edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <LucideIcons.ArrowLeft color={colors.text.primary} size={24} />
        </TouchableOpacity>
        <DisplayMedium style={styles.headerTitle}>{categoryName}</DisplayMedium>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { paddingBottom: tabBar.height + 90 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.groupsContainer}>
          {filteredGroups.map(renderMuscleGroupCard)}
          {filteredGroups.length === 0 && (
            <BodyText style={styles.emptyText}>No muscle groups found. Add one below!</BodyText>
          )}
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
          <BodyText style={styles.addButtonText}>Add Muscle Group</BodyText>
        </TouchableOpacity>
      </View>

      {/* Create Custom Muscle Group Modal */}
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
              <BodyText style={styles.modalHeader}>Create Muscle Group</BodyText>
              
              <Spacer size="md" />

              <BodyText style={styles.modalLabel}>Muscle Group Name</BodyText>
              <TextInput
                style={[styles.modalInput, { color: colors.text.primary, marginBottom: 8 }]}
                placeholder="e.g. Forearms"
                placeholderTextColor="rgba(255,255,255,0.3)"
                value={muscleGroupName}
                onChangeText={setMuscleGroupName}
                autoFocus
              />

              <Spacer size="lg" />

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => {
                    setModalVisible(false);
                    setMuscleGroupName('');
                  }}
                >
                  <BodyText style={styles.cancelBtnText}>Cancel</BodyText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.createBtn, { backgroundColor: colors.accent.primary, opacity: muscleGroupName.trim() ? 1 : 0.5 }]}
                  onPress={handleCreateGroup}
                  disabled={!muscleGroupName.trim()}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
    marginTop: Platform.OS === 'android' ? 12 : 0,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
  },
  backButton: {
    padding: 6,
    marginLeft: -6,
  },
  placeholder: {
    width: 36,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  groupsContainer: {
    gap: 12,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: 'rgba(255, 255, 255, 0.5)',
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
  cardTextContainer: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  sessionCount: {
    fontSize: 13,
    color: '#7C4DFF',
    fontWeight: '600',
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
