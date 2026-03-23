import { useRef, useCallback } from 'react';
import { View, Text, Pressable, StyleSheet, TextStyle, Platform } from 'react-native';
import { useTooltip } from '../context/TooltipContext';

interface Props {
  word: string;
  translation?: string;
  style?: TextStyle;
}

export function TappableWord({ word, translation, style }: Props) {
  const wordRef = useRef<View>(null);
  const { showTooltip, hideTooltip } = useTooltip();

  const measureAndShow = useCallback(() => {
    if (!translation || !wordRef.current) return;

    if (Platform.OS === 'web') {
      // On web, use getBoundingClientRect for viewport-relative position
      const node = wordRef.current as unknown as HTMLElement;
      if (node?.getBoundingClientRect) {
        const rect = node.getBoundingClientRect();
        showTooltip({
          text: translation,
          x: rect.left + rect.width / 2,
          y: rect.bottom,
        });
      }
    } else {
      // On native, measure relative to window
      (wordRef.current as any).measureInWindow?.((x: number, y: number, width: number, height: number) => {
        showTooltip({
          text: translation,
          x: x + width / 2,
          y: y + height,
        });
      });
    }
  }, [translation, showTooltip]);

  if (!translation) {
    return <Text style={style}>{word}</Text>;
  }

  const webHoverProps = Platform.OS === 'web'
    ? {
        // @ts-ignore
        onMouseEnter: measureAndShow,
        onMouseLeave: hideTooltip,
      }
    : {};

  return (
    <Pressable
      onPress={measureAndShow}
      {...webHoverProps}
    >
      <View ref={wordRef} style={styles.wordContainer} collapsable={false}>
        <Text style={[style, styles.tappableWord]}>{word}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wordContainer: {
    position: 'relative',
  },
  tappableWord: {
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: 'rgba(0,0,0,0.2)',
  },
});
