import type { Topic } from "../types/topic";

const HISTORY_LIMIT = 100;

export function getRandomTopic(
  topics: Topic[],
  categoryId?: string,
  recentIds: string[] = []
): Topic | null {
  const pool = categoryId
    ? topics.filter((topic) => topic.category === categoryId)
    : topics;

  if (pool.length === 0) return null;

  const unseen = pool.filter(
    (topic) => !recentIds.includes(topic.id)
  );

  const available = unseen.length > 0 ? unseen : pool;

  const randomIndex = Math.floor(
    Math.random() * available.length
  );

  return available[randomIndex];
}

export function updateHistory(
  history: string[],
  topicId: string
): string[] {
  return [
    topicId,
    ...history.filter((id) => id !== topicId),
  ].slice(0, HISTORY_LIMIT);
}