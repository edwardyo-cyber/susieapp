import { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTopics, useTopicLessons } from '../../src/hooks/useLessonData';
import { useProgress } from '../../src/context/ProgressContext';
import { TopicCard } from '../../src/components/TopicCard';
import { LessonCard } from '../../src/components/LessonCard';
import { colors, spacing, fontSize } from '../../src/theme';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const topics = useTopics();
  const { isLessonCompleted, getBestScore } = useProgress();
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.appTitle}>Susie's Japanese Buddy</Text>
        <Text style={styles.subtitle}>Learn Daily Japanese Conversations 🇯🇵</Text>
      </View>

      {topics.map((topic) => {
        const completedCount = topic.lessonIds.filter((id) => isLessonCompleted(id)).length;
        return (
          <TopicCard
            key={topic.id}
            topic={topic}
            completedCount={completedCount}
            totalCount={topic.lessonIds.length}
            expanded={expandedTopic === topic.id}
            onPress={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
          >
            <TopicLessons topicId={topic.id} />
          </TopicCard>
        );
      })}
    </ScrollView>
  );
}

function TopicLessons({ topicId }: { topicId: string }) {
  const lessons = useTopicLessons(topicId);
  const router = useRouter();
  const { isLessonCompleted, getBestScore } = useProgress();

  return (
    <>
      {lessons.map((lesson) => (
        <LessonCard
          key={lesson.id}
          lesson={lesson}
          completed={isLessonCompleted(lesson.id)}
          bestScore={getBestScore(lesson.id)}
          onPress={() => router.push(`/lesson/${lesson.id}`)}
        />
      ))}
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
  header: {
    marginBottom: spacing.lg,
    paddingTop: spacing.md,
  },
  appTitle: {
    fontSize: fontSize.display,
    fontWeight: '800',
    color: colors.primary,
  },
  subtitle: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
});
