import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DialogueLine, VocabItem } from '../types';
import { useSpeech } from '../hooks/useSpeech';
import { useVoiceSettings } from '../context/VoiceContext';
import { SpeakButton } from './SpeakButton';
import { TappableWords } from './TappableWords';
import { TappableRomajiWords } from './TappableRomajiWords';
import { IllustrationImage } from './IllustrationImage';
import { AskAIModal } from './AskAIModal';
import { colors, spacing, radius, fontSize } from '../theme';

interface Props {
  line: DialogueLine;
  isUser: boolean;
  vocabulary: VocabItem[];
}

export function DialogueBubble({ line, isUser, vocabulary }: Props) {
  const { speak, speaking } = useSpeech();
  const { settings } = useVoiceSettings();
  const [showAI, setShowAI] = useState(false);

  return (
    <>
      <View style={[styles.row, isUser ? styles.rowRight : styles.rowLeft]}>
        <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleOther]}>
          {/* Speaker + Buttons */}
          <View style={styles.topRow}>
            <Text style={styles.speaker}>
              {line.speaker} ({line.speakerJp})
            </Text>
            <View style={styles.buttonRow}>
              <SpeakButton
                size="sm"
                speaking={speaking}
                onPress={() => speak(line.japanese)}
              />
              <TouchableOpacity
                style={styles.aiButton}
                onPress={() => setShowAI(true)}
                activeOpacity={0.6}
              >
                <Text style={styles.aiIcon}>🤖</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* === FORMAL Section === */}
          <View style={styles.formalLabel}>
            <Text style={styles.labelText}>Formal</Text>
          </View>

          {/* Formal Japanese (tappable words) + Nano Banana illustration */}
          <View style={styles.sentenceRow}>
            <IllustrationImage
              sentence={line.japanese}
              english={line.english}
              fallbackUrl={line.illustrationUrl}
              geminiApiKey={settings.geminiApiKey}
            />
            <View style={styles.sentenceText}>
              <TappableWords text={line.japanese} vocabulary={vocabulary} style={styles.japanese} />
            </View>
          </View>

          {/* Formal Romaji (word-by-word hover for translation) */}
          <TappableRomajiWords
            romaji={line.romaji}
            vocabulary={vocabulary}
            style={styles.romaji}
          />

          {/* === CASUAL Section (if available) === */}
          {line.casualJapanese && (
            <>
              <View style={styles.casualDivider} />
              <View style={styles.casualHeader}>
                <View style={styles.casualLabel}>
                  <Text style={styles.casualLabelText}>Casual</Text>
                </View>
                <SpeakButton
                  size="sm"
                  speaking={speaking}
                  onPress={() => speak(line.casualJapanese!)}
                />
              </View>

              {/* Casual Japanese (tappable words) */}
              <TappableWords text={line.casualJapanese} vocabulary={vocabulary} style={styles.casualJapanese} />

              {/* Casual Romaji (word-by-word hover) */}
              {line.casualRomaji && (
                <TappableRomajiWords
                  romaji={line.casualRomaji}
                  vocabulary={vocabulary}
                  style={styles.casualRomaji}
                />
              )}
            </>
          )}

          {/* English Translation */}
          <Text style={styles.english}>{line.english}</Text>
        </View>
      </View>

      {/* Modals */}
      <AskAIModal
        visible={showAI}
        onClose={() => setShowAI(false)}
        line={line}
        claudeApiKey={settings.claudeApiKey}
        geminiApiKey={settings.geminiApiKey}
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    marginBottom: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  rowLeft: {
    alignItems: 'flex-start',
  },
  rowRight: {
    alignItems: 'flex-end',
  },
  bubble: {
    maxWidth: '92%',
    padding: spacing.md,
    borderRadius: radius.lg,
  },
  bubbleUser: {
    backgroundColor: colors.primaryBg,
    borderBottomRightRadius: 4,
  },
  bubbleOther: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomLeftRadius: 4,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  speaker: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: colors.textMuted,
    flex: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    alignItems: 'center',
  },
  aiButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.goldBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiIcon: {
    fontSize: 16,
  },

  // Formal label
  formalLabel: {
    marginBottom: 2,
  },
  labelText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textDim,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  // Sentence row with illustration
  sentenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  sentenceText: {
    flex: 1,
  },

  // Formal Japanese
  japanese: {
    fontSize: fontSize.jpLarge,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 32,
  },
  // Formal Romaji — LARGER size
  romaji: {
    fontSize: fontSize.lg,
    fontStyle: 'italic',
    color: colors.textMuted,
    marginTop: 4,
    lineHeight: 24,
  },

  // Casual divider
  casualDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },

  // Casual header with label + speak button
  casualHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  casualLabel: {},
  casualLabelText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.accentLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  // Casual Japanese (coral/vermillion color)
  casualJapanese: {
    fontSize: fontSize.jpLarge - 2,
    fontWeight: '500',
    color: colors.accent,
    lineHeight: 30,
  },
  // Casual Romaji — LARGER size
  casualRomaji: {
    fontSize: fontSize.lg,
    fontStyle: 'italic',
    color: colors.accentLight,
    marginTop: 4,
    lineHeight: 24,
  },

  // English
  english: {
    fontSize: fontSize.md,
    color: colors.textDim,
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
