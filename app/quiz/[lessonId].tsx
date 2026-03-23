import { useState, useCallback } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useLessonData } from '../../src/hooks/useLessonData';
import { useProgress } from '../../src/context/ProgressContext';
import { useSpeech } from '../../src/hooks/useSpeech';
import { ProgressBar } from '../../src/components/ProgressBar';
import { QuizOption } from '../../src/components/QuizOption';
import { FillBlank } from '../../src/components/FillBlank';
import { MatchingPair } from '../../src/components/MatchingPair';
import { ScoreBadge } from '../../src/components/ScoreBadge';
import { SpeakButton } from '../../src/components/SpeakButton';
import { colors, spacing, radius, fontSize } from '../../src/theme';

type Phase = 'answering' | 'feedback' | 'results';

export default function QuizScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const router = useRouter();
  const { lesson, quiz } = useLessonData(lessonId);
  const { saveQuizScore } = useProgress();

  const { speak, speaking } = useSpeech();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [phase, setPhase] = useState<Phase>('answering');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [fillAnswered, setFillAnswered] = useState(false);
  const [matchAnswered, setMatchAnswered] = useState(false);

  if (!quiz || !lesson) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Quiz not found</Text>
      </View>
    );
  }

  const questions = quiz.questions;
  const current = questions[currentIndex];
  const totalQuestions = questions.length;

  const goNext = useCallback(() => {
    if (currentIndex + 1 >= totalQuestions) {
      const score = Math.round(((correctCount) / totalQuestions) * 100);
      saveQuizScore(lessonId, score);
      setPhase('results');
    } else {
      setCurrentIndex((i) => i + 1);
      setPhase('answering');
      setSelectedOption(null);
      setFillAnswered(false);
      setMatchAnswered(false);
    }
  }, [currentIndex, totalQuestions, correctCount, lessonId]);

  const handleMCQSelect = (idx: number) => {
    if (phase !== 'answering') return;
    setSelectedOption(idx);
    const isCorrect = idx === current.correctIndex;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
    setPhase('feedback');
  };

  const handleFillAnswer = (correct: boolean) => {
    setFillAnswered(true);
    if (correct) {
      setCorrectCount((c) => c + 1);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
    setPhase('feedback');
  };

  const handleMatchComplete = (allCorrect: boolean) => {
    setMatchAnswered(true);
    if (allCorrect) {
      setCorrectCount((c) => c + 1);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setPhase('feedback');
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setCorrectCount(0);
    setPhase('answering');
    setSelectedOption(null);
    setFillAnswered(false);
    setMatchAnswered(false);
  };

  if (phase === 'results') {
    const score = Math.round((correctCount / totalQuestions) * 100);
    return (
      <>
        <Stack.Screen options={{ headerTitle: 'Results' }} />
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
          <ScoreBadge
            score={score}
            totalQuestions={totalQuestions}
            correctAnswers={correctCount}
            onRetry={handleRetry}
            onBack={() => router.back()}
          />
        </ScrollView>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerTitle: `${lesson.title} Practice` }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.progressRow}>
          <ProgressBar progress={(currentIndex + 1) / totalQuestions} />
          <Text style={styles.progressText}>
            {currentIndex + 1} / {totalQuestions}
          </Text>
        </View>

        <View style={styles.promptRow}>
          <Text style={styles.prompt}>{current.prompt}</Text>
          {/* Show speak button when prompt contains Japanese text */}
          {current.prompt.match(/[\u3000-\u9fff]/) && (
            <SpeakButton
              speaking={speaking}
              onPress={() => speak(current.prompt.replace(/^.*?"/, '').replace(/".*$/, ''))}
            />
          )}
        </View>
        {current.promptJp && (
          <View style={styles.promptJpRow}>
            <Text style={styles.promptJp}>{current.promptJp}</Text>
            <SpeakButton
              size="sm"
              speaking={speaking}
              onPress={() => speak(current.promptJp!)}
            />
          </View>
        )}

        {/* Multiple Choice */}
        {current.type === 'multiple-choice' && current.options && (
          <View style={styles.optionsContainer}>
            {current.options.map((option, idx) => {
              let state: 'neutral' | 'correct' | 'incorrect' | 'dimmed' = 'neutral';
              if (phase === 'feedback') {
                if (idx === current.correctIndex) state = 'correct';
                else if (idx === selectedOption) state = 'incorrect';
                else state = 'dimmed';
              }
              return (
                <QuizOption
                  key={idx}
                  label={option}
                  state={state}
                  onPress={() => handleMCQSelect(idx)}
                  disabled={phase === 'feedback'}
                />
              );
            })}
          </View>
        )}

        {/* Fill in the Blank */}
        {current.type === 'fill-blank' && current.sentence && current.correctAnswer && current.wordBank && (
          <FillBlank
            sentence={current.sentence}
            correctAnswer={current.correctAnswer}
            wordBank={current.wordBank}
            hint={current.hint}
            onAnswer={handleFillAnswer}
            answered={fillAnswered}
          />
        )}

        {/* Matching */}
        {current.type === 'matching' && current.pairs && (
          <MatchingPair
            pairs={current.pairs}
            onComplete={handleMatchComplete}
            answered={matchAnswered}
          />
        )}

        {/* Next Button */}
        {phase === 'feedback' && (
          <TouchableOpacity style={styles.nextButton} onPress={goNext} activeOpacity={0.8}>
            <Text style={styles.nextText}>
              {currentIndex + 1 >= totalQuestions ? 'See Results' : 'Next Question'}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: fontSize.lg,
    color: colors.textMuted,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  progressText: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    fontWeight: '600',
    minWidth: 40,
    textAlign: 'right',
  },
  promptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  prompt: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
    marginRight: spacing.sm,
  },
  promptJpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  promptJp: {
    fontSize: fontSize.jpLarge,
    color: colors.primary,
  },
  optionsContainer: {
    marginTop: spacing.lg,
  },
  nextButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  nextText: {
    color: '#FFFFFF',
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
});
