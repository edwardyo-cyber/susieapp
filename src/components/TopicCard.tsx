import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Topic } from '../types';
import { colors, spacing, radius, fontSize } from '../theme';
import { ProgressBar } from './ProgressBar';

interface Props {
  topic: Topic;
  completedCount: number;
  totalCount: number;
  expanded: boolean;
  onPress: () => void;
  children?: React.ReactNode;
}

export function TopicCard({ topic, completedCount, totalCount, expanded, onPress, children }: Props) {
  const progress = totalCount > 0 ? completedCount / totalCount : 0;

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
        <View style={styles.header}>
          <Text style={styles.icon}>{topic.icon}</Text>
          <View style={styles.info}>
            <Text style={styles.title}>{topic.title}</Text>
            <Text style={styles.titleJp}>{topic.titleJp}</Text>
            <Text style={styles.description}>{topic.description}</Text>
          </View>
          <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
        </View>
        <View style={styles.progressRow}>
          <ProgressBar progress={progress} />
          <Text style={styles.progressText}>
            {completedCount}/{totalCount} lessons
          </Text>
        </View>
      </TouchableOpacity>
      {expanded && <View style={styles.lessons}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  icon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
  },
  titleJp: {
    fontSize: fontSize.md,
    color: colors.primary,
    marginTop: 2,
  },
  description: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 4,
  },
  chevron: {
    fontSize: 12,
    color: colors.textDim,
    marginLeft: spacing.sm,
    marginTop: 4,
  },
  progressRow: {
    marginTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  progressText: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    minWidth: 70,
    textAlign: 'right',
  },
  lessons: {
    marginTop: spacing.sm,
    paddingLeft: spacing.sm,
  },
});
