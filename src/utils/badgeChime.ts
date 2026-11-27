const CHIME_MUTE_STORAGE_KEY = "sgt-badge-chime-muted";

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  return sharedAudioCtx;
}

export function isBadgeChimeMuted(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CHIME_MUTE_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function setBadgeChimeMuted(muted: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CHIME_MUTE_STORAGE_KEY, muted ? "true" : "false");
  } catch {
    // Ignore storage quota / privacy mode restrictions
  }
}

interface ChimeNote {
  freq: number;
  delay: number;
  decay: number;
  gain: number;
  pan: number;
}

/**
 * Plays a subtle, crystalline acoustic chime via the Web Audio API (no external audio assets).
 * Uses soft sine fundamentals with fast-decaying octave overtones through a warm low-pass filter.
 */
export async function playBadgeUnlockChime(options?: {
  mastered?: boolean;
  ignoreMute?: boolean;
}): Promise<void> {
  if (!options?.ignoreMute && isBadgeChimeMuted()) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    if (ctx.state !== "running") return;

    const now = ctx.currentTime + 0.015;

    // Master chain: subtle gain -> warm low-pass filter -> destination
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.14, now);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(3400, now);
    lowpass.Q.setValueAtTime(0.65, now);

    masterGain.connect(lowpass);
    lowpass.connect(ctx.destination);

    // Refined ascending celesta-like harmonic progression (G5 -> C6 -> E6, + G6 when Mastered)
    const notes: ChimeNote[] = options?.mastered
      ? [
          { freq: 783.99, delay: 0.0, decay: 0.65, gain: 0.65, pan: -0.22 }, // G5
          { freq: 1046.5, delay: 0.085, decay: 0.78, gain: 0.78, pan: -0.05 }, // C6
          { freq: 1318.51, delay: 0.17, decay: 0.9, gain: 0.82, pan: 0.12 }, // E6
          { freq: 1567.98, delay: 0.26, decay: 1.15, gain: 0.72, pan: 0.25 }, // G6
        ]
      : [
          { freq: 783.99, delay: 0.0, decay: 0.62, gain: 0.68, pan: -0.18 }, // G5
          { freq: 1046.5, delay: 0.09, decay: 0.78, gain: 0.82, pan: 0.0 }, // C6
          { freq: 1318.51, delay: 0.185, decay: 1.0, gain: 0.76, pan: 0.18 }, // E6
        ];

    const supportsStereoPanner = typeof ctx.createStereoPanner === "function";

    for (const note of notes) {
      const start = now + note.delay;
      const stop = start + note.decay + 0.06;

      // Optional gentle stereo spread
      const destinationNode: AudioNode = supportsStereoPanner
        ? (() => {
            const panner = ctx.createStereoPanner();
            panner.pan.setValueAtTime(note.pan, start);
            panner.connect(masterGain);
            return panner;
          })()
        : masterGain;

      // Fundamental warm sine tone
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(note.freq, start);

      env.gain.setValueAtTime(0.0001, start);
      env.gain.exponentialRampToValueAtTime(note.gain, start + 0.014);
      env.gain.exponentialRampToValueAtTime(0.0001, start + note.decay);

      osc.connect(env);
      env.connect(destinationNode);
      osc.start(start);
      osc.stop(stop);

      // Subtle octave shimmer harmonic with faster bell decay
      const overtone = ctx.createOscillator();
      const overtoneEnv = ctx.createGain();
      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(note.freq * 2, start);

      overtoneEnv.gain.setValueAtTime(0.0001, start);
      overtoneEnv.gain.exponentialRampToValueAtTime(note.gain * 0.12, start + 0.01);
      overtoneEnv.gain.exponentialRampToValueAtTime(0.0001, start + note.decay * 0.42);

      overtone.connect(overtoneEnv);
      overtoneEnv.connect(destinationNode);
      overtone.start(start);
      overtone.stop(start + note.decay * 0.45 + 0.04);
    }
  } catch {
    // Silently ignore autoplay or Web Audio restrictions
  }
}
