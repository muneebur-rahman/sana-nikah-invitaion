/**
 * Soft Instrumental Background Music Engine (Web Audio API)
 * Generates a delicate, soothing acoustic harp/santoor-inspired melody
 * with procedural warm reverb. Strictly starts only after user interaction.
 */

class LuxuryAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.schedulerId = null;
    this.stepIndex = 0;

    // Gentle D-minor / Hijaz-touched peaceful progression (in Hz)
    // Soft, contemplative notes evocative of calm wedding evenings
    this.melody = [
      293.66, // D4
      349.23, // F4
      440.0,  // A4
      523.25, // C5
      440.0,  // A4
      392.0,  // G4
      349.23, // F4
      329.63, // E4
      293.66, // D4
      440.0,  // A4
      587.33, // D5
      523.25, // C5
      440.0,  // A4
      392.0,  // G4
      349.23, // F4
      329.63, // E4
    ];

    this.bassNotes = [146.83, 146.83, 116.54, 130.81]; // D3, D3, Bb2, C3
  }

  _initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.isMuted ? 0 : 0.22;
    this.masterGain.connect(this.ctx.destination);

    // Create a subtle stereo impulse response for warm hall ambience
    this.reverbNode = this.ctx.createConvolver();
    const rate = this.ctx.sampleRate;
    const length = rate * 2.4;
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.8) * 0.35;
      }
    }
    this.reverbNode.buffer = impulse;

    const wetGain = this.ctx.createGain();
    wetGain.gain.value = 0.42;
    this.reverbNode.connect(wetGain);
    wetGain.connect(this.masterGain);
  }

  _playPluck(freq, duration = 2.6, volume = 0.14) {
    if (!this.ctx || !this.isPlaying || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const oscOver = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    oscOver.type = 'sine';
    oscOver.frequency.setValueAtTime(freq * 2, now);

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(0.18, now);
    overGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.45);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    oscOver.connect(overGain);
    overGain.connect(filter);

    filter.connect(gain);
    gain.connect(this.masterGain);
    if (this.reverbNode) {
      gain.connect(this.reverbNode);
    }

    osc.start(now);
    oscOver.start(now);
    osc.stop(now + duration + 0.05);
    oscOver.stop(now + duration + 0.05);
  }

  async start() {
    this._initContext();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        return false;
      }
    }
    if (this.isPlaying) return true;

    this.isPlaying = true;
    this.isMuted = false;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0.22, this.ctx.currentTime, 0.25);
    }

    const tick = () => {
      if (!this.isPlaying) return;
      const note = this.melody[this.stepIndex % this.melody.length];
      this._playPluck(note, 2.8, 0.13);

      // Gentle warm drone bass every 4 beats
      if (this.stepIndex % 4 === 0) {
        const bassIdx = Math.floor(this.stepIndex / 4) % this.bassNotes.length;
        this._playPluck(this.bassNotes[bassIdx], 4.2, 0.09);
      }
      this.stepIndex += 1;
    };

    tick();
    this.schedulerId = window.setInterval(tick, 1050);
    return true;
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;
    const target = muted ? 0 : 0.22;
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.18);
  }

  async toggleMute() {
    if (!this.isPlaying) {
      await this.start();
      return false; // unmuted
    }
    const nextMuted = !this.isMuted;
    this.setMuted(nextMuted);
    return nextMuted;
  }
}

export const audioEngine = new LuxuryAudioEngine();
