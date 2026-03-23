import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProgress } from '../types';

const PROGRESS_KEY = 'nihongo_progress';

const defaultProgress: UserProgress = {
  lessons: {},
  totalLessonsCompleted: 0,
  totalQuizzesPassed: 0,
  currentStreak: 0,
  lastActiveDate: undefined,
};

export async function loadProgress(): Promise<UserProgress> {
  try {
    const data = await AsyncStorage.getItem(PROGRESS_KEY);
    if (data) return JSON.parse(data);
    return { ...defaultProgress };
  } catch {
    return { ...defaultProgress };
  }
}

export async function saveProgress(progress: UserProgress): Promise<void> {
  try {
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // silently fail
  }
}
