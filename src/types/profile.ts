export type AvatarType =
  | "spark"
  | "brain"
  | "planet"
  | "compass"
  | "rocket"
  | "book";

export type CurioProfile = {
  id: string;
  name: string;
  bio: string;
  avatar: AvatarType;
  interests: string[];
  createdAt: string;
};

export type CurioStats = {
  explored: number;
  saved: number;
  notes: number;
  activeDays: number;
  streak: number;
  favouriteCategory: string;
  xp: number;
  level: number;
  rank: string;
  progress: number;
};