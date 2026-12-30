const SAVED_KEY = "curio-saved-topics";
const HISTORY_KEY = "curio-topic-history";

function readStorage(key: string): string[] {
  try {
    const value = localStorage.getItem(key);

    if (!value) return [];

    const parsed: unknown = JSON.parse(value);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is string => typeof item === "string"
    );
  } catch {
    return [];
  }
}

function writeStorage(
  key: string,
  values: string[]
): void {
  try {
    localStorage.setItem(
      key,
      JSON.stringify(values)
    );
  } catch {
    // Website can continue without persistence.
  }
}

export function getSavedTopics(): string[] {
  return readStorage(SAVED_KEY);
}

export function saveTopics(ids: string[]): void {
  writeStorage(SAVED_KEY, ids);
}

export function getTopicHistory(): string[] {
  return readStorage(HISTORY_KEY);
}

export function saveTopicHistory(ids: string[]): void {
  writeStorage(HISTORY_KEY, ids);
}