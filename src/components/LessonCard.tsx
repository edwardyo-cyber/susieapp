import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Lesson } from '../types';
import { colors, spacing, radius, fontSize } from '../theme';

interface Props {
  lesson: Lesson;
  completed: boolean;
  bestScore?: number;
  onPress: () => void;
}

export function LessonCard({ lesson, completed, bestScore, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.left}>
        <Text style={styles.check}>{completed ? '✅' : '○'}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{lesson.title}</Text>
        <Text style={styles.titleJp}>{lesson.titleJp}</Text>
        <Text style={styles.description}>{lesson.description}</Text>
      </View>
      {bestScore !== undefined && (
        <View style={[styles.scoreBadge, bestScore >= 70 ? styles.scorePass : styles.scoreFail]}>
          <Text style={[styles.scoreText, bestScore >= 70 ? styles.scorePassText : styles.scoreFailText]}>
            {bestScore}%
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  left: {
    marginRight: spacing.md,
  },
  check: {
    fontSize: 20,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  titleJp: {
    fontSize: fontSize.sm,
    color: colors.primary,
    marginTop: 2,
  },
  description: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  scoreBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    marginLeft: spacing.sm,
  },
  scorePass: {
    backgroundColor: colors.correctBg,
  },
  scoreFail: {
    backgroundColor: colors.incorrectBg,
  },
  scoreText: {
    fontSize: fontSize.sm,
    fontWeight: '700',
  },
  scorePassText: {
    color: colors.correct,
  },
  scoreFailText: {
    color: colors.incorrect,
  },
});
