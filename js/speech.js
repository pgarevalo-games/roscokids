(function (global) {
  'use strict';

  function createSpeechController(callbacks) {
    const cb = callbacks || {};
    let synth = null;
    let RecognitionCtor = null;
    try {
      synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
    } catch (_err) {
      synth = null;
    }
    try {
      RecognitionCtor =
        typeof window !== 'undefined'
          ? window.SpeechRecognition || window.webkitSpeechRecognition || null
          : null;
    } catch (_err) {
      RecognitionCtor = null;
    }

    let speechGen = 0;
    let isSpeaking = false;
    let activeUtterance = null;
    let speakDelayTimer = null;
    let speakSafetyTimer = null;
    let activeSpeakResolve = null;

    let recognition = null;
    let micDesired = false;
    let micRunning = false;
    let micPermissionBlocked = false;
    let restartTimer = null;
    let consecutiveErrors = 0;

    let settings = {
      voiceURI: '',
      rate: 0.95,
      pitch: 1.05
    };

    function getAllVoices() {
      if (!synth || typeof synth.getVoices !== 'function') return [];
      try {
        const raw = synth.getVoices();
        return raw ? Array.from(raw) : [];
      } catch (_err) {
        return [];
      }
    }

    function getSpanishVoices() {
      const voices = getAllVoices();
      const spanish = voices.filter((v) => v && typeof v.lang === 'string' && v.lang.toLowerCase().startsWith('es'));
      spanish.sort((a, b) => {
        const aES = a.lang.toLowerCase() === 'es-es' ? 0 : 1;
        const bES = b.lang.toLowerCase() === 'es-es' ? 0 : 1;
        if (aES !== bES) return aES - bES;
        return String(a.name || '').localeCompare(String(b.name || ''));
      });
      return spanish;
    }

    function resolveVoice() {
      const voices = getAllVoices();
      if (settings.voiceURI) {
        const exact = voices.find((v) => v && v.voiceURI === settings.voiceURI);
        if (exact) return exact;
      }
      const spanish = getSpanishVoices();
      if (spanish.length > 0) return spanish[0];
      return null;
    }

    try {
      if (synth && typeof synth.addEventListener === 'function') {
        synth.addEventListener('voiceschanged', () => {
          if (cb.onVoicesChanged) cb.onVoicesChanged(getSpanishVoices());
        });
      } else if (synth) {
        synth.onvoiceschanged = () => {
          if (cb.onVoicesChanged) cb.onVoicesChanged(getSpanishVoices());
        };
      }
    } catch (_err) {
      // Ignore voice-change listener errors in restricted WebViews
    }

    function clearSpeakTimers() {
      if (speakDelayTimer) {
        clearTimeout(speakDelayTimer);
        speakDelayTimer = null;
      }
      if (speakSafetyTimer) {
        clearTimeout(speakSafetyTimer);
        speakSafetyTimer = null;
      }
    }

    function notifyMicState(state, detail) {
      if (cb.onMicState) cb.onMicState(state, detail || '');
    }

    function abortRecognitionNow() {
      if (restartTimer) {
        clearTimeout(restartTimer);
        restartTimer = null;
      }
      if (recognition) {
        const rec = recognition;
        recognition = null;
        micRunning = false;
        try {
          rec.onresult = null;
          rec.onerror = null;
          rec.onend = null;
          rec.onstart = null;
          rec.abort();
        } catch (_err) {
          // Ignore abort errors
        }
      } else {
        micRunning = false;
      }
    }

    function cancelSpeech() {
      speechGen++;
      clearSpeakTimers();
      isSpeaking = false;
      activeUtterance = null;
      if (synth) {
        try {
          synth.cancel();
        } catch (_err) {
          // Ignore cancel errors
        }
      }
      if (activeSpeakResolve) {
        const resolve = activeSpeakResolve;
        activeSpeakResolve = null;
        resolve({ completed: false, cancelled: true });
      }
      if (cb.onSpeakingChange) cb.onSpeakingChange(false);
    }

    function speak(text, overrideOpts) {
      // Always stop recognition first so the app never transcribes its own voice
      abortRecognitionNow();
      if (micDesired) {
        notifyMicState('muted_for_tts');
      }

      cancelSpeech();

      if (!synth || !text) {
        return Promise.resolve({ completed: false, cancelled: false, unsupported: !synth });
      }

      const myGen = ++speechGen;
      const opts = overrideOpts || {};
      const rate = typeof opts.rate === 'number' ? opts.rate : settings.rate;
      const pitch = typeof opts.pitch === 'number' ? opts.pitch : settings.pitch;

      return new Promise((resolve) => {
        activeSpeakResolve = resolve;
        isSpeaking = true;
        if (cb.onSpeakingChange) cb.onSpeakingChange(true);

        const finish = (payload) => {
          if (myGen !== speechGen) return;
          clearSpeakTimers();
          isSpeaking = false;
          activeUtterance = null;
          const res = activeSpeakResolve;
          activeSpeakResolve = null;
          if (cb.onSpeakingChange) cb.onSpeakingChange(false);
          if (res) res(payload);
        };

        // Short 45ms delay avoids Chromium bug where cancel() silently swallows immediate speak()
        speakDelayTimer = setTimeout(() => {
          if (myGen !== speechGen) return;
          try {
            const utterance = new SpeechSynthesisUtterance(text);
            const chosenVoice = resolveVoice();
            if (chosenVoice) {
              utterance.voice = chosenVoice;
              utterance.lang = chosenVoice.lang || 'es-ES';
            } else {
              utterance.lang = 'es-ES';
            }
            utterance.rate = Math.min(1.5, Math.max(0.6, rate));
            utterance.pitch = Math.min(1.5, Math.max(0.6, pitch));
            utterance.volume = 1.0;

            activeUtterance = utterance;

            utterance.onend = () => finish({ completed: true, cancelled: false });
            utterance.onerror = (ev) => {
              const errCode = ev && ev.error ? ev.error : 'error';
              finish({
                completed: false,
                cancelled: errCode === 'canceled' || errCode === 'interrupted',
                error: errCode
              });
            };

            // Safety timeout in case a browser drops onend silently
            const estimatedMs = Math.max(4500, Math.round((text.length * 105) / Math.max(0.6, rate)) + 3000);
            speakSafetyTimer = setTimeout(() => {
              finish({ completed: true, cancelled: false, timedOutGuard: true });
            }, estimatedMs);

            synth.speak(utterance);
          } catch (err) {
            finish({ completed: false, cancelled: false, error: String(err) });
          }
        }, 45);
      });
    }

    function startRecognitionInstance() {
      if (!RecognitionCtor) {
        notifyMicState('unsupported');
        return;
      }
      if (!micDesired || isSpeaking || micPermissionBlocked) {
        return;
      }
      if (micRunning && recognition) {
        return;
      }

      abortRecognitionNow();

      try {
        const rec = new RecognitionCtor();
        rec.lang = 'es-ES';
        rec.continuous = false;
        rec.interimResults = true;
        rec.maxAlternatives = 3;

        recognition = rec;

        rec.onstart = () => {
          if (recognition !== rec) return;
          micRunning = true;
          consecutiveErrors = 0;
          notifyMicState('listening');
        };

        rec.onresult = (event) => {
          if (recognition !== rec || isSpeaking || !micDesired) return;
          let interim = '';
          let finalText = '';
          const alternatives = [];

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            if (!res || !res[0]) continue;
            if (res.isFinal) {
              finalText += (finalText ? ' ' : '') + res[0].transcript;
              for (let k = 0; k < res.length; k++) {
                if (res[k] && res[k].transcript) {
                  alternatives.push(res[k].transcript.trim());
                }
              }
            } else {
              interim += (interim ? ' ' : '') + res[0].transcript;
            }
          }

          if (interim && cb.onInterimTranscript) {
            cb.onInterimTranscript(interim.trim());
          }
          if (finalText.trim() && cb.onFinalTranscript) {
            const uniqueAlts = Array.from(new Set([finalText.trim()].concat(alternatives).filter(Boolean)));
            cb.onFinalTranscript(finalText.trim(), uniqueAlts);
          }
        };

        rec.onerror = (event) => {
          if (recognition !== rec) return;
          const code = event && event.error ? event.error : 'unknown';
          if (code === 'not-allowed' || code === 'service-not-allowed') {
            micPermissionBlocked = true;
            micDesired = false;
            abortRecognitionNow();
            notifyMicState('denied', code);
            return;
          }
          if (code === 'audio-capture') {
            consecutiveErrors++;
            notifyMicState('error', code);
            return;
          }
          if (code === 'no-speech' || code === 'aborted') {
            // Expected during quiet thinking; onend will restart cleanly
            return;
          }
          consecutiveErrors++;
          notifyMicState('error', code);
        };

        rec.onend = () => {
          if (recognition !== rec) return;
          recognition = null;
          micRunning = false;

          if (micDesired && !isSpeaking && !micPermissionBlocked && consecutiveErrors < 4) {
            const delay = consecutiveErrors > 0 ? 500 * consecutiveErrors : 160;
            restartTimer = setTimeout(() => {
              startRecognitionInstance();
            }, delay);
          } else if (!micDesired && !micPermissionBlocked) {
            notifyMicState('paused');
          }
        };

        rec.start();
      } catch (_err) {
        recognition = null;
        micRunning = false;
        consecutiveErrors++;
        if (micDesired && !isSpeaking && consecutiveErrors < 3) {
          restartTimer = setTimeout(() => startRecognitionInstance(), 400);
        }
      }
    }

    function startListening() {
      if (!RecognitionCtor) {
        notifyMicState('unsupported');
        return false;
      }
      micPermissionBlocked = false;
      consecutiveErrors = 0;
      micDesired = true;
      if (isSpeaking) {
        notifyMicState('muted_for_tts');
        return true;
      }
      startRecognitionInstance();
      return true;
    }

    function stopListening() {
      micDesired = false;
      abortRecognitionNow();
      if (!RecognitionCtor) {
        notifyMicState('unsupported');
      } else if (!micPermissionBlocked) {
        notifyMicState('paused');
      }
    }

    function updateSettings(newSettings) {
      if (!newSettings) return;
      if (typeof newSettings.voiceURI === 'string') settings.voiceURI = newSettings.voiceURI;
      if (typeof newSettings.rate === 'number') settings.rate = newSettings.rate;
      if (typeof newSettings.pitch === 'number') settings.pitch = newSettings.pitch;
    }

    function stopAll() {
      stopListening();
      cancelSpeech();
    }

    return {
      isTtsSupported: Boolean(synth),
      isAsrSupported: Boolean(RecognitionCtor),
      getSpanishVoices,
      updateSettings,
      speak,
      cancelSpeech,
      startListening,
      stopListening,
      stopAll,
      getIsSpeaking: () => isSpeaking
    };
  }

  const api = { createSpeechController };

  global.RoscoKids = global.RoscoKids || {};
  global.RoscoKids.Speech = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
