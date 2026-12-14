/**
 * Soft royalty-free Tanpura / Sitar-inspired ambient drone synthesized via Web Audio API.
 * Never autoplays; starts only on explicit user interaction ("Open Invitation" or Music toggle).
 */
class RoyalAudioDrone {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.nodes = [];
    this.lfo = null;
    this.audioEl = null;
    this.playing = false;
  }

  _initWebAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    master.connect(this.ctx.destination);
    this.masterGain = master;

    // Warm low-pass filter for velvety acoustic resonance
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(760, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.4, this.ctx.currentTime);
    filter.connect(master);

    // Subtle breathing LFO on filter cutoff for living tanpura shimmer
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(0.18, this.ctx.currentTime);
    lfoGain.gain.setValueAtTime(190, this.ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    this.lfo = lfo;

    // Sa - Pa - Sa - Ga (D3, A3, D4, F#4) gentle drone harmonics
    const voices = [
      { freq: 146.83, type: 'sine', gain: 0.22, detune: 0 },
      { freq: 220.0, type: 'triangle', gain: 0.11, detune: 2 },
      { freq: 293.66, type: 'sine', gain: 0.13, detune: -2 },
      { freq: 369.99, type: 'sine', gain: 0.045, detune: 3 },
      { freq: 440.0, type: 'sine', gain: 0.035, detune: -3 },
    ];

    this.nodes = voices.map((v) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, this.ctx.currentTime);
      osc.detune.setValueAtTime(v.detune, this.ctx.currentTime);
      g.gain.setValueAtTime(v.gain, this.ctx.currentTime);
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return osc;
    });

    return true;
  }

  async start(customTrackUrl = null) {
    if (this.playing) return true;

    if (customTrackUrl) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(customTrackUrl);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.35;
        }
        await this.audioEl.play();
        this.playing = true;
        return true;
      } catch {
        // Fall through to synthesized drone if custom file is missing/blocked
      }
    }

    try {
      const ok = this._initWebAudio();
      if (!ok || !this.masterGain) return false;
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.14, now + 1.4);
      this.playing = true;
      return true;
    } catch {
      return false;
    }
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;

    if (this.audioEl) {
      this.audioEl.pause();
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      setTimeout(() => {
        if (!this.playing) {
          this.nodes.forEach((osc) => {
            try {
              osc.stop();
              osc.disconnect();
            } catch {
              // ignore
            }
          });
          if (this.lfo) {
            try {
              this.lfo.stop();
              this.lfo.disconnect();
            } catch {
              // ignore
            }
          }
          this.nodes = [];
          this.lfo = null;
        }
      }, 560);
    }
  }

  isPlaying() {
    return this.playing;
  }
}

export const royalAudio = new RoyalAudioDrone();
