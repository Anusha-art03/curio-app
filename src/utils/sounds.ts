type SoundName =
  | "surprise"
  | "mystery"
  | "portal"
  | "open"
  | "save"
  | "toggle";

let audioContext: AudioContext | null = null;

export function isSoundEnabled() {
  return localStorage.getItem("curio-sound") === "true";
}

export function setSoundEnabled(enabled: boolean) {
  localStorage.setItem("curio-sound", String(enabled));
}

function getContext() {
  if (!audioContext) {
    audioContext = new AudioContext();
  }

  if (audioContext.state === "suspended") {
    void audioContext.resume();
  }

  return audioContext;
}

function tone(
  context: AudioContext,
  frequency: number,
  endFrequency: number,
  start: number,
  duration: number,
  volume = 0.12,
  type: OscillatorType = "sine"
) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = type;

  oscillator.frequency.setValueAtTime(
    frequency,
    start
  );

  oscillator.frequency.exponentialRampToValueAtTime(
    endFrequency,
    start + duration
  );

  gain.gain.setValueAtTime(0.001, start);

  gain.gain.exponentialRampToValueAtTime(
    volume,
    start + 0.025
  );

  gain.gain.exponentialRampToValueAtTime(
    0.001,
    start + duration
  );

  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.start(start);
  oscillator.stop(start + duration);
}

export function playSound(
  sound: SoundName,
  force = false
) {
  if (!force && !isSoundEnabled()) return;

  try {
    const context = getContext();
    const now = context.currentTime;

    switch (sound) {
      case "surprise":
        tone(context, 450, 850, now, 0.16);
        tone(context, 850, 1250, now + 0.12, 0.22, 0.08);
        break;

      case "mystery":
        tone(context, 220, 330, now, 0.4);
        tone(context, 440, 660, now + 0.2, 0.5, 0.06);
        break;

      case "portal":
        tone(context, 180, 650, now, 0.3, 0.08, "triangle");
        break;

      case "open":
        tone(context, 500, 580, now, 0.08, 0.07);
        break;

      case "save":
        tone(context, 880, 880, now, 0.15);
        tone(context, 1320, 1320, now + 0.1, 0.25, 0.08);
        break;

      case "toggle":
        tone(context, 550, 750, now, 0.15, 0.08);
        break;
    }
  } catch {
    // Audio unavailable; navigation still works.
  }
}