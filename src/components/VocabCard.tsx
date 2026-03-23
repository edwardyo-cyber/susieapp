import { View, Text, StyleSheet } from 'react-native';
import { VocabItem } from '../types';
import { useSpeech } from '../hooks/useSpeech';
import { SpeakButton } from './SpeakButton';
import { colors, spacing, radius, fontSize } from '../theme';

interface Props {
  item: VocabItem;
}

export function VocabCard({ item }: Props) {
  const { speak, speaking } = useSpeech();

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.textCol}>
          <Text style={styles.japanese}>{item.japanese}</Text>
          <Text style={styles.romaji}>{item.romaji}</Text>
        </View>
        <SpeakButton
          speaking={speaking}
          onPress={() => speak(item.japanese)}
        />
      </View>
      <Text style={styles.english}>{item.english}</Text>
      {item.partOfSpeech && (
        <View style={styles.posBadge}>
          <Text style={styles.posText}>{item.partOfSpeech}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textCol: {
    flex: 1,
    marginRight: spacing.sm,
  },
  japanese: {
    fontSize: fontSize.jpLarge,
    fontWeight: '700',
    color: colors.text,
  },
  romaji: {
    fontSize: fontSize.sm,
    fontStyle: 'italic',
    color: colors.textMuted,
    marginTop: 2,
  },
  english: {
    fontSize: fontSize.md,
    color: colors.text,
    marginTop: spacing.sm,
  },
  posBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryBg,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    marginTop: spacing.sm,
  },
  posText: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: '600',
  },
});
