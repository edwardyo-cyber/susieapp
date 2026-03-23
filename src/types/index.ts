export interface Topic {
  id: string;
  title: string;
  titleJp: string;
  description: string;
  icon: string;
  lessonIds: string[];
}

export interface Lesson {
  id: string;
  topicId: string;
  title: string;
  titleJp: string;
  description: string;
  dialogue: DialogueLine[];
  vocabulary: VocabItem[];
  grammarNotes: GrammarNote[];
  order: number;
}

export interface DialogueLine {
  speaker: string;
  speakerJp: string;
  japanese: string;
  romaji: string;
  english: string;
  casualJapanese?: string;
  casualRomaji?: string;
  illustrationUrl?: string; // URL to animated gif/image illustrating the sentence
}

export interface VocabItem {
  japanese: string;
  romaji: string;
  english: string;
  partOfSpeech?: string;
}

export interface GrammarNote {
  title: string;
  content: string;
  example?: {
    japanese: string;
    romaji: string;
    english: string;
  };
}

export type QuizType = 'multiple-choice' | 'fill-blank' | 'matching';

export interface QuizSet {
  lessonId: string;
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  type: QuizType;
  prompt: string;
  promptJp?: string;
  options?: string[];
  correctIndex?: number;
  sentence?: string;
  correctAnswer?: string;
  hint?: string;
  wordBank?: string[];
  pairs?: MatchPair[];
}

export interface MatchPair {
  japanese: string;
  english: string;
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  completedAt?: string;
  quizScore?: number;
  quizAttempts: number;
  lastAttemptAt?: string;
}

export interface UserProgress {
  lessons: Record<string, LessonProgress>;
  totalLessonsCompleted: number;
  totalQuizzesPassed: number;
  currentStreak: number;
  lastActiveDate?: string;
}
