import { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Audio } from 'expo-av';
import { colors, spacing, radius, fontSize } from '../theme';
import { DialogueLine } from '../types';

interface Props {
  visible: boolean;
  onClose: () => void;
  line: DialogueLine;
  claudeApiKey?: string;
  geminiApiKey?: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

export function AskAIModal({ visible, onClose, line, claudeApiKey, geminiApiKey }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const [autoExplainSent, setAutoExplainSent] = useState(false);
  const recordingRef = useRef<Audio.Recording | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  // Use saved Claude API key from settings if available
  useEffect(() => {
    if (claudeApiKey && !apiKey) {
      setApiKey(claudeApiKey);
    }
  }, [claudeApiKey]);

  // Reset messages and auto-explain when a new sentence is opened
  useEffect(() => {
    if (visible) {
      setMessages([]);
      setAutoExplainSent(false);
    }
  }, [visible, line.japanese]);

  // Auto-send explanation when modal opens — use Claude if available, otherwise Gemini
  useEffect(() => {
    const claudeKey = apiKey || claudeApiKey;
    if (visible && !autoExplainSent && messages.length === 0 && !isLoading) {
      if (claudeKey) {
        setAutoExplainSent(true);
        const timer = setTimeout(() => autoExplain(claudeKey), 300);
        return () => clearTimeout(timer);
      } else if (geminiApiKey) {
        setAutoExplainSent(true);
        const timer = setTimeout(() => autoExplainWithGemini(geminiApiKey), 300);
        return () => clearTimeout(timer);
      }
    }
  }, [visible, apiKey, claudeApiKey, geminiApiKey, autoExplainSent]);

  const systemPrompt = `You are a friendly Japanese language tutor helping an adult learner understand this sentence:

Japanese (formal): ${line.japanese}
Romaji: ${line.romaji}
English: ${line.english}
${line.casualJapanese ? `Japanese (casual): ${line.casualJapanese}` : ''}
${line.casualRomaji ? `Casual Romaji: ${line.casualRomaji}` : ''}

Answer questions about this sentence - grammar, vocabulary, cultural context, pronunciation, usage.
Keep answers concise (2-4 sentences). Use romaji when writing Japanese to help the learner read.
Be encouraging and friendly.`;

  const autoExplain = async (key: string) => {
    const explainMessage = 'Please explain this sentence to me. Break down the grammar, key vocabulary, and any cultural context. Explain it word by word.';
    setIsLoading(true);
    const newMessages: Message[] = [{ role: 'user', content: explainMessage }];
    setMessages(newMessages);

    try {
      const response = await fetch(CLAUDE_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 600,
          system: systemPrompt,
          messages: [{ role: 'user', content: explainMessage }],
        }),
      });

      if (!response.ok) {
        const err = await response.text();
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const assistantMessage = data.content?.[0]?.text || 'Sorry, I could not generate a response.';
      setMessages([...newMessages, { role: 'assistant', content: assistantMessage }]);
    } catch (error: any) {
      setMessages([
        ...newMessages,
        { role: 'assistant', content: `Error: ${error.message}. Please check your API key in Settings.` },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const autoExplainWithGemini = async (key: string) => {
    const explainMessage = 'Explain this sentence';
    setIsLoading(true);
    const newMessages: Message[] = [{ role: 'user', content: explainMessage }];
    setMessages(newMessages);

    try {
      const prompt = `You are a friendly Japanese language tutor. Explain this sentence to a beginner:

Japanese: ${line.japanese}
Romaji: ${line.romaji}
English: ${line.english}
${line.casualJapanese ? `Casual: ${line.casualJapanese} (${line.casualRomaji})` : ''}

Break it down:
1. Word-by-word breakdown with meaning of each part
2. Grammar structure — explain the pattern
3. Cultural context — when and how to use it
4. The difference between formal and casual versions (if both exist)

Keep it concise, friendly, and use romaji for Japanese words so the learner can read them.`;

      const response = await fetch(`${GEMINI_API_URL}?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 800 },
        }),
      });

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status}`);
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        setMessages([...newMessages, { role: 'assistant', content: text }]);
      } else {
        throw new Error('No response from Gemini');
      }
    } catch (error: any) {
      setMessages([
        ...newMessages,
        { role: 'assistant', content: `Error: ${error.message}` },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async (userMessage: string) => {
    const claudeKey = apiKey || claudeApiKey;
    if (claudeKey) {
      sendToClaudeAPI(userMessage);
    } else if (geminiApiKey) {
      // Use Gemini for follow-up questions too
      setIsLoading(true);
      const newMessages = [...messages, { role: 'user' as const, content: userMessage }];
      setMessages(newMessages);

      try {
        const conversationContext = newMessages.map(m =>
          m.role === 'user' ? `Student: ${m.content}` : `Tutor: ${m.content}`
        ).join('\n');

        const prompt = `You are a friendly Japanese language tutor discussing this sentence:
Japanese: ${line.japanese} | Romaji: ${line.romaji} | English: ${line.english}

Previous conversation:
${conversationContext}

Continue helping the student. Be concise and friendly. Use romaji for Japanese.`;

        const response = await fetch(`${GEMINI_API_URL}?key=${geminiApiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { maxOutputTokens: 500 },
          }),
        });

        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not respond.';
        setMessages([...newMessages, { role: 'assistant', content: text }]);
      } catch (error: any) {
        setMessages([...newMessages, { role: 'assistant', content: `Error: ${error.message}` }]);
      } finally {
        setIsLoading(false);
      }
    } else {
      setShowApiKeyInput(true);
    }
  };

  const sendToClaudeAPI = async (userMessage: string) => {
    if (!apiKey) {
      setShowApiKeyInput(true);
      return;
    }

    setIsLoading(true);
    const newMessages = [...messages, { role: 'user' as const, content: userMessage }];
    setMessages(newMessages);

    try {
      const response = await fetch(CLAUDE_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 300,
          system: systemPrompt,
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        const err = await response.text();
        throw new Error(`API error: ${response.status} - ${err}`);
      }

      const data = await response.json();
      const assistantMessage = data.content?.[0]?.text || 'Sorry, I could not generate a response.';

      setMessages([...newMessages, { role: 'assistant', content: assistantMessage }]);
    } catch (error: any) {
      setMessages([
        ...newMessages,
        { role: 'assistant', content: `Error: ${error.message}. Please check your API key.` },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const startRecording = async () => {
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (!permission.granted) {
        alert('Microphone permission is required for voice input.');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      recordingRef.current = recording;
      setIsRecording(true);
    } catch (error) {
      console.error('Failed to start recording:', error);
    }
  };

  const stopRecording = async () => {
    if (!recordingRef.current) return;

    setIsRecording(false);
    try {
      await recordingRef.current.stopAndUnloadAsync();
      // For now, since we can't transcribe audio directly with Claude,
      // prompt the user to type their question instead
      // In production, you'd send this to a speech-to-text service first
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Voice recording captured! For now, please type your question below. Voice transcription will be available soon.',
        },
      ]);
    } catch (error) {
      console.error('Failed to stop recording:', error);
    }
    recordingRef.current = null;
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const handleSendText = () => {
    if (!textInput.trim()) return;
    sendMessage(textInput.trim());
    setTextInput('');
  };

  const handleSaveApiKey = () => {
    setShowApiKeyInput(false);
    if (textInput.trim()) {
      setApiKey(textInput.trim());
      setTextInput('');
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>🤖 AI Japanese Tutor</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Current Sentence Context */}
          <View style={styles.sentenceContext}>
            <Text style={styles.contextLabel}>Learning this sentence:</Text>
            <Text style={styles.contextJapanese}>{line.japanese}</Text>
            <Text style={styles.contextEnglish}>{line.english}</Text>
          </View>

          {/* API Key Input */}
          {showApiKeyInput && (
            <View style={styles.apiKeyBox}>
              <Text style={styles.apiKeyLabel}>Enter your Anthropic API key:</Text>
              <TextInput
                style={styles.apiKeyInput}
                value={textInput}
                onChangeText={setTextInput}
                placeholder="sk-ant-..."
                secureTextEntry
                autoCapitalize="none"
              />
              <TouchableOpacity style={styles.apiKeySave} onPress={handleSaveApiKey}>
                <Text style={styles.apiKeySaveText}>Save Key</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Chat Messages */}
          <ScrollView
            ref={scrollRef}
            style={styles.chatArea}
            contentContainerStyle={styles.chatContent}
            onContentSizeChange={() => scrollRef.current?.scrollToEnd()}
          >
            {messages.length === 0 && (
              <View style={styles.emptyChat}>
                <Text style={styles.emptyChatEmoji}>💬</Text>
                <Text style={styles.emptyChatText}>
                  Ask me anything about this sentence!{'\n'}
                  Tap the mic or type your question below.
                </Text>
              </View>
            )}
            {messages.map((msg, idx) => (
              <View
                key={idx}
                style={[styles.chatBubble, msg.role === 'user' ? styles.userBubble : styles.aiBubble]}
              >
                <Text
                  style={[
                    styles.chatText,
                    msg.role === 'user' ? styles.userText : styles.aiText,
                  ]}
                >
                  {msg.content}
                </Text>
              </View>
            ))}
            {isLoading && (
              <View style={[styles.chatBubble, styles.aiBubble]}>
                <ActivityIndicator size="small" color={colors.primary} />
              </View>
            )}
          </ScrollView>

          {/* Input Area */}
          {!showApiKeyInput && (
            <View style={styles.inputArea}>
              <TouchableOpacity
                style={[styles.micButton, isRecording && styles.micButtonActive]}
                onPress={toggleRecording}
              >
                <Text style={styles.micIcon}>{isRecording ? '⏹️' : '🎤'}</Text>
              </TouchableOpacity>
              <TextInput
                style={styles.textInput}
                value={textInput}
                onChangeText={setTextInput}
                placeholder="Type your question..."
                placeholderTextColor={colors.textDim}
                onSubmitEditing={handleSendText}
                returnKeyType="send"
              />
              <TouchableOpacity
                style={[styles.sendButton, !textInput.trim() && styles.sendButtonDisabled]}
                onPress={handleSendText}
                disabled={!textInput.trim() || isLoading}
              >
                <Text style={styles.sendIcon}>→</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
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
    maxHeight: '85%',
    minHeight: '60%',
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
  sentenceContext: {
    padding: spacing.md,
    backgroundColor: colors.primaryBg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  contextLabel: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    fontWeight: '600',
    marginBottom: 4,
  },
  contextJapanese: {
    fontSize: fontSize.jpLarge,
    fontWeight: '600',
    color: colors.primary,
  },
  contextEnglish: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  apiKeyBox: {
    padding: spacing.md,
    backgroundColor: colors.goldBg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  apiKeyLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.gold,
    marginBottom: spacing.sm,
  },
  apiKeyInput: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.md,
    fontSize: fontSize.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  apiKeySave: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    padding: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  apiKeySaveText: {
    color: '#FFFFFF',
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  emptyChat: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  emptyChatEmoji: {
    fontSize: 40,
    marginBottom: spacing.md,
  },
  emptyChatText: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  chatBubble: {
    maxWidth: '85%',
    padding: spacing.md,
    borderRadius: radius.lg,
    marginBottom: spacing.sm,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
  },
  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chatText: {
    fontSize: fontSize.md,
    lineHeight: 22,
  },
  userText: {
    color: '#FFFFFF',
  },
  aiText: {
    color: colors.text,
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    gap: spacing.sm,
  },
  micButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micButtonActive: {
    backgroundColor: colors.incorrectBg,
  },
  micIcon: {
    fontSize: 22,
  },
  textInput: {
    flex: 1,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSize.md,
    color: colors.text,
    maxHeight: 80,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.4,
  },
  sendIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
