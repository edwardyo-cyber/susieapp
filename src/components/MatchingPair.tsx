import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MatchPair } from '../types';
import { useSpeech } from '../hooks/useSpeech';
import { colors, spacing, radius, fontSize } from '../theme';

interface Props {
  pairs: MatchPair[];
  onComplete: (allCorrect: boolean) => void;
  answered: boolean;
}

export function MatchingPair({ pairs, onComplete, answered }: Props) {
  const { speak } = useSpeech();
  const [selectedJp, setSelectedJp] = useState<number | null>(null);
  const [selectedEn, setSelectedEn] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrongFlash, setWrongFlash] = useState(false);

  // Shuffle English side once (use a stable shuffle based on pairs)
  const [shuffledEn] = useState(() => {
    const indices = pairs.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = (i * 7 + 3) % (i + 1); // deterministic shuffle
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  });

  const tryMatch = (jpIdx: number, enOriginalIdx: number) => {
    if (jpIdx === enOriginalIdx) {
      // Correct match
      const newMatched = new Set(matched);
      newMatched.add(jpIdx);
      setMatched(newMatched);
      setSelectedJp(null);
      setSelectedEn(null);

      if (newMatched.size === pairs.length) {
        onComplete(true);
      }
    } else {
      // Wrong match
      setWrongFlash(true);
      setTimeout(() => {
        setWrongFlash(false);
        setSelectedJp(null);
        setSelectedEn(null);
      }, 600);
    }
  };

  const handleJpPress = (idx: number) => {
    if (matched.has(idx) || answered) return;
    speak(pairs[idx].japanese);
    setSelectedJp(idx);
    if (selectedEn !== null) {
      tryMatch(idx, shuffledEn[selectedEn]);
    }
  };

  const handleEnPress = (shuffledIdx: number) => {
    const originalIdx = shuffledEn[shuffledIdx];
    if (matched.has(originalIdx) || answered) return;
    setSelectedEn(shuffledIdx);
    if (selectedJp !== null) {
      tryMatch(selectedJp, originalIdx);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.columns}>
        <View style={styles.column}>
          <Text style={styles.colHeader}>Japanese</Text>
          {pairs.map((pair, idx) => {
            const isMatched = matched.has(idx);
            const isSelected = selectedJp === idx;
            const isWrong = wrongFlash && isSelected;

            return (
              <TouchableOpacity
                key={`jp-${idx}`}
                style={[
                  styles.item,
                  isMatched && styles.itemMatched,
                  isSelected && !isWrong && styles.itemSelected,
                  isWrong && styles.itemWrong,
                ]}
                onPress={() => handleJpPress(idx)}
                disabled={isMatched}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.itemText,
                    styles.jpText,
                    isMatched && styles.itemTextMatched,
                  ]}
                >
                  {pair.japanese}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.column}>
          <Text style={styles.colHeader}>English</Text>
          {shuffledEn.map((originalIdx, shuffledIdx) => {
            const isMatched = matched.has(originalIdx);
            const isSelected = selectedEn === shuffledIdx;
            const isWrong = wrongFlash && isSelected;

            return (
              <TouchableOpacity
                key={`en-${shuffledIdx}`}
                style={[
                  styles.item,
                  isMatched && styles.itemMatched,
                  isSelected && !isWrong && styles.itemSelected,
                  isWrong && styles.itemWrong,
                ]}
                onPress={() => handleEnPress(shuffledIdx)}
                disabled={isMatched}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.itemText,
                    isMatched && styles.itemTextMatched,
                  ]}
                >
                  {pairs[originalIdx].english}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      <Text style={styles.matchCount}>
        {matched.size}/{pairs.length} matched
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.md,
  },
  columns: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  column: {
    flex: 1,
  },
  colHeader: {
    fontSize: fontSize.sm,
    fontWeight: '700',
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  item: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    alignItems: 'center',
    minHeight: 52,
    justifyContent: 'center',
  },
  itemSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryBg,
  },
  itemMatched: {
    borderColor: colors.correct,
    backgroundColor: colors.correctBg,
  },
  itemWrong: {
    borderColor: colors.incorrect,
    backgroundColor: colors.incorrectBg,
  },
  itemText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.text,
    textAlign: 'center',
  },
  jpText: {
    fontSize: fontSize.md,
  },
  itemTextMatched: {
    color: colors.correct,
  },
  matchCount: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
