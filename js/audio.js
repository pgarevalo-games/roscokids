(function (global) {
  'use strict';

  function createSoundEngine() {
    let ctx = null;
    let enabled = true;

    function ensureContext() {
      if (!enabled) return null;
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) {
        try {
          ctx = new AudioCtx();
        } catch (_err) {
          return null;
        }
      }
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        try {
          const p = ctx.resume();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (_err) {
          // Ignore resume errors
        }
      }
      return ctx;
    }

    function playTone(freq, startOffset, duration, opts) {
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      try {
        const options = opts || {};
        const type = options.type || 'sine';
        const volume = typeof options.volume === 'number' ? options.volume : 0.16;
        const endFreq = typeof options.endFreq === 'number' ? options.endFreq : freq;

        const now = audioCtx.currentTime + startOffset;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq !== freq) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
        }

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.02, duration * 0.25));
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_err) {
        // Ignore Web Audio playback errors so gameplay is never interrupted
      }
    }

    return {
      setEnabled(value) {
        enabled = Boolean(value);
      },
      isEnabled() {
        return enabled;
      },
      unlock() {
        ensureContext();
      },
      playTurnChime() {
        playTone(523.25, 0, 0.14, { type: 'triangle', volume: 0.14 });
        playTone(783.99, 0.11, 0.24, { type: 'sine', volume: 0.16 });
      },
      playCorrect() {
        playTone(523.25, 0.0, 0.11, { type: 'triangle', volume: 0.15 });
        playTone(659.25, 0.08, 0.11, { type: 'triangle', volume: 0.15 });
        playTone(783.99, 0.16, 0.13, { type: 'triangle', volume: 0.16 });
        playTone(1046.5, 0.24, 0.24, { type: 'sine', volume: 0.17 });
      },
      playWrong() {
        playTone(311.13, 0.0, 0.18, { type: 'triangle', volume: 0.16, endFreq: 277.18 });
        playTone(233.08, 0.16, 0.28, { type: 'sine', volume: 0.18, endFreq: 196.0 });
      },
      playPasapalabra() {
        playTone(587.33, 0.0, 0.12, { type: 'sine', volume: 0.13, endFreq: 493.88 });
        playTone(440.0, 0.1, 0.16, { type: 'triangle', volume: 0.13, endFreq: 523.25 });
      },
      playTick() {
        playTone(880, 0, 0.045, { type: 'sine', volume: 0.07 });
      },
      playTimeout() {
        playTone(392.0, 0.0, 0.16, { type: 'sawtooth', volume: 0.1 });
        playTone(349.23, 0.18, 0.16, { type: 'sawtooth', volume: 0.1 });
        playTone(261.63, 0.36, 0.42, { type: 'triangle', volume: 0.16, endFreq: 196.0 });
      },
      playVictory() {
        const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
        const offsets = [0.0, 0.1, 0.2, 0.32, 0.48, 0.58];
        const durs = [0.12, 0.12, 0.14, 0.18, 0.12, 0.42];
        notes.forEach((n, i) => {
          playTone(n, offsets[i], durs[i], { type: 'triangle', volume: 0.16 });
        });
      }
    };
  }

  const api = { createSoundEngine };

  global.RoscoKids = global.RoscoKids || {};
  global.RoscoKids.Audio = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
