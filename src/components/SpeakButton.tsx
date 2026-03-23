import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme';

interface Props {
  onPress: () => void;
  speaking?: boolean;
  size?: 'sm' | 'md';
}

export function SpeakButton({ onPress, speaking = false, size = 'md' }: Props) {
  const iconSize = size === 'sm' ? 16 : 20;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        size === 'sm' && styles.buttonSm,
        speaking && styles.buttonActive,
      ]}
      onPress={onPress}
      activeOpacity={0.6}
    >
      <Text style={{ fontSize: iconSize }}>{speaking ? '🔊' : '🔈'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSm: {
    width: 32,
    height: 32,
  },
  buttonActive: {
    backgroundColor: colors.primary,
  },
});
