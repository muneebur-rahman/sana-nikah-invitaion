// Synthesized serene ambient soundscape using Web Audio API (no external files required)

class NikahAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.noteTimer = null;
    this.droneOscs = [];
    this.stepIndex = 0;
    // Calm, traditional-inspired pentatonic / Yaman-like scale frequencies (Hz)
    // D4, F#4, G4, A4, C#5, D5, E5, F#5, A5
    this.melodyNotes = [
      293.66, 369.99, 440.0, 554.37, 587.33, 440.0, 392.0, 369.99,
      293.66, 440.0, 587.33, 659.25, 739.99, 587.33, 440.0, 369.99,
    ];
  }

  initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    // Subtle warm lowpass filter for silky, non-harsh tone
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(1600, this.ctx.currentTime);

    // Gentle delay echo for spacious hall ambiance
    this.delay = this.ctx.createDelay(1.0);
    this.delay.delayTime.setValueAtTime(0.38, this.ctx.currentTime);
    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.setValueAtTime(0.32, this.ctx.currentTime);
    this.delayWet = this.ctx.createGain();
    this.delayWet.gain.setValueAtTime(0.28, this.ctx.currentTime);

    this.filter.connect(this.masterGain);
    this.filter.connect(this.delay);
    this.delay.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delay);
    this.delay.connect(this.delayWet);
    this.delayWet.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
  }

  startDrone() {
    if (!this.ctx || this.droneOscs.length > 0) return;
    const now = this.ctx.currentTime;
    // Soft harmonic drone on D3 (146.83) and A3 (220.00)
    const freqs = [146.83, 220.0, 293.66];
    const gains = [0.045, 0.03, 0.015];

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(gains[idx], now);
      osc.connect(g);
      g.connect(this.filter);
      osc.start(now);
      this.droneOscs.push({ osc, gain: g });
    });
  }

  playPluck(freq) {
    if (!this.ctx || !this.isPlaying || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.075, now + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.filter);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 3.3);
    overtone.stop(now + 3.3);
  }

  scheduleNotes() {
    if (this.noteTimer) clearInterval(this.noteTimer);
    this.playPluck(this.melodyNotes[this.stepIndex % this.melodyNotes.length]);
    this.stepIndex += 1;

    this.noteTimer = setInterval(() => {
      if (!this.isPlaying || this.isMuted) return;
      const note = this.melodyNotes[this.stepIndex % this.melodyNotes.length];
      this.playPluck(note);
      this.stepIndex += 1;
    }, 1750);
  }

  async start() {
    try {
      this.initContext();
      if (!this.ctx) return false;
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      this.isPlaying = true;
      this.startDrone();
      if (!this.isMuted) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.65, now, 0.4);
        this.scheduleNotes();
      }
      return true;
    } catch {
      return false;
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    if (muted) {
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.15);
    } else {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (!this.isPlaying) {
        this.isPlaying = true;
        this.startDrone();
      }
      this.masterGain.gain.setTargetAtTime(0.65, now, 0.35);
      this.scheduleNotes();
    }
  }

  toggleMute() {
    if (!this.isPlaying && this.isMuted) {
      this.isMuted = false;
      this.start();
      return false;
    }
    const nextMuted = !this.isMuted;
    this.setMuted(nextMuted);
    return nextMuted;
  }

  stop() {
    this.isPlaying = false;
    if (this.noteTimer) {
      clearInterval(this.noteTimer);
      this.noteTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.2);
    }
  }
}

export const nikahAudio = new NikahAudioEngine();
