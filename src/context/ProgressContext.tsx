import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { UserProgress, LessonProgress } from '../types';
import { loadProgress, saveProgress } from '../utils/storage';

interface ProgressContextValue {
  progress: UserProgress;
  loading: boolean;
  markLessonComplete: (lessonId: string) => void;
  saveQuizScore: (lessonId: string, score: number) => void;
  isLessonCompleted: (lessonId: string) => boolean;
  getBestScore: (lessonId: string) => number | undefined;
  getQuizAttempts: (lessonId: string) => number;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>({
    lessons: {},
    totalLessonsCompleted: 0,
    totalQuizzesPassed: 0,
    currentStreak: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProgress().then((p) => {
      setProgress(p);
      setLoading(false);
    });
  }, []);

  const persist = useCallback((updated: UserProgress) => {
    setProgress(updated);
    saveProgress(updated);
  }, []);

  const markLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const existing = prev.lessons[lessonId];
      if (existing?.completed) return prev;

      const updated: UserProgress = {
        ...prev,
        totalLessonsCompleted: prev.totalLessonsCompleted + 1,
        lastActiveDate: new Date().toISOString(),
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            lessonId,
            completed: true,
            completedAt: new Date().toISOString(),
            quizScore: existing?.quizScore,
            quizAttempts: existing?.quizAttempts ?? 0,
            lastAttemptAt: existing?.lastAttemptAt,
          },
        },
      };
      saveProgress(updated);
      return updated;
    });
  }, []);

  const saveQuizScore = useCallback((lessonId: string, score: number) => {
    setProgress((prev) => {
      const existing = prev.lessons[lessonId];
      const prevBest = existing?.quizScore ?? 0;
      const newBest = Math.max(prevBest, score);
      const wasPassedBefore = (existing?.quizScore ?? 0) >= 70;
      const isPassedNow = newBest >= 70;
      const newlyPassed = !wasPassedBefore && isPassedNow;

      const updated: UserProgress = {
        ...prev,
        totalQuizzesPassed: prev.totalQuizzesPassed + (newlyPassed ? 1 : 0),
        lastActiveDate: new Date().toISOString(),
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            lessonId,
            completed: existing?.completed ?? false,
            completedAt: existing?.completedAt,
            quizScore: newBest,
            quizAttempts: (existing?.quizAttempts ?? 0) + 1,
            lastAttemptAt: new Date().toISOString(),
          },
        },
      };
      saveProgress(updated);
      return updated;
    });
  }, []);

  const isLessonCompleted = useCallback(
    (lessonId: string) => progress.lessons[lessonId]?.completed ?? false,
    [progress]
  );

  const getBestScore = useCallback(
    (lessonId: string) => progress.lessons[lessonId]?.quizScore,
    [progress]
  );

  const getQuizAttempts = useCallback(
    (lessonId: string) => progress.lessons[lessonId]?.quizAttempts ?? 0,
    [progress]
  );

  return (
    <ProgressContext.Provider
      value={{ progress, loading, markLessonComplete, saveQuizScore, isLessonCompleted, getBestScore, getQuizAttempts }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
