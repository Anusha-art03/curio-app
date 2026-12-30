const ACTIVITY_KEY = "curio-activity-dates";

export function getLocalDate(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1)
    .padStart(2, "0");
  const day = String(date.getDate())
    .padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getActivityDates(): string[] {
  try {
    const stored = localStorage.getItem(ACTIVITY_KEY);
    const parsed = stored ? JSON.parse(stored) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordActivity(): string[] {
  const dates = getActivityDates();
  const today = getLocalDate();

  if (dates.includes(today)) {
    return dates;
  }

  const updated = [...dates, today];

  try {
    localStorage.setItem(
      ACTIVITY_KEY,
      JSON.stringify(updated)
    );
  } catch (error) {
    console.error("Activity could not be saved:", error);
  }

  return updated;
}

export function calculateStreak(
  dates: string[]
): number {
  const activeDates = new Set(dates);
  const date = new Date();

  if (!activeDates.has(getLocalDate(date))) {
    date.setDate(date.getDate() - 1);
  }

  let streak = 0;

  while (activeDates.has(getLocalDate(date))) {
    streak++;
    date.setDate(date.getDate() - 1);
  }

  return streak;
}