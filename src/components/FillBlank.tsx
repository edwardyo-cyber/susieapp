import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSpeech } from '../hooks/useSpeech';
import { SpeakButton } from './SpeakButton';
import { colors, spacing, radius, fontSize } from '../theme';

interface Props {
  sentence: string;
  correctAnswer: string;
  wordBank: string[];
  hint?: string;
  onAnswer: (correct: boolean) => void;
  answered: boolean;
}

export function FillBlank({ sentence, correctAnswer, wordBank, hint, onAnswer, answered }: Props) {
  const { speak, speaking } = useSpeech();
  const [selected, setSelected] = useState<string | null>(null);
  const isCorrect = selected === correctAnswer;

  const handleSelect = (word: string) => {
    if (answered) return;
    setSelected(word);
    onAnswer(word === correctAnswer);
  };

  const filledSentence = selected
    ? sentence.replace(/_{2,}/, selected)
    : sentence;

  return (
    <View style={styles.container}>
      <View style={styles.sentenceBox}>
        <Text style={styles.sentence}>{filledSentence}</Text>
        {answered && selected && (
          <SpeakButton
            speaking={speaking}
            onPress={() => speak(sentence.replace(/_{2,}/, correctAnswer))}
          />
        )}
      </View>
      {hint && !answered && (
        <Text style={styles.hint}>Hint: {hint}</Text>
      )}
      {answered && selected && (
        <Text style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
          {isCorrect ? 'Correct!' : `The answer is: ${correctAnswer}`}
        </Text>
      )}
      <View style={styles.wordBank}>
        {wordBank.map((word) => {
          const isSelected = word === selected;
          const showCorrect = answered && word === correctAnswer;
          const showWrong = answered && isSelected && !isCorrect;

          return (
            <TouchableOpacity
              key={word}
              style={[
                styles.wordChip,
                isSelected && !answered && styles.wordChipSelected,
                showCorrect && styles.wordChipCorrect,
                showWrong && styles.wordChipWrong,
              ]}
              onPress={() => handleSelect(word)}
              disabled={answered}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.wordText,
                  isSelected && !answered && styles.wordTextSelected,
                  showCorrect && styles.wordTextCorrect,
                  showWrong && styles.wordTextWrong,
                ]}
              >
                {word}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.md,
  },
  sentenceBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  sentence: {
    fontSize: fontSize.jpLarge,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 34,
  },
  hint: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    fontStyle: 'italic',
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  feedback: {
    fontSize: fontSize.md,
    fontWeight: '600',
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  feedbackCorrect: {
    color: colors.correct,
  },
  feedbackWrong: {
    color: colors.incorrect,
  },
  wordBank: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  wordChip: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  wordChipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryBg,
  },
  wordChipCorrect: {
    borderColor: colors.correct,
    backgroundColor: colors.correctBg,
  },
  wordChipWrong: {
    borderColor: colors.incorrect,
    backgroundColor: colors.incorrectBg,
  },
  wordText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.text,
  },
  wordTextSelected: {
    color: colors.primary,
  },
  wordTextCorrect: {
    color: colors.correct,
  },
  wordTextWrong: {
    color: colors.incorrect,
  },
});
