(function (global) {
  'use strict';

  const STORAGE_KEY = 'roscokids.config.v1';
  const SEEN_HISTORY_KEY = 'roscokids.seen.v1';
  const RECORDS_KEY = 'roscokids.records.v1';
  const SHARED_LANG_KEY = 'pgarevalo_games_lang';

  const VALID_ADULT_LEVELS = ['easy', 'medium', 'hard'];

  const DEFAULT_CONFIG = {
    uiLang: 'es',
    playerCount: 2,
    players: [
      { name: '', type: 'kid', age: 6, adultLevel: 'medium' },
      { name: '', type: 'kid', age: 9, adultLevel: 'medium' }
    ],
    timePerPlayer: 240,
    perPlayerTimeEnabled: false,
    playerTimes: [240, 240],
    includeNye: true,
    simplifyYounger: true,
    voiceOnly: true,
    cameraEnabled: true,
    micEnabled: true,
    soundEffects: true,
    voiceURI: '',
    voiceURIEn: '',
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

    const sanitizeTimeValue = (val, fallback) => {
      const n = Number(val);
      if (n === 0) return 0;
      return Math.round(clampNumber(val, 150, 360, fallback));
    };

    const sanitizedTime = sanitizeTimeValue(src.timePerPlayer, DEFAULT_CONFIG.timePerPlayer);
    const rawPlayerTimes = Array.isArray(src.playerTimes) ? src.playerTimes : [];
    const sanitizedPlayerTimes = [
      sanitizeTimeValue(rawPlayerTimes[0], sanitizedTime),
      sanitizeTimeValue(rawPlayerTimes[1], sanitizedTime)
    ];

    return {
      uiLang: src.uiLang === 'en' ? 'en' : 'es',
      playerCount: Number(src.playerCount) === 1 ? 1 : 2,
      players: [
        sanitizePlayer(p1, DEFAULT_CONFIG.players[0].age),
        sanitizePlayer(p2, DEFAULT_CONFIG.players[1].age)
      ],
      timePerPlayer: sanitizedTime,
      perPlayerTimeEnabled: Boolean(src.perPlayerTimeEnabled),
      playerTimes: sanitizedPlayerTimes,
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
      voiceURIEn: typeof src.voiceURIEn === 'string' ? src.voiceURIEn : '',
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

  function detectSharedLang(store) {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        const param = new URLSearchParams(window.location.search).get('lang');
        if (param === 'es' || param === 'en') {
          if (store) {
            try {
              store.setItem(SHARED_LANG_KEY, param);
            } catch (_e) {}
          }
          return param;
        }
      }
    } catch (_err) {}
    if (store) {
      try {
        const shared = store.getItem(SHARED_LANG_KEY);
        if (shared === 'es' || shared === 'en') return shared;
      } catch (_err) {}
    }
    return null;
  }

  function loadConfig(storageObj) {
    const store = getSafeStorage(storageObj);
    const sharedLang = detectSharedLang(store);
    if (!store) {
      return sanitizeConfig(sharedLang ? { uiLang: sharedLang } : DEFAULT_CONFIG);
    }
    try {
      const raw = store.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      if (sharedLang) parsed.uiLang = sharedLang;
      return sanitizeConfig(parsed);
    } catch (_err) {
      return sanitizeConfig(sharedLang ? { uiLang: sharedLang } : DEFAULT_CONFIG);
    }
  }

  function saveConfig(config, storageObj) {
    const clean = sanitizeConfig(config);
    const store = getSafeStorage(storageObj);
    if (!store) return clean;
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(clean));
      store.setItem(SHARED_LANG_KEY, clean.uiLang);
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

  function clearSeenQuestionIdsForBracket(bracket, storageObj, lang) {
    const prefix = lang === 'en' ? 'en:' + bracket + ':' : bracket + ':';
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

  function loadRecords(storageObj) {
    const store = getSafeStorage(storageObj);
    if (!store) return {};
    try {
      const raw = store.getItem(RECORDS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (_err) {
      return {};
    }
  }

  function isBetterRecord(candidate, existing) {
    if (!existing) return true;
    const candRatio = candidate.correct / Math.max(1, candidate.total);
    const prevRatio = existing.correct / Math.max(1, existing.total);
    if (candRatio > prevRatio + 1e-9) return true;
    if (candRatio < prevRatio - 1e-9) return false;
    if (candidate.correct !== existing.correct) return candidate.correct > existing.correct;
    if (candidate.wrong !== existing.wrong) return candidate.wrong < existing.wrong;
    const candTime = typeof candidate.remainingTime === 'number' ? candidate.remainingTime : -1;
    const prevTime = typeof existing.remainingTime === 'number' ? existing.remainingTime : -1;
    return candTime > prevTime;
  }

  function checkAndSaveRecord(player, stats, storageObj, lang) {
    const records = loadRecords(storageObj);
    const resolvedLang = (lang || (player && player.lang) || 'es') === 'en' ? 'en' : 'es';
    const bracket = player && player.bracket ? player.bracket : 'unknown';
    const recordKey = resolvedLang === 'en' ? 'en:' + bracket : bracket;
    const existing = records[recordKey] || null;
    const candidate = {
      playerName: player.name,
      correct: stats.correct,
      total: stats.total,
      completionPct: stats.completionPct,
      wrong: stats.wrong,
      remainingTime: player.remainingTime === null ? null : Math.ceil(player.remainingTime),
      date: new Date().toISOString().slice(0, 10)
    };

    if (stats.correct > 0 && isBetterRecord(candidate, existing)) {
      records[recordKey] = candidate;
      const store = getSafeStorage(storageObj);
      if (store) {
        try {
          store.setItem(RECORDS_KEY, JSON.stringify(records));
        } catch (_err) {}
      }
      return { isNewRecord: true, record: candidate, previousBest: existing };
    }

    return { isNewRecord: false, record: existing || candidate, previousBest: existing };
  }

  const api = {
    STORAGE_KEY,
    SEEN_HISTORY_KEY,
    RECORDS_KEY,
    SHARED_LANG_KEY,
    DEFAULT_CONFIG,
    sanitizeConfig,
    loadConfig,
    saveConfig,
    loadSeenQuestionIds,
    recordSeenQuestionIds,
    clearSeenQuestionIdsForBracket,
    loadRecords,
    checkAndSaveRecord
  };

  global.RoscoKids = global.RoscoKids || {};
  global.RoscoKids.Storage = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
