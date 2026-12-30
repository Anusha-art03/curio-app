import type { AvatarType, CurioProfile } from "../types/profile";

const PROFILE_KEY = "curio-user-profile";

const DEFAULT_INTERESTS: string[] = [];

const DEFAULT_PROFILE: Omit<CurioProfile, "id" | "createdAt"> = {
  name: "Curious Explorer",
  bio: "Exploring one curiosity at a time.",
  avatar: "spark",
  interests: DEFAULT_INTERESTS,
};

function generateUserId(): string {
  return `curio-${crypto.randomUUID()}`;
}

export function createProfile(): CurioProfile {
  return {
    ...DEFAULT_PROFILE,
    interests: [],
    id: generateUserId(),
    createdAt: new Date().toISOString(),
  };
}

export function getProfile(): CurioProfile {
  try {
    const storedProfile = localStorage.getItem(PROFILE_KEY);

    if (storedProfile) {
      return JSON.parse(storedProfile) as CurioProfile;
    }
  } catch (error) {
    console.error("Failed to load profile:", error);
  }

  const newProfile = createProfile();
  saveProfile(newProfile);

  return newProfile;
}

export function saveProfile(profile: CurioProfile): void {
  try {
    localStorage.setItem(
      PROFILE_KEY,
      JSON.stringify(profile)
    );
  } catch (error) {
    console.error("Failed to save profile:", error);
  }
}

export function updateProfile(
  updates: Partial<CurioProfile>
): CurioProfile {
  const currentProfile = getProfile();

  const updatedProfile: CurioProfile = {
    ...currentProfile,
    ...updates,
    id: currentProfile.id,
    createdAt: currentProfile.createdAt,
  };

  saveProfile(updatedProfile);

  return updatedProfile;
}

export function updateAvatar(
  avatar: AvatarType
): CurioProfile {
  return updateProfile({ avatar });
}

export function updateName(name: string): CurioProfile {
  return updateProfile({ name });
}

export function updateBio(bio: string): CurioProfile {
  return updateProfile({ bio });
}

export function updateInterests(
  interests: string[]
): CurioProfile {
  return updateProfile({ interests });
}