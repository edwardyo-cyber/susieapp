import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius, fontSize } from '../theme';

interface Props {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  onRetry: () => void;
  onBack: () => void;
}

export function ScoreBadge({ score, totalQuestions, correctAnswers, onRetry, onBack }: Props) {
  const passed = score >= 70;

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{passed ? '🎉' : '📚'}</Text>
      <Text style={[styles.score, passed ? styles.scorePass : styles.scoreFail]}>{score}%</Text>
      <Text style={styles.detail}>
        {correctAnswers} / {totalQuestions} correct
      </Text>
      <Text style={[styles.message, passed ? styles.messagePass : styles.messageFail]}>
        {passed ? 'Great job! You passed!' : 'Keep studying and try again!'}
      </Text>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.retryButton} onPress={onRetry} activeOpacity={0.7}>
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
          <Text style={styles.backText}>Back to Lessons</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  emoji: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  score: {
    fontSize: 56,
    fontWeight: '800',
  },
  scorePass: {
    color: colors.correct,
  },
  scoreFail: {
    color: colors.accent,
  },
  detail: {
    fontSize: fontSize.lg,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  message: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    marginTop: spacing.md,
    textAlign: 'center',
  },
  messagePass: {
    color: colors.correct,
  },
  messageFail: {
    color: colors.textMuted,
  },
  buttons: {
    marginTop: spacing.xl,
    width: '100%',
    gap: spacing.md,
  },
  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  backButton: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  backText: {
    color: colors.text,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
});
