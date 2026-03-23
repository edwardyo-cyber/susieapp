import { useMemo } from 'react';
import { getLessonById, getTopicById, getLessonsByTopic, topics } from '../data/lessons';
import { getQuizByLessonId } from '../data/quizzes';

export function useLessonData(lessonId: string) {
  return useMemo(() => {
    const lesson = getLessonById(lessonId);
    const topic = lesson ? getTopicById(lesson.topicId) : undefined;
    const quiz = getQuizByLessonId(lessonId);
    return { lesson, topic, quiz };
  }, [lessonId]);
}

export function useTopicLessons(topicId: string) {
  return useMemo(() => getLessonsByTopic(topicId), [topicId]);
}

export function useTopics() {
  return topics;
}
