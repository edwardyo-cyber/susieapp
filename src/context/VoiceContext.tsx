import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';

const VOICE_SETTINGS_KEY = 'nihongo_voice_settings';

export interface VoiceInfo {
  identifier: string;
  name: string;
  language: string;
  quality: string;
}

export interface VoiceSettings {
  voiceIdentifier?: string;
  voiceName?: string;
  rate: number;      // 0.5 - 2.0, default 0.85
  pitch: number;     // 0.5 - 2.0, default 1.0
  volume: number;    // 0.0 - 1.0, default 1.0
  geminiApiKey?: string;  // For Nano Banana image generation
  claudeApiKey?: string;  // For AI tutor
}

const defaultSettings: VoiceSettings = {
  rate: 0.85,
  pitch: 1.0,
  volume: 1.0,
  // geminiApiKey set via Settings page
};

interface VoiceContextValue {
  settings: VoiceSettings;
  japaneseVoices: VoiceInfo[];
  loading: boolean;
  updateSettings: (partial: Partial<VoiceSettings>) => void;
  resetSettings: () => void;
}

const VoiceContext = createContext<VoiceContextValue | undefined>(undefined);

export function VoiceProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<VoiceSettings>(defaultSettings);
  const [japaneseVoices, setJapaneseVoices] = useState<VoiceInfo[]>([]);
  const [loading, setLoading] = useState(true);

  // Load saved settings and available voices on mount
  useEffect(() => {
    Promise.all([loadSettings(), loadVoices()]).then(() => setLoading(false));
  }, []);

  const loadSettings = async () => {
    try {
      const data = await AsyncStorage.getItem(VOICE_SETTINGS_KEY);
      if (data) {
        const saved = JSON.parse(data) as VoiceSettings;
        setSettings({ ...defaultSettings, ...saved });
      }
    } catch {
      // use defaults
    }
  };

  const loadVoices = async () => {
    try {
      const allVoices = await Speech.getAvailableVoicesAsync();
      const jpVoices = allVoices
        .filter((v) => v.language.startsWith('ja'))
        .map((v) => ({
          identifier: v.identifier,
          name: v.name,
          language: v.language,
          quality: (v as any).quality ?? 'Default',
        }));
      setJapaneseVoices(jpVoices);
    } catch {
      setJapaneseVoices([]);
    }
  };

  const persist = async (updated: VoiceSettings) => {
    try {
      await AsyncStorage.setItem(VOICE_SETTINGS_KEY, JSON.stringify(updated));
    } catch {
      // silently fail
    }
  };

  const updateSettings = useCallback((partial: Partial<VoiceSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...partial };
      persist(updated);
      return updated;
    });
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
    persist(defaultSettings);
  }, []);

  return (
    <VoiceContext.Provider value={{ settings, japaneseVoices, loading, updateSettings, resetSettings }}>
      {children}
    </VoiceContext.Provider>
  );
}

export function useVoiceSettings() {
  const ctx = useContext(VoiceContext);
  if (!ctx) throw new Error('useVoiceSettings must be used within VoiceProvider');
  return ctx;
}
