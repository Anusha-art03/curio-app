import type { CurioStats } from "../types/profile";

type StatsInput = {
  explored: number;
  saved: number;
  notes: number;
  activityDates: string[];
  streak: number;
  favouriteCategory: string;
};

const XP_PER_LEVEL = 100;

function getRank(level: number): string {
  if (level >= 30) return "Curiosity Legend";
  if (level >= 20) return "Knowledge Architect";
  if (level >= 15) return "Mind Voyager";
  if (level >= 10) return "Deep Thinker";
  if (level >= 5) return "Curiosity Seeker";
  if (level >= 3) return "Active Explorer";

  return "Curious Explorer";
}

export function calculateProfileStats({
  explored,
  saved,
  notes,
  activityDates,
  streak,
  favouriteCategory,
}: StatsInput): CurioStats {
  const xp =
    explored * 10 +
    saved * 5 +
    notes * 15;

  const level =
    Math.floor(xp / XP_PER_LEVEL) + 1;

  const progress =
    xp % XP_PER_LEVEL;

  return {
    explored,
    saved,
    notes,
    activeDays: new Set(activityDates).size,
    streak,
    favouriteCategory,
    xp,
    level,
    rank: getRank(level),
    progress,
  };
}