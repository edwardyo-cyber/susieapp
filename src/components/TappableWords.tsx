import { useMemo } from 'react';
import { View, StyleSheet, TextStyle } from 'react-native';
import { VocabItem } from '../types';
import { commonDictionary } from '../data/commonDictionary';
import { TappableWord } from './TappableWord';

interface Props {
  text: string;
  vocabulary: VocabItem[];
  style?: TextStyle;
}

interface Segment {
  word: string;
  translation?: string;
}

/**
 * Segments a Japanese sentence into words using greedy longest-match
 * against the lesson vocabulary + common dictionary.
 */
function segmentSentence(text: string, vocabLookup: Record<string, string>): Segment[] {
  // Vocab takes priority over common dictionary
  const combined = { ...commonDictionary, ...vocabLookup };

  // Sort keys by length descending for greedy match
  const sortedKeys = Object.keys(combined).sort((a, b) => b.length - a.length);

  const segments: Segment[] = [];
  let i = 0;

  while (i < text.length) {
    const remaining = text.substring(i);

    // Skip punctuation and spaces
    const punctuation = remaining.match(/^[。、！？「」（）・\s.!?,\-'"()]+/);
    if (punctuation) {
      // Append punctuation to previous segment or create new one
      if (segments.length > 0 && !segments[segments.length - 1].translation) {
        segments[segments.length - 1].word += punctuation[0];
      } else {
        segments.push({ word: punctuation[0] });
      }
      i += punctuation[0].length;
      continue;
    }

    // Try longest match first
    let matched = false;
    for (const key of sortedKeys) {
      if (remaining.startsWith(key)) {
        segments.push({ word: key, translation: combined[key] });
        i += key.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      // Single character, no translation
      const char = text[i];
      if (segments.length > 0 && !segments[segments.length - 1].translation) {
        segments[segments.length - 1].word += char;
      } else {
        segments.push({ word: char });
      }
      i++;
    }
  }

  return segments;
}

export function TappableWords({ text, vocabulary, style }: Props) {
  const segments = useMemo(() => {
    // Build vocab lookup from lesson vocabulary
    const vocabLookup: Record<string, string> = {};
    for (const item of vocabulary) {
      vocabLookup[item.japanese] = item.english;
    }
    return segmentSentence(text, vocabLookup);
  }, [text, vocabulary]);

  return (
    <View style={styles.container}>
      {segments.map((seg, idx) => (
        <TappableWord
          key={`${idx}-${seg.word}`}
          word={seg.word}
          translation={seg.translation}
          style={style}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
  },
});
