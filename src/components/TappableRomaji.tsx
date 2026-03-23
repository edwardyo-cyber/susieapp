import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, TextStyle, Platform, TouchableOpacity } from 'react-native';
import { colors, spacing, radius, fontSize } from '../theme';

interface Props {
  romaji: string;
  english: string;
  style?: TextStyle;
  onExplainPress?: () => void;
}

export function TappableRomaji({ romaji, english, style, onExplainPress }: Props) {
  const [showTooltip, setShowTooltip] = useState(false);

  const webHoverProps = Platform.OS === 'web'
    ? {
        // @ts-ignore
        onMouseEnter: () => setShowTooltip(true),
        onMouseLeave: () => setShowTooltip(false),
      }
    : {};

  return (
    <Pressable
      onPress={() => {
        if (showTooltip && onExplainPress) {
          onExplainPress();
        } else {
          setShowTooltip(!showTooltip);
          if (!showTooltip) {
            setTimeout(() => setShowTooltip(false), 5000);
          }
        }
      }}
      {...webHoverProps}
    >
      <View style={styles.container}>
        <Text style={[style, styles.romajiText]}>{romaji}</Text>
        {showTooltip && (
          <View style={styles.tooltip}>
            <Text style={styles.tooltipEnglish}>{english}</Text>
            {onExplainPress && (
              <TouchableOpacity
                style={styles.explainButton}
                onPress={onExplainPress}
                activeOpacity={0.7}
              >
                <Text style={styles.explainText}>Tap for details →</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  romajiText: {
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: 'rgba(0,0,0,0.15)',
  },
  tooltip: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#1A1A2E',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    marginTop: 4,
    zIndex: 9999,
    elevation: 10,
    minWidth: 160,
    opacity: 1,
  },
  tooltipEnglish: {
    color: '#FFFFFF',
    fontSize: fontSize.sm,
    fontWeight: '500',
    lineHeight: 18,
  },
  explainButton: {
    marginTop: spacing.xs,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  explainText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
});
