import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, TextInput, Platform, KeyboardAvoidingView, ScrollView, Alert, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as LucideIcons from 'lucide-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { ScreenContainer, DisplayMedium, BodyText, Spacer } from '../../components';
import { useTheme } from '../../hooks/useTheme';
import { useWorkoutStore } from '../../stores/useWorkoutStore';
import type { WorkoutStackParamList } from '../../types/navigation';
import { tabBar } from '../../constants/layout';
import type { ExerciseDefinition } from '../../types/workout';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = NativeStackScreenProps<WorkoutStackParamList, 'ExerciseList'>;

const AnimatedProgressBar = ({ sets, color }: { sets: number, color: string }) => {
  const maxSets = Math.max(5, sets);
  const progress = sets / maxSets;
  
  const widthAnim = useSharedValue(0);
  
  useEffect(() => {
    widthAnim.value = withTiming(progress * 100, { duration: 400 });
  }, [progress, widthAnim]);
  
  const barStyle = useAnimatedStyle(() => ({
    width: `${widthAnim.value}%`,
  }));
  
  return (
    <View style={styles.progressBarContainer}>
      <Animated.View style={[styles.progressBarFill, { backgroundColor: color }, barStyle]} />
    </View>
  );
};

export const ExerciseListScreen: React.FC<Props> = ({ route, navigation }) => {
  const { muscleGroupId, muscleGroupName } = route.params;
  const { colors } = useTheme();
  const { 
    exercises, 
    dailyLog, 
    muscleGroups,
    incrementSet, 
    decrementSet, 
    addCustomExercise,
    updateCustomExercise,
    deleteCustomExercise
  } = useWorkoutStore();

  const [modalVisible, setModalVisible] = useState(false);
  const [exerciseName, setExerciseName] = useState('');
  
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingExerciseId, setEditingExerciseId] = useState<string | null>(null);
  const [editExerciseName, setEditExerciseName] = useState('');

  const muscleGroup = muscleGroups.find(mg => mg.id === muscleGroupId);
  const categoryId = muscleGroup?.categoryId || 'gym';

  const filteredExercises = exercises.filter(ex => ex.muscleGroupId === muscleGroupId);

  const totalSets = dailyLog?.muscleGroupTotals[muscleGroupId] || 0;
  const exercisesCompleted = filteredExercises.filter(ex => (dailyLog?.exerciseSets[ex.id] || 0) > 0).length;

  const handleCreateExercise = async () => {
    if (!exerciseName.trim()) return;
    await addCustomExercise(muscleGroupId, exerciseName.trim());
    setModalVisible(false);
    setExerciseName('');
  };
  
  const handleEditExercise = async () => {
    if (!editExerciseName.trim() || !editingExerciseId) return;
    await updateCustomExercise(editingExerciseId, editExerciseName.trim());
    setEditModalVisible(false);
    setEditingExerciseId(null);
    setEditExerciseName('');
  };
  
  const handleDeleteExercise = async (id: string) => {
    await deleteCustomExercise(id);
  };
  
  const openActionSheet = (ex: ExerciseDefinition) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const options = [];
    
    if (ex.isCustom) {
      options.push({
        text: 'Rename',
        onPress: () => {
          setEditingExerciseId(ex.id);
          setEditExerciseName(ex.name);
          setEditModalVisible(true);
        }
      });
    }
    
    options.push({
      text: 'Duplicate',
      onPress: () => {
        addCustomExercise(muscleGroupId, `${ex.name} (Copy)`);
      }
    });
    
    if (ex.isCustom) {
      options.push({
        text: 'Delete',
        style: 'destructive' as const,
        onPress: () => {
          Alert.alert('Delete Exercise', 'Are you sure you want to delete this exercise?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: () => handleDeleteExercise(ex.id) }
          ]);
        }
      });
    }
    
    options.push({ text: 'Cancel', style: 'cancel' as const });
    
    Alert.alert(ex.name, 'Choose an action', options);
  };

  const renderExerciseCard = (exercise: ExerciseDefinition) => {
    const setsCompleted = dailyLog?.exerciseSets[exercise.id] || 0;
    const isActive = setsCompleted > 0;

    return (
      <Pressable 
        key={exercise.id} 
        onLongPress={() => openActionSheet(exercise)}
        delayLongPress={300}
      >
        {({ pressed }) => (
          <Animated.View style={[
            styles.card, 
            { backgroundColor: '#1A1A24', elevation: 3 },
            isActive && {
              borderColor: colors.accent.primary,
              borderWidth: 1,
              shadowColor: colors.accent.primary,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.3,
              shadowRadius: 10,
              elevation: 8,
            },
            pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] } // Simple pressed state
          ]}>
            
            <View style={styles.cardContentRow}>
              <View style={styles.cardInfoColumn}>
                <BodyText style={styles.cardTitle} numberOfLines={1}>{exercise.name}</BodyText>
                
                <View style={styles.setsInfoContainer}>
                  <BodyText style={styles.setsLabel}>TODAY'S</BodyText>
                  <Animated.Text style={[styles.setsNumber, isActive && { color: colors.accent.primary }]}>
                    {setsCompleted}
                  </Animated.Text>
                </View>
              </View>
              
              <View style={styles.controls}>
                <TouchableOpacity 
                  style={[styles.controlBtn, { backgroundColor: 'rgba(255,255,255,0.05)' }]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    decrementSet(exercise.id, muscleGroupId, categoryId);
                  }}
                  disabled={setsCompleted === 0}
                  activeOpacity={0.7}
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                  <LucideIcons.Minus color={setsCompleted > 0 ? colors.text.primary : colors.text.tertiary} size={22} />
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.controlBtn, { backgroundColor: colors.accent.primary }]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                    incrementSet(exercise.id, muscleGroupId, categoryId);
                  }}
                  activeOpacity={0.7}
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                  <LucideIcons.Plus color="#FFFFFF" size={22} />
                </TouchableOpacity>
              </View>
            </View>

            <AnimatedProgressBar sets={setsCompleted} color={colors.accent.primary} />
            
          </Animated.View>
        )}
      </Pressable>
    );
  };

  return (
    <ScreenContainer noPadding edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <LucideIcons.ArrowLeft color={colors.text.primary} size={24} />
        </TouchableOpacity>
        <DisplayMedium style={styles.headerTitle}>{muscleGroupName}</DisplayMedium>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { paddingBottom: tabBar.height + 90 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Summary Card */}
        <View style={[styles.summaryCard, { backgroundColor: 'rgba(124, 77, 255, 0.1)', borderColor: 'rgba(124, 77, 255, 0.3)' }]}>
          <BodyText style={styles.summaryTitle}>Today's Workout</BodyText>
          <View style={styles.summaryStatsRow}>
            <View style={styles.statItem}>
              <BodyText style={styles.statValue}>{totalSets}</BodyText>
              <BodyText style={styles.statLabel}>Total Sets</BodyText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <BodyText style={styles.statValue}>{exercisesCompleted}</BodyText>
              <BodyText style={styles.statLabel}>Completed</BodyText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <BodyText style={[styles.statValue, { fontSize: 16 }]} numberOfLines={1}>{muscleGroupName}</BodyText>
              <BodyText style={styles.statLabel}>Target</BodyText>
            </View>
          </View>
        </View>

        <View style={styles.exercisesContainer}>
          {filteredExercises.map(renderExerciseCard)}
          {filteredExercises.length === 0 && (
            <BodyText style={styles.emptyText}>No exercises found. Add one below!</BodyText>
          )}
        </View>
      </ScrollView>

      {/* Floating Bottom Button */}
      <View style={[styles.fixedBottomContainer, { bottom: tabBar.height + 12 }]} pointerEvents="box-none">
        <TouchableOpacity
          activeOpacity={0.9}
          style={[styles.floatingAddButton, { backgroundColor: colors.accent.primary }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setModalVisible(true);
          }}
        >
          <LucideIcons.Plus color="#FFFFFF" size={24} style={{ marginRight: 8 }} />
          <BodyText style={styles.floatingAddButtonText}>Add Exercise</BodyText>
        </TouchableOpacity>
      </View>

      {/* Create Custom Exercise Modal */}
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
              <BodyText style={styles.modalHeader}>Create Exercise</BodyText>
              
              <Spacer size="md" />

              <BodyText style={styles.modalLabel}>Exercise Name</BodyText>
              <TextInput
                style={[styles.modalInput, { color: colors.text.primary, marginBottom: 8 }]}
                placeholder="e.g. Incline Cable Fly"
                placeholderTextColor="rgba(255,255,255,0.3)"
                value={exerciseName}
                onChangeText={setExerciseName}
                autoFocus
              />

              <Spacer size="lg" />

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => {
                    setModalVisible(false);
                    setExerciseName('');
                  }}
                >
                  <BodyText style={styles.cancelBtnText}>Cancel</BodyText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.createBtn, { backgroundColor: colors.accent.primary, opacity: exerciseName.trim() ? 1 : 0.5 }]}
                  onPress={handleCreateExercise}
                  disabled={!exerciseName.trim()}
                >
                  <BodyText style={styles.createBtnText}>Create</BodyText>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
      
      {/* Edit Custom Exercise Modal */}
      <Modal
        visible={editModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardContainer}
          >
            <View style={styles.modalContent}>
              <BodyText style={styles.modalHeader}>Edit Exercise</BodyText>
              
              <Spacer size="md" />

              <BodyText style={styles.modalLabel}>Exercise Name</BodyText>
              <TextInput
                style={[styles.modalInput, { color: colors.text.primary, marginBottom: 8 }]}
                placeholder="Exercise Name"
                placeholderTextColor="rgba(255,255,255,0.3)"
                value={editExerciseName}
                onChangeText={setEditExerciseName}
                autoFocus
              />

              <Spacer size="lg" />

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => {
                    setEditModalVisible(false);
                    setEditExerciseName('');
                    setEditingExerciseId(null);
                  }}
                >
                  <BodyText style={styles.cancelBtnText}>Cancel</BodyText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.createBtn, { backgroundColor: colors.accent.primary, opacity: editExerciseName.trim() ? 1 : 0.5 }]}
                  onPress={handleEditExercise}
                  disabled={!editExerciseName.trim()}
                >
                  <BodyText style={styles.createBtnText}>Save</BodyText>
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
  summaryCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
    marginBottom: 24,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  summaryStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.5)',
    textTransform: 'uppercase',
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  exercisesContainer: {
    gap: 12,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  card: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  cardContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardInfoColumn: {
    flex: 1,
    gap: 4,
    paddingRight: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  setsInfoContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  setsLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.5)',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  setsNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  controlBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 2,
    overflow: 'hidden',
    width: '100%',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  fixedBottomContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  floatingAddButton: {
    height: 60,
    paddingHorizontal: 32,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7C4DFF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  floatingAddButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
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
