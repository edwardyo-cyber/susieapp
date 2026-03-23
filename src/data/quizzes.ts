import { QuizSet, QuizQuestion, Lesson, MatchPair } from '../types';
import { lessons } from './lessons';

/**
 * Auto-generate quiz questions from lesson content.
 * Each lesson generates 6 questions:
 * - 3 multiple choice (vocab meaning)
 * - 2 fill-in-the-blank (from dialogue)
 * - 1 matching (vocab pairs)
 */
function generateQuizForLesson(lesson: Lesson): QuizSet {
  const questions: QuizQuestion[] = [];
  const vocab = lesson.vocabulary;
  const dialogue = lesson.dialogue;

  // --- 3 Multiple Choice Questions ---
  // Pick up to 3 vocab items for MCQ
  const mcqVocab = vocab.slice(0, Math.min(3, vocab.length));

  mcqVocab.forEach((item, i) => {
    // Create wrong answers from other vocab in this lesson + common distractors
    const otherMeanings = vocab
      .filter((v) => v.english !== item.english)
      .map((v) => v.english);
    const commonDistractors = [
      'Thank you', 'Goodbye', 'Please', 'Excuse me', 'Yes', 'No',
      'Station', 'Water', 'Friend', 'Teacher', 'Beautiful', 'Delicious',
      'Morning', 'Evening', 'Tomorrow', 'Yesterday', 'Big', 'Small',
    ];
    const distractors = [...otherMeanings, ...commonDistractors]
      .filter((d) => d.toLowerCase() !== item.english.toLowerCase())
      .filter((v, idx, arr) => arr.indexOf(v) === idx); // unique

    // Pick 3 random wrong answers
    const shuffled = distractors.sort(() => 0.5 - seededRandom(lesson.id, i));
    const wrongAnswers = shuffled.slice(0, 3);
    const options = [...wrongAnswers];
    const correctIndex = Math.floor(seededRandom(lesson.id, i + 100) * 4);
    options.splice(correctIndex, 0, item.english);

    questions.push({
      id: `${lesson.id}-mcq-${i + 1}`,
      type: 'multiple-choice',
      prompt: `What does "${item.japanese}" mean?`,
      options: options.slice(0, 4),
      correctIndex,
    });
  });

  // --- 2 Fill-in-the-Blank Questions ---
  // Pick key particles/words from dialogue to create blanks
  const fillQuestions = generateFillBlanks(lesson);
  questions.push(...fillQuestions);

  // --- 1 Matching Question ---
  const matchPairs: MatchPair[] = vocab.slice(0, 4).map((v) => ({
    japanese: v.japanese,
    english: v.english,
  }));

  if (matchPairs.length >= 3) {
    questions.push({
      id: `${lesson.id}-match-1`,
      type: 'matching',
      prompt: 'Match the Japanese to English:',
      pairs: matchPairs,
    });
  }

  return { lessonId: lesson.id, questions };
}

function generateFillBlanks(lesson: Lesson): QuizQuestion[] {
  const results: QuizQuestion[] = [];
  const vocab = lesson.vocabulary;
  const dialogue = lesson.dialogue;

  // Strategy: pick a vocab word that appears in a dialogue line and blank it out
  let fillCount = 0;
  for (const line of dialogue) {
    if (fillCount >= 2) break;

    for (const v of vocab) {
      if (fillCount >= 2) break;
      if (line.japanese.includes(v.japanese) && v.japanese.length >= 2) {
        const sentence = line.japanese.replace(v.japanese, '____');
        // Make sure the blank actually changed the sentence
        if (sentence === line.japanese) continue;

        // Create word bank: correct answer + 3 other vocab words
        const otherWords = vocab
          .filter((w) => w.japanese !== v.japanese)
          .map((w) => w.japanese)
          .slice(0, 3);

        // Pad with common words if needed
        const commonWords = ['です', 'ます', 'か', 'を', 'は', 'が', 'に', 'で', 'と', 'も'];
        while (otherWords.length < 3) {
          const pad = commonWords.find((c) => c !== v.japanese && !otherWords.includes(c));
          if (pad) otherWords.push(pad);
          else break;
        }

        const wordBank = [v.japanese, ...otherWords.slice(0, 3)];
        // Shuffle word bank
        wordBank.sort(() => 0.5 - seededRandom(lesson.id, fillCount + 200));

        results.push({
          id: `${lesson.id}-fill-${fillCount + 1}`,
          type: 'fill-blank',
          prompt: `Complete the sentence:`,
          sentence,
          correctAnswer: v.japanese,
          wordBank,
          hint: v.english,
        });

        fillCount++;
        break; // Move to next dialogue line
      }
    }
  }

  // If we couldn't find enough vocab-in-dialogue matches, create simpler questions
  while (results.length < 2 && vocab.length > results.length) {
    const v = vocab[results.length];
    const sentence = `${v.japanese}は英語で____です。`;
    results.push({
      id: `${lesson.id}-fill-${results.length + 1}`,
      type: 'fill-blank',
      prompt: `What is the English meaning?`,
      sentence: `「${v.japanese}」`,
      correctAnswer: v.english,
      wordBank: [
        v.english,
        ...vocab
          .filter((w) => w.english !== v.english)
          .map((w) => w.english)
          .slice(0, 3),
      ].sort(() => 0.5 - seededRandom(lesson.id, results.length + 300)),
      hint: v.romaji,
    });
  }

  return results;
}

/** Deterministic random based on string seed */
function seededRandom(seed: string, offset: number): number {
  let hash = 0;
  const str = seed + offset.toString();
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return (Math.abs(hash) % 10000) / 10000;
}

// Generate all quizzes from lesson data
export const quizzes: QuizSet[] = lessons.map(generateQuizForLesson);

export function getQuizByLessonId(lessonId: string): QuizSet | undefined {
  return quizzes.find((q) => q.lessonId === lessonId);
}
