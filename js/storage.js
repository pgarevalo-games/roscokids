(function (global) {
  'use strict';

  const STORAGE_KEY = 'roscokids.config.v1';
  const SEEN_HISTORY_KEY = 'roscokids.seen.v1';

  const VALID_ADULT_LEVELS = ['easy', 'medium', 'hard'];

  const DEFAULT_CONFIG = {
    uiLang: 'es',
    playerCount: 2,
    players: [
      { name: '', type: 'kid', age: 6, adultLevel: 'medium' },
      { name: '', type: 'kid', age: 9, adultLevel: 'medium' }
    ],
    timePerPlayer: 240,
    includeNye: true,
    simplifyYounger: true,
    voiceOnly: true,
    cameraEnabled: true,
    micEnabled: true,
    soundEffects: true,
    voiceURI: '',
    speechRate: 1.05,
    speechPitch: 1.05
  };

  function clampNumber(value, min, max, fallback) {
    const num = Number(value);
    if (!Number.isFinite(num)) return fallback;
    return Math.min(max, Math.max(min, num));
  }

  function sanitizeConfig(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const rawPlayers = Array.isArray(src.players) ? src.players : [];
    const p1 = rawPlayers[0] && typeof rawPlayers[0] === 'object' ? rawPlayers[0] : {};
    const p2 = rawPlayers[1] && typeof rawPlayers[1] === 'object' ? rawPlayers[1] : {};

    const sanitizePlayer = (rawP, defaultAge) => ({
      name: typeof rawP.name === 'string' ? rawP.name.slice(0, 28) : '',
      type: rawP.type === 'adult' ? 'adult' : 'kid',
      age: Math.round(clampNumber(rawP.age, 4, 16, defaultAge)),
      adultLevel: VALID_ADULT_LEVELS.includes(rawP.adultLevel) ? rawP.adultLevel : 'medium'
    });

    const rawTime = Number(src.timePerPlayer);
    const sanitizedTime =
      rawTime === 0
        ? 0
        : Math.round(clampNumber(src.timePerPlayer, 150, 360, DEFAULT_CONFIG.timePerPlayer));

    return {
      uiLang: src.uiLang === 'en' ? 'en' : 'es',
      playerCount: Number(src.playerCount) === 1 ? 1 : 2,
      players: [
        sanitizePlayer(p1, DEFAULT_CONFIG.players[0].age),
        sanitizePlayer(p2, DEFAULT_CONFIG.players[1].age)
      ],
      timePerPlayer: sanitizedTime,
      includeNye: typeof src.includeNye === 'boolean' ? src.includeNye : DEFAULT_CONFIG.includeNye,
      simplifyYounger:
        typeof src.simplifyYounger === 'boolean'
          ? src.simplifyYounger
          : DEFAULT_CONFIG.simplifyYounger,
      voiceOnly: typeof src.voiceOnly === 'boolean' ? src.voiceOnly : DEFAULT_CONFIG.voiceOnly,
      cameraEnabled:
        typeof src.cameraEnabled === 'boolean' ? src.cameraEnabled : DEFAULT_CONFIG.cameraEnabled,
      micEnabled:
        typeof src.micEnabled === 'boolean' ? src.micEnabled : DEFAULT_CONFIG.micEnabled,
      soundEffects:
        typeof src.soundEffects === 'boolean' ? src.soundEffects : DEFAULT_CONFIG.soundEffects,
      voiceURI: typeof src.voiceURI === 'string' ? src.voiceURI : '',
      speechRate: Number(clampNumber(src.speechRate, 0.7, 1.3, DEFAULT_CONFIG.speechRate).toFixed(2)),
      speechPitch: Number(clampNumber(src.speechPitch, 0.7, 1.3, DEFAULT_CONFIG.speechPitch).toFixed(2))
    };
  }

  function getSafeStorage(storageObj) {
    if (storageObj) return storageObj;
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage;
      }
      if (typeof localStorage !== 'undefined' && localStorage) {
        return localStorage;
      }
    } catch (_err) {
      // Blocked by privacy settings, sandboxed iframe, or file:// origin
    }
    return null;
  }

  function loadConfig(storageObj) {
    const store = getSafeStorage(storageObj);
    if (!store) return sanitizeConfig(DEFAULT_CONFIG);
    try {
      const raw = store.getItem(STORAGE_KEY);
      if (!raw) return sanitizeConfig(DEFAULT_CONFIG);
      return sanitizeConfig(JSON.parse(raw));
    } catch (_err) {
      return sanitizeConfig(DEFAULT_CONFIG);
    }
  }

  function saveConfig(config, storageObj) {
    const clean = sanitizeConfig(config);
    const store = getSafeStorage(storageObj);
    if (!store) return clean;
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch (_err) {
      // Ignore quota / privacy mode storage errors gracefully.
    }
    return clean;
  }

  function loadSeenQuestionIds(storageObj) {
    const store = getSafeStorage(storageObj);
    if (!store) return [];
    try {
      const raw = store.getItem(SEEN_HISTORY_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
    } catch (_err) {
      return [];
    }
  }

  function recordSeenQuestionIds(newIds, storageObj) {
    const existing = loadSeenQuestionIds(storageObj);
    const merged = existing.slice();
    const seenSet = new Set(existing);
    const list = newIds instanceof Set ? Array.from(newIds) : Array.isArray(newIds) ? newIds : [];
    for (const id of list) {
      if (typeof id === 'string' && !seenSet.has(id)) {
        seenSet.add(id);
        merged.push(id);
      }
    }
    const trimmed = merged.length > 5000 ? merged.slice(merged.length - 5000) : merged;
    const store = getSafeStorage(storageObj);
    if (store) {
      try {
        store.setItem(SEEN_HISTORY_KEY, JSON.stringify(trimmed));
      } catch (_err) {
        // Ignore storage errors
      }
    }
    return trimmed;
  }

  function clearSeenQuestionIdsForBracket(bracket, storageObj) {
    const prefix = bracket + ':';
    const remaining = loadSeenQuestionIds(storageObj).filter((id) => !id.startsWith(prefix));
    const store = getSafeStorage(storageObj);
    if (store) {
      try {
        store.setItem(SEEN_HISTORY_KEY, JSON.stringify(remaining));
      } catch (_err) {
        // Ignore storage errors
      }
    }
    return remaining;
  }

  const api = {
    STORAGE_KEY,
    SEEN_HISTORY_KEY,
    DEFAULT_CONFIG,
    sanitizeConfig,
    loadConfig,
    saveConfig,
    loadSeenQuestionIds,
    recordSeenQuestionIds,
    clearSeenQuestionIdsForBracket
  };

  global.RoscoKids = global.RoscoKids || {};
  global.RoscoKids.Storage = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
