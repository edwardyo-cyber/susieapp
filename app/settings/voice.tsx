import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import * as Speech from 'expo-speech';
import { useVoiceSettings, VoiceInfo } from '../../src/context/VoiceContext';
import { colors, spacing, radius, fontSize } from '../../src/theme';

const SAMPLE_TEXT = 'こんにちは。今日はいい天気ですね。';
const SPEED_OPTIONS = [
  { label: 'Very Slow', value: 0.5, description: 'For absolute beginners' },
  { label: 'Slow', value: 0.7, description: 'Beginner friendly' },
  { label: 'Normal', value: 0.85, description: 'Recommended for learning' },
  { label: 'Natural', value: 1.0, description: 'Native speaking pace' },
  { label: 'Fast', value: 1.3, description: 'Challenge mode' },
];

const PITCH_OPTIONS = [
  { label: 'Low', value: 0.7 },
  { label: 'Normal', value: 1.0 },
  { label: 'High', value: 1.3 },
];

export default function VoiceSettingsScreen() {
  const { settings, japaneseVoices, updateSettings, resetSettings } = useVoiceSettings();
  const [claudeKey, setClaudeKey] = useState(settings.claudeApiKey || '');
  const [geminiKey, setGeminiKey] = useState(settings.geminiApiKey || '');
  const [keysSaved, setKeysSaved] = useState(false);

  const handleSaveKeys = () => {
    updateSettings({
      claudeApiKey: claudeKey.trim() || undefined,
      geminiApiKey: geminiKey.trim() || undefined,
    });
    setKeysSaved(true);
    setTimeout(() => setKeysSaved(false), 2000);
  };

  const preview = (overrides?: { voice?: string; rate?: number; pitch?: number }) => {
    Speech.stop();
    Speech.speak(SAMPLE_TEXT, {
      language: 'ja-JP',
      voice: overrides?.voice ?? settings.voiceIdentifier ?? undefined,
      rate: overrides?.rate ?? settings.rate,
      pitch: overrides?.pitch ?? settings.pitch,
      volume: settings.volume,
    });
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle: 'Voice Settings',
          headerBackTitle: 'Back',
          headerTintColor: colors.primary,
          headerStyle: { backgroundColor: colors.bg },
          headerShadowVisible: false,
        }}
      />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>

        {/* Preview Button */}
        <TouchableOpacity style={styles.previewButton} onPress={() => preview()} activeOpacity={0.8}>
          <Text style={styles.previewIcon}>🔊</Text>
          <View>
            <Text style={styles.previewText}>Preview Current Voice</Text>
            <Text style={styles.previewSample}>{SAMPLE_TEXT}</Text>
          </View>
        </TouchableOpacity>

        {/* Voice Selection */}
        <Text style={styles.sectionTitle}>Voice</Text>
        <Text style={styles.sectionSubtitle}>
          {japaneseVoices.length > 0
            ? `${japaneseVoices.length} Japanese voice${japaneseVoices.length > 1 ? 's' : ''} available on this device`
            : 'Using default system voice'}
        </Text>

        {/* Default voice option */}
        <VoiceOption
          name="System Default"
          detail="Default Japanese voice"
          selected={!settings.voiceIdentifier}
          onPress={() => {
            updateSettings({ voiceIdentifier: undefined, voiceName: undefined });
            preview({ voice: undefined });
          }}
        />

        {japaneseVoices.map((voice) => (
          <VoiceOption
            key={voice.identifier}
            name={voice.name}
            detail={`${voice.quality}${voice.quality === 'Enhanced' ? ' ✨' : ''}`}
            selected={settings.voiceIdentifier === voice.identifier}
            onPress={() => {
              updateSettings({ voiceIdentifier: voice.identifier, voiceName: voice.name });
              preview({ voice: voice.identifier });
            }}
          />
        ))}

        {/* Speed */}
        <Text style={[styles.sectionTitle, { marginTop: spacing.xl }]}>Speed</Text>
        <Text style={styles.sectionSubtitle}>How fast the voice speaks</Text>
        <View style={styles.optionRow}>
          {SPEED_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[styles.speedChip, settings.rate === opt.value && styles.speedChipActive]}
              onPress={() => {
                updateSettings({ rate: opt.value });
                preview({ rate: opt.value });
              }}
              activeOpacity={0.7}
            >
              <Text style={[styles.speedLabel, settings.rate === opt.value && styles.speedLabelActive]}>
                {opt.label}
              </Text>
              <Text style={[styles.speedDesc, settings.rate === opt.value && styles.speedDescActive]}>
                {opt.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Pitch */}
        <Text style={[styles.sectionTitle, { marginTop: spacing.xl }]}>Pitch</Text>
        <Text style={styles.sectionSubtitle}>Voice tone</Text>
        <View style={styles.pitchRow}>
          {PITCH_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[styles.pitchChip, settings.pitch === opt.value && styles.pitchChipActive]}
              onPress={() => {
                updateSettings({ pitch: opt.value });
                preview({ pitch: opt.value });
              }}
              activeOpacity={0.7}
            >
              <Text style={[styles.pitchLabel, settings.pitch === opt.value && styles.pitchLabelActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* API Keys */}
        <Text style={[styles.sectionTitle, { marginTop: spacing.xl }]}>AI Settings</Text>
        <Text style={styles.sectionSubtitle}>Connect AI services for smart features</Text>

        <View style={styles.apiKeySection}>
          <Text style={styles.apiKeyLabel}>🤖 Claude API Key (AI Tutor)</Text>
          <TextInput
            style={styles.apiKeyInput}
            value={claudeKey}
            onChangeText={setClaudeKey}
            placeholder="sk-ant-..."
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <View style={styles.apiKeySection}>
          <Text style={styles.apiKeyLabel}>🎨 Gemini API Key (Nano Banana Illustrations)</Text>
          <TextInput
            style={styles.apiKeyInput}
            value={geminiKey}
            onChangeText={setGeminiKey}
            placeholder="AIza..."
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Text style={styles.apiKeyHint}>
            Generates cute anime characters for each sentence using Gemini 2.5 Flash
          </Text>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSaveKeys} activeOpacity={0.8}>
          <Text style={styles.saveButtonText}>{keysSaved ? '✓ Saved!' : 'Save API Keys'}</Text>
        </TouchableOpacity>

        {/* Reset */}
        <TouchableOpacity style={styles.resetButton} onPress={resetSettings} activeOpacity={0.7}>
          <Text style={styles.resetText}>Reset to Defaults</Text>
        </TouchableOpacity>

        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </>
  );
}

function VoiceOption({
  name,
  detail,
  selected,
  onPress,
}: {
  name: string;
  detail: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.voiceCard, selected && styles.voiceCardSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.voiceInfo}>
        <Text style={[styles.voiceName, selected && styles.voiceNameSelected]}>{name}</Text>
        <Text style={styles.voiceDetail}>{detail}</Text>
      </View>
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <View style={styles.radioDot} />}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: spacing.md,
  },

  // Preview
  previewButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  previewIcon: {
    fontSize: 32,
  },
  previewText: {
    color: '#FFFFFF',
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  previewSample: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: fontSize.md,
    marginTop: 2,
  },

  // Section
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  sectionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },

  // Voice cards
  voiceCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  voiceCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryBg,
  },
  voiceInfo: {
    flex: 1,
  },
  voiceName: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  voiceNameSelected: {
    color: colors.primary,
  },
  voiceDetail: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.md,
  },
  radioSelected: {
    borderColor: colors.primary,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },

  // Speed
  optionRow: {
    gap: spacing.sm,
  },
  speedChip: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  speedChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryBg,
  },
  speedLabel: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  speedLabelActive: {
    color: colors.primary,
  },
  speedDesc: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  speedDescActive: {
    color: colors.primaryLight,
  },

  // Pitch
  pitchRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  pitchChip: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
  },
  pitchChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryBg,
  },
  pitchLabel: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  pitchLabelActive: {
    color: colors.primary,
  },

  // Reset
  // API Keys
  apiKeySection: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  apiKeyLabel: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  apiKeyInput: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    padding: spacing.md,
    fontSize: fontSize.md,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  apiKeyHint: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    fontStyle: 'italic',
    marginTop: spacing.xs,
  },

  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: fontSize.lg,
    fontWeight: '700',
  },

  resetButton: {
    marginTop: spacing.xl,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  resetText: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    fontWeight: '600',
  },
});
