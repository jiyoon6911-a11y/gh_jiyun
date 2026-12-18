let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  delay = 0,
  volume = 0.04
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const startTime = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export function playClickSound(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0.06, 'square', 0, 0.03);
}

export function playPlaceSound(enabled: boolean) {
  if (!enabled) return;
  playTone(440, 0.07, 'triangle', 0, 0.05);
  playTone(660, 0.09, 'triangle', 0.06, 0.05);
}

export function playCoinSound(enabled: boolean) {
  if (!enabled) return;
  playTone(987.77, 0.08, 'square', 0, 0.035);
  playTone(1318.51, 0.16, 'square', 0.08, 0.035);
}

export function playLevelUpSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.1, 'square', 0, 0.04);
  playTone(659.25, 0.1, 'square', 0.1, 0.04);
  playTone(783.99, 0.1, 'square', 0.2, 0.04);
  playTone(1046.5, 0.28, 'square', 0.3, 0.045);
}
