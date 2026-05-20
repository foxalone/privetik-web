let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    if (!ctx) ctx = new AudioContext();
    // Resume if suspended (browser autoplay policy)
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function playTone(
  frequency: number,
  startTime: number,
  duration: number,
  gainValue: number,
  ac: AudioContext
) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();

  osc.connect(gain);
  gain.connect(ac.destination);

  osc.frequency.setValueAtTime(frequency, startTime);
  osc.type = "sine";

  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(gainValue, startTime + 0.01);
  gain.gain.linearRampToValueAtTime(0, startTime + duration);

  osc.start(startTime);
  osc.stop(startTime + duration);
}

export function playSuccessSound() {
  const ac = getCtx();
  if (!ac) return;
  try {
    const now = ac.currentTime;
    // Two cheerful ascending notes: C5 → E5
    playTone(523.25, now, 0.18, 0.35, ac);
    playTone(659.25, now + 0.15, 0.28, 0.3, ac);
  } catch {
    // fail silently
  }
}

export function playErrorSound() {
  const ac = getCtx();
  if (!ac) return;
  try {
    const now = ac.currentTime;
    // Soft low descending tone: A3 → G3
    playTone(220, now, 0.22, 0.22, ac);
    playTone(196, now + 0.18, 0.28, 0.18, ac);
  } catch {
    // fail silently
  }
}
