(function (global) {
  'use strict';

  const LEADING_FILLERS = [
    'la respuesta es',
    'mi respuesta es',
    'yo creo que es',
    'creo que es',
    'yo digo que es',
    'digo que es',
    'puede ser',
    'podria ser',
    'tiene que ser',
    'yo digo',
    'digo',
    'a ver',
    'pues',
    'bueno',
    'entonces',
    'es',
    'son',
    'eh',
    'emm',
    'mmm',
    'um'
  ];

  const LEADING_ARTICLES = ['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas'];

  const PASS_CONTAINED_PHRASES = [
    'paso turno',
    'pasar turno',
    'paso letra',
    'pasar letra',
    'pasa letra',
    'siguiente letra',
    'siguiente palabra',
    'la siguiente',
    'no me la se',
    'no lo se',
    'no la se',
    'no se',
    'ni idea'
  ];

  // Treated as pass when said on their own (or with simple hesitation fillers like "eh", "pues", "mmm")
  const PASS_STANDALONE_WORDS = ['paso', 'pasar', 'siguiente', 'saltar', 'salta'];

  const REPLAY_CONTAINED_PHRASES = [
    'repetir pregunta',
    'repetir pista',
    'repetir audio',
    'repetir la pregunta',
    'repetir la pista',
    'repiteme la pista',
    'repiteme la pregunta',
    'puedes repetir',
    'otra vez',
    'de nuevo',
    'no he oido',
    'no lo he oido',
    'no te he oido',
    'no escuche',
    'no te escuche'
  ];

  const REPLAY_STANDALONE_WORDS = ['repetir', 'repite', 'repiteme'];

  /**
   * Normalizes Spanish text:
   * - lowercase
   * - strips acute/grave/circumflex/diaeresis accents while keeping 'ñ' intact
   * - removes punctuation and collapses whitespace
   */
  function normalizeText(input, options) {
    const foldNye = Boolean(options && options.foldNye);
    if (typeof input !== 'string') return '';
    let s = input.toLowerCase().trim();
    // Preserve ñ across NFD decomposition via sentinel
    s = s.replace(/ñ/g, '\u0001');
    s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    s = s.replace(/\u0001/g, foldNye ? 'n' : 'ñ');
    // Keep letters, ñ, digits, and spaces
    s = s.replace(/[^a-z0-9ñ\s]/g, ' ');
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  }

  /**
   * Maps initial letters to Spanish phonetic equivalence groups so fuzzy
   * matching accepts kid/ASR phonetic swaps (b/v, c/s/z, g/j, k/c/q, y/ll, silent h)
   * without falsely matching unrelated starting letters (e.g. "pato" vs "gato").
   */
  function spanishPhoneticInitial(word) {
    if (!word) return '';
    let w = word;
    if (w.startsWith('h') && w.length > 1) {
      w = w.slice(1);
    }
    if (w.startsWith('ll')) return 'y';
    if (w.startsWith('qu')) return 'k';
    if (w.startsWith('ch')) return 'ch';
    const c = w[0];
    if (c === 'b' || c === 'v') return 'b';
    if (c === 'c' || c === 'z' || c === 's') return 's_c';
    if (c === 'k' || c === 'q') return 'k';
    if (c === 'g' || c === 'j') return 'g_j';
    if (c === 'y' || c === 'i') return 'y';
    return c;
  }

  function initialsCompatible(spokenWord, targetWord) {
    if (!spokenWord || !targetWord) return false;
    if (spokenWord[0] === targetWord[0]) return true;
    const pSpoken = spanishPhoneticInitial(spokenWord);
    const pTarget = spanishPhoneticInitial(targetWord);
    if (pSpoken === pTarget) return true;
    // Allow c <-> k/q (hard c like casa/kasa)
    if (
      (spokenWord[0] === 'c' && (targetWord[0] === 'k' || targetWord[0] === 'q')) ||
      (targetWord[0] === 'c' && (spokenWord[0] === 'k' || spokenWord[0] === 'q'))
    ) {
      return true;
    }
    // Allow silent h difference (helado vs elado)
    if (
      (targetWord[0] === 'h' && targetWord.length > 1 && spokenWord[0] === targetWord[1]) ||
      (spokenWord[0] === 'h' && spokenWord.length > 1 && targetWord[0] === spokenWord[1])
    ) {
      return true;
    }
    return false;
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;

    const prev = new Array(b.length + 1);
    const curr = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;

    for (let i = 1; i <= a.length; i++) {
      curr[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
    }
    return prev[b.length];
  }

  function stripFillersAndArticles(normalized) {
    let text = normalized;
    let changed = true;
    let guard = 0;
    while (changed && guard < 6) {
      changed = false;
      guard++;
      for (const filler of LEADING_FILLERS) {
        if (text.startsWith(filler + ' ')) {
          text = text.slice(filler.length + 1).trim();
          changed = true;
          break;
        }
      }
      if (!changed) {
        for (const art of LEADING_ARTICLES) {
          if (text.startsWith(art + ' ')) {
            text = text.slice(art.length + 1).trim();
            changed = true;
            break;
          }
        }
      }
    }
    return text;
  }

  function stripSimplePlural(word) {
    if (word.length <= 3) return word;
    if (word.endsWith('ces') && word.length > 4) return word.slice(0, -3) + 'z';
    if (word.endsWith('es') && word.length > 4 && /[lnrdzsj]$/.test(word.slice(0, -2))) {
      return word.slice(0, -2);
    }
    if (word.endsWith('s') && !word.endsWith('ss')) {
      return word.slice(0, -1);
    }
    return word;
  }

  function isPassPhrase(transcript) {
    const norm = normalizeText(transcript);
    if (!norm) return false;

    const stripped = stripFillersAndArticles(norm);

    for (const phrase of PASS_CONTAINED_PHRASES) {
      if (norm === phrase || containsWholePhrase(norm, phrase)) {
        return true;
      }
    }

    for (const word of PASS_STANDALONE_WORDS) {
      if (norm === word || stripped === word) {
        return true;
      }
    }

    return false;
  }

  function isReplayPhrase(transcript) {
    const norm = normalizeText(transcript);
    if (!norm) return false;

    const stripped = stripFillersAndArticles(norm);

    for (const phrase of REPLAY_CONTAINED_PHRASES) {
      if (norm === phrase || containsWholePhrase(norm, phrase)) {
        return true;
      }
    }

    for (const word of REPLAY_STANDALONE_WORDS) {
      if (norm === word || stripped === word) {
        return true;
      }
    }

    return false;
  }

  function containsWholePhrase(haystack, needle) {
    if (!haystack || !needle) return false;
    return (' ' + haystack + ' ').includes(' ' + needle + ' ');
  }

  function buildCandidateSegments(normFull, normStripped) {
    const set = new Set();
    if (normFull) set.add(normFull);
    if (normStripped) set.add(normStripped);

    const words = normStripped ? normStripped.split(' ').filter(Boolean) : [];
    for (const w of words) {
      set.add(w);
    }
    // Add adjacent bigrams and trigrams for multi-word answers
    for (let i = 0; i < words.length - 1; i++) {
      set.add(words[i] + ' ' + words[i + 1]);
      if (i < words.length - 2) {
        set.add(words[i] + ' ' + words[i + 1] + ' ' + words[i + 2]);
      }
    }
    return Array.from(set);
  }

  function matchesTarget(segments, targetRaw, question, playerOpts) {
    const target = normalizeText(targetRaw);
    if (!target) return null;

    const targetSing = stripSimplePlural(target);
    const isStartsClue = question && question.matchType === 'starts';
    const isAdult = Boolean(playerOpts && playerOpts.isAdult);
    const playerAge = playerOpts && typeof playerOpts.age === 'number' ? playerOpts.age : null;
    const isYounger = !isAdult && playerAge !== null && playerAge <= 7;

    // 1. Exact or whole-phrase containment
    for (const seg of segments) {
      if (seg === target) {
        return { matched: true, reason: 'exact', matchedTerm: targetRaw };
      }
      if (containsWholePhrase(seg, target)) {
        return { matched: true, reason: 'contains', matchedTerm: targetRaw };
      }
      if (seg.length >= 3 && stripSimplePlural(seg) === targetSing) {
        return { matched: true, reason: 'plural', matchedTerm: targetRaw };
      }
    }

    // 2. Fuzzy matching for pronunciation / ASR tolerance
    const targetFolded = normalizeText(targetRaw, { foldNye: true });
    let maxDist = 0;
    if (target.length >= 4 && target.length <= 5) {
      maxDist = 1;
    } else if (target.length >= 6 && target.length <= 9) {
      maxDist = isYounger ? 2 : 1;
    } else if (target.length >= 10) {
      maxDist = 2;
    }

    if (maxDist === 0) return null;

    for (const seg of segments) {
      // Skip segments drastically different in length or multi-word mismatch
      const targetWords = target.split(' ').length;
      const segWords = seg.split(' ').length;
      if (Math.abs(segWords - targetWords) > 1) continue;
      if (Math.abs(seg.length - target.length) > maxDist) continue;

      if (isStartsClue && !initialsCompatible(seg, target)) {
        continue;
      }

      const dist = levenshtein(seg, target);
      if (dist <= maxDist) {
        const similarity = 1 - dist / Math.max(seg.length, target.length);
        if (similarity >= 0.72) {
          return { matched: true, reason: 'fuzzy', matchedTerm: targetRaw, distance: dist };
        }
      }

      // Allow ñ/n fold only on words of length >= 5 (keeps short words like año safe)
      if (target.length >= 5) {
        const segFolded = normalizeText(seg, { foldNye: true });
        const foldedDist = levenshtein(segFolded, targetFolded);
        if (foldedDist <= Math.min(1, maxDist)) {
          return { matched: true, reason: 'fuzzy', matchedTerm: targetRaw, distance: foldedDist };
        }
      }
    }

    return null;
  }

  /**
   * Evaluates a spoken transcript against the active question.
   * Returns: { outcome: 'empty' | 'replay' | 'pass' | 'correct' | 'wrong', normalized, reason?, matchedTerm? }
   */
  function evaluateAnswer(transcript, question, options) {
    const normFull = normalizeText(transcript);
    if (!normFull) {
      return { outcome: 'empty', normalized: '' };
    }

    const normStripped = stripFillersAndArticles(normFull);
    const expectedNorm = question && question.answer ? normalizeText(question.answer) : '';
    const isExactExpected = Boolean(expectedNorm && (normFull === expectedNorm || normStripped === expectedNorm));

    // Voice replay command ("repetir", "otra vez", "no he oído")
    if (!isExactExpected && isReplayPhrase(normFull)) {
      return { outcome: 'replay', normalized: normFull, reason: 'keyword' };
    }

    // Never treat the exact expected answer as a pass if a custom question uses one of those words
    if (!isExactExpected && isPassPhrase(normFull)) {
      return { outcome: 'pass', normalized: normFull, reason: 'keyword' };
    }

    if (!question || !question.answer) {
      return { outcome: 'wrong', normalized: normFull };
    }

    const segments = buildCandidateSegments(normFull, normStripped);
    const playerOpts = {
      age: options && typeof options.age === 'number' ? options.age : null,
      isAdult: Boolean(options && options.isAdult)
    };

    const targets = [question.answer].concat(Array.isArray(question.aliases) ? question.aliases : []);
    for (const target of targets) {
      const hit = matchesTarget(segments, target, question, playerOpts);
      if (hit && hit.matched) {
        return {
          outcome: 'correct',
          normalized: normFull,
          reason: hit.reason,
          matchedTerm: hit.matchedTerm
        };
      }
    }

    return { outcome: 'wrong', normalized: normFull, reason: 'mismatch' };
  }

  const api = {
    normalizeText,
    stripFillersAndArticles,
    levenshtein,
    isPassPhrase,
    isReplayPhrase,
    evaluateAnswer,
    initialsCompatible
  };

  global.RoscoKids = global.RoscoKids || {};
  global.RoscoKids.Matcher = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
