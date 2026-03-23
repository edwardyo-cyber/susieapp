import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ProgressProvider } from '../src/context/ProgressContext';
import { VoiceProvider } from '../src/context/VoiceContext';
import { TooltipProvider } from '../src/context/TooltipContext';
import { colors } from '../src/theme';

export default function RootLayout() {
  return (
    <VoiceProvider>
      <ProgressProvider>
        <TooltipProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.bg },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="lesson/[id]"
            options={{
              headerShown: true,
              headerTitle: '',
              headerBackTitle: 'Back',
              headerTintColor: colors.primary,
              headerStyle: { backgroundColor: colors.bg },
              headerShadowVisible: false,
            }}
          />
          <Stack.Screen
            name="quiz/[lessonId]"
            options={{
              headerShown: true,
              headerTitle: 'Practice',
              headerBackTitle: 'Back',
              headerTintColor: colors.primary,
              headerStyle: { backgroundColor: colors.bg },
              headerShadowVisible: false,
            }}
          />
          <Stack.Screen
            name="settings/voice"
            options={{
              headerShown: false,
              presentation: 'modal',
            }}
          />
        </Stack>
        </TooltipProvider>
      </ProgressProvider>
    </VoiceProvider>
  );
}
