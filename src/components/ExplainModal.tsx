import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { colors, spacing, radius, fontSize } from '../theme';
import { DialogueLine } from '../types';

interface Props {
  visible: boolean;
  onClose: () => void;
  line: DialogueLine;
  apiKey?: string;
}

export function ExplainModal({ visible, onClose, line, apiKey }: Props) {
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (visible && apiKey) {
      fetchExplanation();
    } else if (visible && !apiKey) {
      setExplanation(getOfflineExplanation(line));
    }
  }, [visible, line.japanese]);

  const fetchExplanation = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey!,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 400,
          messages: [{
            role: 'user',
            content: `Break down this Japanese sentence word by word for a beginner:

Japanese: ${line.japanese}
Romaji: ${line.romaji}
English: ${line.english}
${line.casualJapanese ? `Casual form: ${line.casualJapanese} (${line.casualRomaji})` : ''}

For each word/particle, explain:
1. The word in Japanese
2. Its romaji pronunciation
3. Its meaning
4. Its grammatical role

Then give one cultural tip about using this phrase. Keep it concise and friendly. Use bullet points.`,
          }],
        }),
      });

      const data = await response.json();
      setExplanation(data.content?.[0]?.text || 'Could not load explanation.');
    } catch {
      setExplanation(getOfflineExplanation(line));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>📖 Sentence Breakdown</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sentenceBox}>
            <Text style={styles.japanese}>{line.japanese}</Text>
            <Text style={styles.romaji}>{line.romaji}</Text>
            <Text style={styles.english}>{line.english}</Text>
          </View>

          <ScrollView style={styles.explanationArea} contentContainerStyle={styles.explanationContent}>
            {isLoading ? (
              <View style={styles.loadingBox}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={styles.loadingText}>Analyzing sentence...</Text>
              </View>
            ) : (
              <Text style={styles.explanationText}>{explanation}</Text>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function getOfflineExplanation(line: DialogueLine): string {
  const parts = line.romaji.split(/[\s.]+/).filter(Boolean);
  let result = `📝 Word-by-word breakdown:\n\n`;

  result += `🇯🇵 "${line.japanese}"\n`;
  result += `🔤 ${line.romaji}\n`;
  result += `🇬🇧 ${line.english}\n\n`;

  if (line.casualJapanese) {
    result += `💬 Casual form: ${line.casualJapanese}\n`;
    result += `🔤 ${line.casualRomaji}\n\n`;
    result += `The casual version drops polite endings like です (desu) and uses shorter forms. Use casual speech with close friends and family.\n`;
  }

  result += `\n💡 Tip: Practice saying this phrase out loud! Tap the 🔈 button to hear the correct pronunciation.`;

  return result;
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    maxHeight: '75%',
    minHeight: '40%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 16,
    color: colors.textMuted,
    fontWeight: '700',
  },
  sentenceBox: {
    padding: spacing.md,
    backgroundColor: colors.primaryBg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  japanese: {
    fontSize: fontSize.jpLarge,
    fontWeight: '600',
    color: colors.primary,
  },
  romaji: {
    fontSize: fontSize.md,
    fontStyle: 'italic',
    color: colors.textMuted,
    marginTop: 4,
  },
  english: {
    fontSize: fontSize.md,
    color: colors.textDim,
    marginTop: 4,
  },
  explanationArea: {
    flex: 1,
  },
  explanationContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  loadingBox: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  loadingText: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    marginTop: spacing.md,
  },
  explanationText: {
    fontSize: fontSize.md,
    color: colors.text,
    lineHeight: 24,
  },
});
