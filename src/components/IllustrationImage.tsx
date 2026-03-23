import { useState, useEffect } from 'react';
import { View, Image, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { generateIllustration } from '../services/geminiImage';
import { colors, spacing, radius } from '../theme';

interface Props {
  sentence: string;
  english: string;
  fallbackUrl?: string;
  geminiApiKey?: string;
}

// In-memory cache for current session
const imageCache: Record<string, string> = {};

export function IllustrationImage({ sentence, english, fallbackUrl, geminiApiKey }: Props) {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const cacheKey = `illustration_${sentence.substring(0, 20)}`;

  useEffect(() => {
    loadImage();
  }, [sentence]);

  const loadImage = async () => {
    // 1. Check memory cache
    if (imageCache[cacheKey]) {
      setImageUri(imageCache[cacheKey]);
      return;
    }

    // 2. Check AsyncStorage cache
    try {
      const cached = await AsyncStorage.getItem(cacheKey);
      if (cached) {
        imageCache[cacheKey] = cached;
        setImageUri(cached);
        return;
      }
    } catch {}

    // 3. Use fallback URL if available
    if (fallbackUrl) {
      setImageUri(fallbackUrl);
      return;
    }

    // 4. Generate with Gemini API if key is available
    if (geminiApiKey) {
      setLoading(true);
      const result = await generateIllustration(sentence, english, geminiApiKey);
      setLoading(false);

      if (result) {
        imageCache[cacheKey] = result;
        setImageUri(result);
        // Cache to AsyncStorage for persistence
        try {
          await AsyncStorage.setItem(cacheKey, result);
        } catch {}
      } else {
        setFailed(true);
      }
    } else {
      // No API key and no fallback — show placeholder
      setFailed(true);
    }
  };

  // Always render a fixed-size container to prevent layout jumping
  return (
    <View style={styles.container}>
      {loading && (
        <ActivityIndicator size="small" color={colors.primary} />
      )}
      {imageUri && !loading && (
        <Image
          source={{ uri: imageUri }}
          style={styles.image}
          resizeMode="contain"
        />
      )}
      {failed && !loading && !imageUri && (
        <Text style={styles.emoji}>{getEmojiForSentence(english)}</Text>
      )}
    </View>
  );
}

function getEmojiForSentence(english: string): string {
  const lower = english.toLowerCase();
  if (lower.includes('meet') || lower.includes('hello')) return '👋';
  if (lower.includes('glad') || lower.includes('happy')) return '😊';
  if (lower.includes('please') || lower.includes('thank')) return '🙏';
  if (lower.includes('likewise') || lower.includes('same')) return '🤝';
  if (lower.includes('morning')) return '🌅';
  if (lower.includes('goodbye') || lower.includes('bye')) return '👋';
  if (lower.includes('eat') || lower.includes('food')) return '🍱';
  if (lower.includes('drink')) return '🍵';
  if (lower.includes('station') || lower.includes('train')) return '🚃';
  if (lower.includes('hotel') || lower.includes('room')) return '🏨';
  return '💬';
}

const styles = StyleSheet.create({
  container: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    // Fixed size prevents layout shifts during loading
    minWidth: 56,
    minHeight: 56,
    flexShrink: 0,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
  },
  emoji: {
    fontSize: 32,
  },
});
