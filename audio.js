/* ==========================================================================
   Original Romantic Ambient Melody (100% Pure Web Audio API)
   Zero external audio files, zero copyright issues, never autoplays.
   ========================================================================== */

(function () {
  class RomanticMelody {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.delayNode = null;
      this.isPlaying = false;
      this.stepIndex = 0;
      this.timerId = null;

      // Gentle 4-chord romantic arpeggio sequence (Hz) — Fmaj7 -> Dm9 -> Bbmaj7 -> C6
      this.measures = [
        [174.61, 220.00, 261.63, 329.63, 349.23, 329.63, 261.63, 220.00], // Fmaj7
        [146.83, 220.00, 261.63, 329.63, 349.23, 329.63, 261.63, 220.00], // Dm9
        [116.54, 174.61, 220.00, 293.66, 349.23, 293.66, 220.00, 174.61], // Bbmaj7
        [130.81, 196.00, 220.00, 261.63, 329.63, 261.63, 220.00, 196.00]  // C6
      ];

      // Delicate upper-register melody accents
      this.melodyNotes = [
        698.46, null, 659.25, 587.33, 523.25, null, 659.25, null,
        587.33, null, 523.25, 440.00, 523.25, null, null, null,
        587.33, null, 659.25, 698.46, 659.25, null, 587.33, null,
        523.25, null, 440.00, 392.00, 440.00, null, 523.25, null
      ];
    }

    initContext() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      // Soft low-pass filter for warm music-box / felt-piano tone
      const warmthFilter = this.ctx.createBiquadFilter();
      warmthFilter.type = "lowpass";
      warmthFilter.frequency.value = 2100;

      // Subtle dreamy echo
      this.delayNode = this.ctx.createDelay();
      this.delayNode.delayTime.value = 0.36;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.28;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.22;

      this.masterGain.connect(warmthFilter);
      warmthFilter.connect(this.ctx.destination);

      warmthFilter.connect(this.delayNode);
      this.delayNode.connect(delayFeedback);
      delayFeedback.connect(this.delayNode);
      this.delayNode.connect(delayWet);
      delayWet.connect(this.ctx.destination);
    }

    playPluck(freq, duration = 1.6, peak = 0.14) {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, now);

      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2, now);

      const harmonicGain = this.ctx.createGain();
      harmonicGain.gain.value = 0.14;

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(peak, now + 0.035);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(noteGain);
      osc2.connect(harmonicGain);
      harmonicGain.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    }

    tick() {
      if (!this.isPlaying || !this.ctx) return;

      const totalSteps = 32;
      const currentStep = this.stepIndex % totalSteps;
      const measureIdx = Math.floor(currentStep / 8);
      const beatIdx = currentStep % 8;

      const arpFreq = this.measures[measureIdx][beatIdx];
      this.playPluck(arpFreq, 1.5, 0.11);

      const melodyFreq = this.melodyNotes[currentStep];
      if (melodyFreq) {
        this.playPluck(melodyFreq, 2.1, 0.085);
      }

      this.stepIndex += 1;
    }

    start() {
      this.initContext();
      if (!this.ctx) return false;

      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.55, now + 0.8);

      if (!this.isPlaying) {
        this.isPlaying = true;
        this.tick();
        this.timerId = window.setInterval(() => this.tick(), 460);
      }
      return true;
    }

    stop() {
      this.isPlaying = false;
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      }
    }

    toggle() {
      if (this.isPlaying) {
        this.stop();
        return false;
      }
      return this.start();
    }
  }

  window.romanticMelody = new RomanticMelody();
})();
