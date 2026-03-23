import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { topics } from '../../../src/data/lessons';
import { getQuizByLessonId } from '../../../src/data/quizzes';
import { getLessonById } from '../../../src/data/lessons';
import { useProgress } from '../../../src/context/ProgressContext';
import { colors, spacing, radius, fontSize } from '../../../src/theme';

export default function PracticeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isLessonCompleted, getBestScore, getQuizAttempts } = useProgress();

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Practice</Text>
      <Text style={styles.subtitle}>Test your knowledge with quizzes</Text>

      {topics.map((topic) => (
        <View key={topic.id} style={styles.topicSection}>
          <Text style={styles.topicTitle}>
            {topic.icon} {topic.title}
          </Text>

          {topic.lessonIds.map((lessonId) => {
            const lesson = getLessonById(lessonId);
            const quiz = getQuizByLessonId(lessonId);
            if (!lesson || !quiz) return null;

            const completed = isLessonCompleted(lessonId);
            const bestScore = getBestScore(lessonId);
            const attempts = getQuizAttempts(lessonId);
            const passed = (bestScore ?? 0) >= 70;

            return (
              <TouchableOpacity
                key={lessonId}
                style={[styles.quizCard, !completed && styles.quizCardLocked]}
                onPress={() => {
                  if (completed) router.push(`/quiz/${lessonId}`);
                }}
                activeOpacity={completed ? 0.7 : 1}
              >
                <View style={styles.quizLeft}>
                  <Text style={styles.quizIcon}>
                    {!completed ? '🔒' : passed ? '✅' : '📝'}
                  </Text>
                </View>
                <View style={styles.quizInfo}>
                  <Text style={[styles.quizTitle, !completed && styles.quizTitleLocked]}>
                    {lesson.title}
                  </Text>
                  <Text style={styles.quizMeta}>
                    {!completed
                      ? 'Complete the lesson first'
                      : attempts > 0
                      ? `Best: ${bestScore}% · ${attempts} attempt${attempts > 1 ? 's' : ''}`
                      : `${quiz.questions.length} questions`}
                  </Text>
                </View>
                {completed && (
                  <Text style={styles.quizArrow}>→</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </ScrollView>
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
  title: {
    fontSize: fontSize.display,
    fontWeight: '800',
    color: colors.primary,
    marginTop: spacing.md,
  },
  subtitle: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  topicSection: {
    marginBottom: spacing.lg,
  },
  topicTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  quizCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  quizCardLocked: {
    opacity: 0.5,
  },
  quizLeft: {
    marginRight: spacing.md,
  },
  quizIcon: {
    fontSize: 24,
  },
  quizInfo: {
    flex: 1,
  },
  quizTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  quizTitleLocked: {
    color: colors.textDim,
  },
  quizMeta: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  quizArrow: {
    fontSize: fontSize.lg,
    color: colors.primary,
    fontWeight: '700',
  },
});
