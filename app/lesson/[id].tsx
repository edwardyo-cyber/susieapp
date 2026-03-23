import { useEffect } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useLessonData } from '../../src/hooks/useLessonData';
import { useProgress } from '../../src/context/ProgressContext';
import { DialogueBubble } from '../../src/components/DialogueBubble';
import { VocabCard } from '../../src/components/VocabCard';
import { GrammarNote } from '../../src/components/GrammarNote';
import { SectionHeader } from '../../src/components/SectionHeader';
import { colors, spacing, radius, fontSize } from '../../src/theme';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { lesson, quiz } = useLessonData(id);
  const { markLessonComplete, isLessonCompleted } = useProgress();

  useEffect(() => {
    if (lesson && !isLessonCompleted(lesson.id)) {
      markLessonComplete(lesson.id);
    }
  }, [lesson?.id]);

  if (!lesson) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Lesson not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerTitle: lesson.title }} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleBlock}>
          <Text style={styles.titleJp}>{lesson.titleJp}</Text>
          <Text style={styles.title}>{lesson.title}</Text>
          <Text style={styles.description}>{lesson.description}</Text>
        </View>

        <SectionHeader title="Dialogue" subtitle="Read the conversation" />
        {lesson.dialogue.map((line, idx) => (
          <DialogueBubble
            key={idx}
            line={line}
            isUser={line.speaker === 'You'}
            vocabulary={lesson.vocabulary}
          />
        ))}

        <SectionHeader title="Key Vocabulary" subtitle={`${lesson.vocabulary.length} words`} />
        {lesson.vocabulary.map((item, idx) => (
          <VocabCard key={idx} item={item} />
        ))}

        <SectionHeader title="Grammar & Culture Notes" />
        {lesson.grammarNotes.map((note, idx) => (
          <GrammarNote key={idx} note={note} />
        ))}

        {quiz && (
          <TouchableOpacity
            style={styles.practiceButton}
            onPress={() => router.push(`/quiz/${lesson.id}`)}
            activeOpacity={0.8}
          >
            <Text style={styles.practiceText}>Start Practice</Text>
            <Text style={styles.practiceSubtext}>{quiz.questions.length} questions</Text>
          </TouchableOpacity>
        )}

        <View style={styles.bottomSpacer} />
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
  titleBlock: {
    marginBottom: spacing.sm,
  },
  titleJp: {
    fontSize: fontSize.jpXLarge,
    fontWeight: '700',
    color: colors.primary,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.xs,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  practiceButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  practiceText: {
    color: '#FFFFFF',
    fontSize: fontSize.xl,
    fontWeight: '700',
  },
  practiceSubtext: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: fontSize.sm,
    marginTop: 4,
  },
  bottomSpacer: {
    height: spacing.xxl,
  },
});
