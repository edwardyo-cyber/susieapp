import { useCallback, useState } from 'react';
import * as Speech from 'expo-speech';
import { useVoiceSettings } from '../context/VoiceContext';

export function useSpeech() {
  const { settings } = useVoiceSettings();
  const [speaking, setSpeaking] = useState(false);

  const speak = useCallback((text: string) => {
    Speech.stop();
    setSpeaking(true);

    Speech.speak(text, {
      language: 'ja-JP',
      voice: settings.voiceIdentifier || undefined,
      rate: settings.rate,
      pitch: settings.pitch,
      volume: settings.volume,
      onDone: () => setSpeaking(false),
      onError: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
    });
  }, [settings]);

  const stop = useCallback(() => {
    Speech.stop();
    setSpeaking(false);
  }, []);

  return { speak, stop, speaking };
}
