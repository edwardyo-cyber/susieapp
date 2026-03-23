import { Topic, Lesson } from '../types';
import { topics01to05, lessons01to05 } from './topics/topics01to05';
import { topics06to10, lessons06to10 } from './topics/topics06to10';
import { topics11to15, lessons11to15 } from './topics/topics11to15';
import { topics16to20, lessons16to20 } from './topics/topics16to20';

// Combine all topics and lessons from all data files
export const topics: Topic[] = [
  ...topics01to05,
  ...topics06to10,
  ...topics11to15,
  ...topics16to20,
];

export const lessons: Lesson[] = [
  ...lessons01to05,
  ...lessons06to10,
  ...lessons11to15,
  ...lessons16to20,
];

export function getLessonById(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}

export function getTopicById(id: string): Topic | undefined {
  return topics.find((t) => t.id === id);
}

export function getLessonsByTopic(topicId: string): Lesson[] {
  return lessons.filter((l) => l.topicId === topicId).sort((a, b) => a.order - b.order);
}
