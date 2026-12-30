import { useState } from "react";
import {
  Sparkles,
  Brain,
  Globe2,
  Compass,
  Rocket,
  BookOpen,
  Pencil,
  Check,
  Flame,
  Trophy,
  Target,
  CalendarDays,
} from "lucide-react";

import type {
  AvatarType,
  CurioProfile,
  CurioStats,
} from "../types/profile";

import {
  getProfile,
  updateProfile,
} from "../lib/profileStorage";

import "../styles/Profile.css";

type ProfileProps = {
  stats: CurioStats;
};

const avatars = {
  spark: Sparkles,
  brain: Brain,
  planet: Globe2,
  compass: Compass,
  rocket: Rocket,
  book: BookOpen,
};

function Profile({ stats }: ProfileProps) {
  const [profile, setProfile] = useState<CurioProfile>(
    getProfile
  );

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);

  const Avatar = avatars[profile.avatar];

  function saveChanges() {
    const updated = updateProfile({
      name: name.trim() || "Curious Explorer",
      bio: bio.trim(),
    });

    setProfile(updated);
    setEditing(false);
  }

  function changeAvatar(avatar: AvatarType) {
    setProfile(updateProfile({ avatar }));
  }

  const metrics = [
    {
      label: "Explored",
      value: stats.explored,
      icon: Compass,
    },
    {
      label: "Saved",
      value: stats.saved,
      icon: BookOpen,
    },
    {
      label: "Notes",
      value: stats.notes,
      icon: Pencil,
    },
    {
      label: "Active Days",
      value: stats.activeDays,
      icon: CalendarDays,
    },
  ];

  return (
    <section className="profile-page">
      <div className="profile-heading">
        <span>YOUR CURIOSITY JOURNEY</span>
        <h1>Stay curious.</h1>
        <p>
          Every question takes you somewhere new.
        </p>
      </div>

      <div className="profile-identity">
        <div className="profile-avatar">
          <Avatar size={44} strokeWidth={1.6} />
        </div>

        <div className="profile-info">
          {editing ? (
            <>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your explorer name"
                maxLength={30}
              />

              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Write something about yourself..."
                maxLength={150}
              />
            </>
          ) : (
            <>
              <h2>{profile.name}</h2>
              <p>{profile.bio}</p>
            </>
          )}

          <span className="profile-rank">
            <Sparkles size={13} />
            {stats.rank}
          </span>
        </div>

        <button
          className="profile-edit-btn"
          onClick={() =>
            editing ? saveChanges() : setEditing(true)
          }
          aria-label={editing ? "Save profile" : "Edit profile"}
        >
          {editing ? <Check size={19} /> : <Pencil size={19} />}
          {editing ? "Save" : "Edit"}
        </button>
      </div>

      {editing && (
        <div className="profile-avatar-picker">
          <p>CHOOSE YOUR AVATAR</p>

          <div>
            {(Object.keys(avatars) as AvatarType[]).map(
              (avatar) => {
                const Icon = avatars[avatar];

                return (
                  <button
                    key={avatar}
                    className={
                      profile.avatar === avatar
                        ? "avatar-option active"
                        : "avatar-option"
                    }
                    onClick={() => changeAvatar(avatar)}
                    aria-label={`Choose ${avatar} avatar`}
                  >
                    <Icon size={23} strokeWidth={1.7} />
                  </button>
                );
              }
            )}
          </div>
        </div>
      )}

      <div className="profile-level-card">
        <div className="profile-level-top">
          <div>
            <span>YOUR EXPLORER LEVEL</span>
            <h3>Level {stats.level}</h3>
          </div>

          <Trophy size={35} strokeWidth={1.4} />
        </div>

        <div className="profile-progress">
          <div
            style={{
              width: `${Math.max(0, Math.min(100, stats.progress))}%`,
            }}
          />
        </div>

        <div className="profile-xp">
          <span>{stats.xp} XP</span>
          <span>{stats.progress}% to next level</span>
        </div>
      </div>

      <div className="profile-metrics">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div className="profile-metric" key={metric.label}>
              <Icon size={20} strokeWidth={1.7} />
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          );
        })}
      </div>

      <div className="profile-insights">
        <div className="profile-insight">
          <Flame size={24} strokeWidth={1.7} />

          <div>
            <strong>{stats.streak} day streak</strong>
            <p>Small steps. Endless discoveries.</p>
          </div>
        </div>

        <div className="profile-insight">
          <Target size={24} strokeWidth={1.7} />

          <div>
            <strong>Favourite category</strong>
            <p>{stats.favouriteCategory || "Start exploring!"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;