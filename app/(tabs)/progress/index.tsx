import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useProgress } from '../../../src/context/ProgressContext';
import { useVoiceSettings } from '../../../src/context/VoiceContext';
import { topics, lessons } from '../../../src/data/lessons';
import { ProgressRing } from '../../../src/components/ProgressRing';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { colors, spacing, radius, fontSize } from '../../../src/theme';

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { progress, isLessonCompleted, getBestScore } = useProgress();
  const { settings } = useVoiceSettings();

  const totalLessons = lessons.length;
  const completedLessons = progress.totalLessonsCompleted;
  const overallProgress = totalLessons > 0 ? completedLessons / totalLessons : 0;

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Progress</Text>
          <Text style={styles.subtitle}>Track your learning journey</Text>
        </View>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => router.push('/settings/voice')}
          activeOpacity={0.7}
        >
          <Text style={styles.settingsIcon}>⚙️</Text>
          <Text style={styles.settingsLabel}>Voice</Text>
        </TouchableOpacity>
      </View>

      {/* Voice Info */}
      <TouchableOpacity
        style={styles.voiceInfoCard}
        onPress={() => router.push('/settings/voice')}
        activeOpacity={0.7}
      >
        <Text style={styles.voiceInfoIcon}>🔊</Text>
        <View style={styles.voiceInfoText}>
          <Text style={styles.voiceInfoTitle}>Voice Settings</Text>
          <Text style={styles.voiceInfoDetail}>
            {settings.voiceName ?? 'System Default'} · Speed: {settings.rate === 0.5 ? 'Very Slow' : settings.rate === 0.7 ? 'Slow' : settings.rate === 0.85 ? 'Normal' : settings.rate === 1.0 ? 'Natural' : 'Fast'}
          </Text>
        </View>
        <Text style={styles.voiceInfoArrow}>→</Text>
      </TouchableOpacity>

      {/* Overall Progress */}
      <View style={styles.overallCard}>
        <ProgressRing progress={overallProgress} size={140} />
        <View style={styles.overallStats}>
          <StatItem label="Lessons" value={`${completedLessons}/${totalLessons}`} />
          <StatItem label="Quizzes Passed" value={`${progress.totalQuizzesPassed}`} />
        </View>
      </View>

      {/* Per-Topic Breakdown */}
      <Text style={styles.sectionTitle}>By Topic</Text>
      {topics.map((topic) => {
        const topicLessonIds = topic.lessonIds;
        const topicCompleted = topicLessonIds.filter((id) => isLessonCompleted(id)).length;
        const topicTotal = topicLessonIds.length;
        const topicProgress = topicTotal > 0 ? topicCompleted / topicTotal : 0;

        const scores = topicLessonIds
          .map((id) => getBestScore(id))
          .filter((s): s is number => s !== undefined);
        const avgScore = scores.length > 0
          ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
          : null;

        return (
          <View key={topic.id} style={styles.topicCard}>
            <View style={styles.topicHeader}>
              <Text style={styles.topicIcon}>{topic.icon}</Text>
              <View style={styles.topicInfo}>
                <Text style={styles.topicTitle}>{topic.title}</Text>
                <Text style={styles.topicMeta}>
                  {topicCompleted}/{topicTotal} lessons
                  {avgScore !== null ? ` · Avg score: ${avgScore}%` : ''}
                </Text>
              </View>
            </View>
            <ProgressBar progress={topicProgress} height={8} />
          </View>
        );
      })}

      {completedLessons === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🌱</Text>
          <Text style={styles.emptyText}>Start your first lesson to see your progress here!</Text>
        </View>
      )}
    </ScrollView>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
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
  },
  settingsButton: {
    alignItems: 'center',
    paddingTop: spacing.lg,
  },
  settingsIcon: {
    fontSize: 24,
  },
  settingsLabel: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  voiceInfoCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  voiceInfoIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  voiceInfoText: {
    flex: 1,
  },
  voiceInfoTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  voiceInfoDetail: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  voiceInfoArrow: {
    fontSize: fontSize.lg,
    color: colors.primary,
    fontWeight: '700',
  },
  overallCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  overallStats: {
    flexDirection: 'row',
    gap: spacing.xl,
    marginTop: spacing.lg,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: fontSize.xxl,
    fontWeight: '800',
    color: colors.text,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  topicCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  topicIcon: {
    fontSize: 28,
    marginRight: spacing.md,
  },
  topicInfo: {
    flex: 1,
  },
  topicTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  topicMeta: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    padding: spacing.xl,
    marginTop: spacing.lg,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
});
