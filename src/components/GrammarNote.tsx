import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { GrammarNote as GrammarNoteType } from '../types';
import { colors, spacing, radius, fontSize } from '../theme';

interface Props {
  note: GrammarNoteType;
}

export function GrammarNote({ note }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <TouchableOpacity style={styles.card} onPress={() => setExpanded(!expanded)} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
      </View>
      {expanded && (
        <View style={styles.body}>
          <Text style={styles.content}>{note.content}</Text>
          {note.example && (
            <View style={styles.example}>
              <Text style={styles.exJapanese}>{note.example.japanese}</Text>
              <Text style={styles.exRomaji}>{note.example.romaji}</Text>
              <Text style={styles.exEnglish}>{note.example.english}</Text>
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.goldBg,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(184,134,11,0.2)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: '700',
    color: colors.gold,
    flex: 1,
  },
  chevron: {
    fontSize: 10,
    color: colors.gold,
    marginLeft: spacing.sm,
  },
  body: {
    marginTop: spacing.md,
  },
  content: {
    fontSize: fontSize.md,
    color: colors.text,
    lineHeight: 22,
  },
  example: {
    marginTop: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.md,
  },
  exJapanese: {
    fontSize: fontSize.jpLarge,
    fontWeight: '600',
    color: colors.text,
  },
  exRomaji: {
    fontSize: fontSize.sm,
    fontStyle: 'italic',
    color: colors.textMuted,
    marginTop: 2,
  },
  exEnglish: {
    fontSize: fontSize.sm,
    color: colors.textDim,
    marginTop: 4,
  },
});
