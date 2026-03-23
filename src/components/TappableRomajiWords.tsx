import { useMemo } from 'react';
import { View, StyleSheet, TextStyle } from 'react-native';
import { VocabItem } from '../types';
import { commonRomajiDictionary } from '../data/commonRomajiDictionary';
import { TappableWord } from './TappableWord';

interface Props {
  romaji: string;
  vocabulary: VocabItem[];
  style?: TextStyle;
}

interface Segment {
  word: string;
  translation?: string;
}

/**
 * Segments a romaji sentence into words and looks up translations.
 * Uses lesson vocabulary + common romaji dictionary.
 * Romaji is space-separated so we split on spaces and try multi-word matches first.
 */
function segmentRomaji(text: string, vocabLookup: Record<string, string>): Segment[] {
  // Combine dictionaries (vocab takes priority)
  const combined = { ...commonRomajiDictionary, ...vocabLookup };

  // Sort keys by word count (descending) then length (descending) for greedy multi-word match
  const sortedKeys = Object.keys(combined).sort((a, b) => {
    const aWords = a.split(/\s+/).length;
    const bWords = b.split(/\s+/).length;
    if (bWords !== aWords) return bWords - aWords;
    return b.length - a.length;
  });

  // Split on spaces but preserve punctuation attached to words
  const tokens = text.split(/\s+/).filter(Boolean);
  const segments: Segment[] = [];
  let i = 0;

  while (i < tokens.length) {
    let matched = false;

    // Try matching multiple consecutive tokens (longest multi-word match first)
    for (const key of sortedKeys) {
      const keyWords = key.split(/\s+/);
      if (i + keyWords.length > tokens.length) continue;

      // Build the candidate phrase from consecutive tokens
      const candidateTokens = tokens.slice(i, i + keyWords.length);
      // Strip trailing punctuation from tokens for matching
      const candidateClean = candidateTokens.map(t => t.replace(/[.,!?;:。、！？]+$/g, '')).join(' ');

      if (candidateClean.toLowerCase() === key.toLowerCase()) {
        // Found a match - add as a single segment with original text preserved
        const originalText = candidateTokens.join(' ');
        segments.push({ word: originalText, translation: combined[key] });
        i += keyWords.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      const token = tokens[i];
      // Try single word without punctuation
      const cleanToken = token.replace(/[.,!?;:。、！？]+$/g, '').replace(/^[.,!?;:。、！？]+/g, '');
      const translation = Object.entries(combined).find(
        ([k]) => k.toLowerCase() === cleanToken.toLowerCase()
      );

      if (translation) {
        segments.push({ word: token, translation: translation[1] });
      } else {
        segments.push({ word: token });
      }
      i++;
    }
  }

  return segments;
}

export function TappableRomajiWords({ romaji, vocabulary, style }: Props) {
  const segments = useMemo(() => {
    // Build romaji lookup from lesson vocabulary
    const vocabLookup: Record<string, string> = {};
    for (const item of vocabulary) {
      if (item.romaji) {
        vocabLookup[item.romaji.toLowerCase()] = item.english;
      }
    }
    return segmentRomaji(romaji, vocabLookup);
  }, [romaji, vocabulary]);

  return (
    <View style={styles.container}>
      {segments.map((seg, idx) => (
        <View key={`${idx}-${seg.word}`} style={styles.wordWrapper}>
          <TappableWord
            word={seg.word}
            translation={seg.translation}
            style={style}
          />
          {idx < segments.length - 1 && (
            <TappableWord word=" " style={style} />
          )}
        </View>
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
  wordWrapper: {
    flexDirection: 'row',
  },
});
