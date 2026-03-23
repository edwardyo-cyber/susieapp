import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius, fontSize } from '../theme';

interface Props {
  label: string;
  state: 'neutral' | 'correct' | 'incorrect' | 'dimmed';
  onPress: () => void;
  disabled?: boolean;
}

export function QuizOption({ label, state, onPress, disabled }: Props) {
  const bgColor =
    state === 'correct' ? colors.correctBg :
    state === 'incorrect' ? colors.incorrectBg :
    state === 'dimmed' ? colors.surfaceAlt :
    colors.surface;

  const borderColor =
    state === 'correct' ? colors.correct :
    state === 'incorrect' ? colors.incorrect :
    colors.border;

  const textColor =
    state === 'correct' ? colors.correct :
    state === 'incorrect' ? colors.incorrect :
    state === 'dimmed' ? colors.textDim :
    colors.text;

  return (
    <TouchableOpacity
      style={[styles.option, { backgroundColor: bgColor, borderColor }]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      {state === 'correct' && <Text style={styles.icon}>✓</Text>}
      {state === 'incorrect' && <Text style={styles.iconWrong}>✗</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: fontSize.md,
    fontWeight: '500',
    flex: 1,
  },
  icon: {
    fontSize: 18,
    color: colors.correct,
    fontWeight: '700',
  },
  iconWrong: {
    fontSize: 18,
    color: colors.incorrect,
    fontWeight: '700',
  },
});
