(function (global) {
  'use strict';

  function getDeps() {
    if (global.RoscoKids && global.RoscoKids.Questions && global.RoscoKids.I18n) {
      return {
        Questions: global.RoscoKids.Questions,
        I18n: global.RoscoKids.I18n
      };
    }
    if (typeof require === 'function') {
      return {
        Questions: require('./questions.js'),
        I18n: require('./i18n.js')
      };
    }
    throw new Error('RoscoKids dependencies (Questions, I18n) not loaded');
  }

  function isUnresolved(entry) {
    return entry && (entry.status === 'pending' || entry.status === 'passed');
  }

  function findNextUnresolvedIndex(wheel, fromIndex, includeFrom) {
    if (!Array.isArray(wheel) || wheel.length === 0) return -1;
    const len = wheel.length;
    const startOffset = includeFrom ? 0 : 1;
    for (let step = startOffset; step < len + startOffset; step++) {
      const idx = (fromIndex + step) % len;
      if (isUnresolved(wheel[idx])) {
        return idx;
      }
    }
    return -1;
  }

  function countUnresolved(wheel) {
    return wheel.reduce((acc, e) => acc + (isUnresolved(e) ? 1 : 0), 0);
  }

  function getStats(player) {
    let correct = 0;
    let wrong = 0;
    let passed = 0;
    let pending = 0;
    player.wheel.forEach((e) => {
      if (e.status === 'correct') correct++;
      else if (e.status === 'wrong') wrong++;
      else if (e.status === 'passed') passed++;
      else pending++;
    });
    const total = player.wheel.length;
    const answered = correct + wrong;
    const remaining = passed + pending;
    const completionPct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return {
      total,
      correct,
      wrong,
      passed,
      pending,
      answered,
      remaining,
      completionPct
    };
  }

  function clonePlayer(player) {
    return {
      index: player.index,
      lang: player.lang || 'es',
      name: player.name,
      type: player.type,
      age: player.age,
      adultLevel: player.adultLevel,
      bracket: player.bracket,
      remainingTime: player.remainingTime,
      round: player.round || 1,
      currentIndex: player.currentIndex,
      finished: player.finished,
      timedOut: player.timedOut,
      wheel: player.wheel.map((entry) => ({
        letter: entry.letter,
        status: entry.status,
        question: entry.question,
        userTranscript: entry.userTranscript
      }))
    };
  }

  function createSnapshot(state) {
    return {
      activePlayerIndex: state.activePlayerIndex,
      players: state.players.map(clonePlayer)
    };
  }

  function canPlayerContinue(player) {
    return (
      !player.finished &&
      (player.remainingTime === null || player.remainingTime > 0) &&
      countUnresolved(player.wheel) > 0
    );
  }

  /**
   * Initializes a fresh 2-player match with strictly age-matched independent wheels.
   * Passing `excludeIds` from a previous match keeps rematches fresh!
   */
  function createMatch(config, excludeIds, rng) {
    const { Questions, I18n } = getDeps();
    const lang = config.uiLang === 'en' ? 'en' : 'es';
    const strings = I18n.getStrings(lang);
    const sharedUsedIds = new Set(excludeIds instanceof Set ? excludeIds : Array.isArray(excludeIds) ? excludeIds : []);
    const playerCount = Number(config.playerCount) === 1 ? 1 : 2;
    const indices = playerCount === 1 ? [0] : [0, 1];

    const wheelOptions = {
      lang: lang,
      includeNye: lang === 'en' ? false : config.includeNye !== false,
      simplifyYounger: Boolean(config.simplifyYounger)
    };

    const usePerPlayerTime =
      playerCount === 2 && Boolean(config.perPlayerTimeEnabled) && Array.isArray(config.playerTimes);

    const resolveInitialTime = (idx) => {
      const rawTime = usePerPlayerTime ? config.playerTimes[idx] : config.timePerPlayer;
      if (Number(rawTime) === 0) return null;
      return Math.max(1, Number(rawTime) || 240);
    };

    const players = indices.map((idx) => {
      const raw = config.players && config.players[idx] ? config.players[idx] : {};
      const fallbackName = idx === 0 ? strings.defaultPlayer1 : strings.defaultPlayer2;
      const name = (raw.name || '').trim() || fallbackName;
      const type = raw.type === 'adult' ? 'adult' : 'kid';
      const age = Number(raw.age) || (idx === 0 ? 6 : 9);
      const adultLevel =
        raw.adultLevel === 'easy' || raw.adultLevel === 'medium' || raw.adultLevel === 'hard'
          ? raw.adultLevel
          : 'medium';
      const profile = { type, age, adultLevel };
      const bracket = Questions.getQuestionBracket(profile);
      const wheel = Questions.buildPlayerWheel(profile, wheelOptions, sharedUsedIds, rng);

      return {
        index: idx,
        lang: lang,
        name: name,
        type: type,
        age: age,
        adultLevel: adultLevel,
        bracket: bracket,
        remainingTime: resolveInitialTime(idx),
        round: 1,
        currentIndex: wheel.length > 0 ? 0 : -1,
        finished: wheel.length === 0,
        timedOut: false,
        wheel: wheel
      };
    });

    const matchQuestionIds = new Set();
    players.forEach((p) => p.wheel.forEach((e) => matchQuestionIds.add(e.question.id)));

    const allUnlimited = players.every((p) => p.remainingTime === null);

    return {
      lang: lang,
      playerCount: playerCount,
      unlimitedTime: allUnlimited,
      activePlayerIndex: 0,
      phase: 'transition', // 'transition' | 'playing' | 'paused' | 'finished'
      players: players,
      history: [],
      matchQuestionIds: matchQuestionIds,
      timePerPlayer: Number(config.timePerPlayer) === 0 ? 0 : Number(config.timePerPlayer) || 240
    };
  }

  function getActivePlayer(state) {
    return state.players[state.activePlayerIndex];
  }

  function getActiveEntry(state) {
    const player = getActivePlayer(state);
    if (!player || player.finished || player.currentIndex < 0) return null;
    return player.wheel[player.currentIndex] || null;
  }

  /**
   * Applies an answer outcome ('correct' | 'wrong' | 'pass') for the active player.
   */
  function submitOutcome(state, outcome, transcript) {
    const player = getActivePlayer(state);
    const entry = getActiveEntry(state);
    if (!player || !entry || state.phase === 'finished') {
      return {
        applied: false,
        matchEnded: state.phase === 'finished'
      };
    }

    // Save undo snapshot before mutating (keep up to 20 actions)
    state.history.push(createSnapshot(state));
    if (state.history.length > 20) {
      state.history.shift();
    }

    const actedPlayerIndex = state.activePlayerIndex;
    const hasOpponent = state.players.length > 1;
    const otherIndex = actedPlayerIndex === 0 ? 1 : 0;
    const otherPlayer = hasOpponent ? state.players[otherIndex] : null;
    const revealedAnswer = entry.question.answer;

    if (typeof transcript === 'string' && transcript.trim()) {
      entry.userTranscript = transcript.trim();
    }

    let playerCompleted = false;
    let isLastLetterPass = false;

    if (outcome === 'correct') {
      entry.status = 'correct';
      const prevIdx = player.currentIndex;
      const nextIdx = findNextUnresolvedIndex(player.wheel, prevIdx, false);
      if (nextIdx === -1) {
        player.finished = true;
        player.currentIndex = -1;
        playerCompleted = true;
      } else {
        if (nextIdx <= prevIdx) player.round = (player.round || 1) + 1;
        player.currentIndex = nextIdx;
      }

      if (playerCompleted) {
        if (otherPlayer && canPlayerContinue(otherPlayer)) {
          state.activePlayerIndex = otherIndex;
          state.phase = 'transition';
          return {
            applied: true,
            outcome: 'correct',
            actedPlayerIndex,
            switchTurn: true,
            nextPlayerIndex: otherIndex,
            matchEnded: false,
            playerCompleted: true,
            revealedAnswer
          };
        }
        state.phase = 'finished';
        return {
          applied: true,
          outcome: 'correct',
          actedPlayerIndex,
          switchTurn: false,
          nextPlayerIndex: actedPlayerIndex,
          matchEnded: true,
          playerCompleted: true,
          revealedAnswer
        };
      }

      // Same player continues immediately to next letter
      return {
        applied: true,
        outcome: 'correct',
        actedPlayerIndex,
        switchTurn: false,
        nextPlayerIndex: actedPlayerIndex,
        matchEnded: false,
        playerCompleted: false,
        revealedAnswer
      };
    }

    if (outcome === 'wrong') {
      entry.status = 'wrong';
      const prevIdx = player.currentIndex;
      const nextIdx = findNextUnresolvedIndex(player.wheel, prevIdx, false);
      if (nextIdx === -1) {
        player.finished = true;
        player.currentIndex = -1;
        playerCompleted = true;
      } else {
        if (nextIdx <= prevIdx) player.round = (player.round || 1) + 1;
        player.currentIndex = nextIdx;
      }

      if (otherPlayer && canPlayerContinue(otherPlayer)) {
        state.activePlayerIndex = otherIndex;
        state.phase = 'transition';
        return {
          applied: true,
          outcome: 'wrong',
          actedPlayerIndex,
          switchTurn: true,
          nextPlayerIndex: otherIndex,
          matchEnded: false,
          playerCompleted,
          revealedAnswer
        };
      }

      if (canPlayerContinue(player)) {
        // Opponent already finished/timed out — current player keeps playing their remaining letters
        return {
          applied: true,
          outcome: 'wrong',
          actedPlayerIndex,
          switchTurn: false,
          samePlayerContinues: true,
          nextPlayerIndex: actedPlayerIndex,
          matchEnded: false,
          playerCompleted: false,
          revealedAnswer
        };
      }

      state.phase = 'finished';
      return {
        applied: true,
        outcome: 'wrong',
        actedPlayerIndex,
        switchTurn: false,
        nextPlayerIndex: actedPlayerIndex,
        matchEnded: true,
        playerCompleted,
        revealedAnswer
      };
    }

    // outcome === 'pass'
    entry.status = 'passed';
    const unresolvedCount = countUnresolved(player.wheel);
    if (unresolvedCount === 1) {
      // Only this letter remains; increment round and keep pointer on it
      isLastLetterPass = true;
      player.round = (player.round || 1) + 1;
    } else {
      const prevIdx = player.currentIndex;
      const nextIdx = findNextUnresolvedIndex(player.wheel, prevIdx, false);
      if (nextIdx !== -1) {
        if (nextIdx <= prevIdx) player.round = (player.round || 1) + 1;
        player.currentIndex = nextIdx;
      }
    }

    if (otherPlayer && canPlayerContinue(otherPlayer)) {
      state.activePlayerIndex = otherIndex;
      state.phase = 'transition';
      return {
        applied: true,
        outcome: 'pass',
        actedPlayerIndex,
        switchTurn: true,
        nextPlayerIndex: otherIndex,
        matchEnded: false,
        playerCompleted: false,
        isLastLetterPass
      };
    }

    // Other player already finished — current player stays on turn
    return {
      applied: true,
      outcome: 'pass',
      actedPlayerIndex,
      switchTurn: false,
      samePlayerContinues: true,
      nextPlayerIndex: actedPlayerIndex,
      matchEnded: false,
      playerCompleted: false,
      isLastLetterPass
    };
  }

  /**
   * Advances ONLY the active player's clock. Returns timeout/end-match transitions if clock hits 0.
   */
  function tickClock(state, deltaSeconds) {
    if (!state || state.phase !== 'playing' || state.unlimitedTime) {
      return { timedOut: false, matchEnded: false, crossedSecond: false };
    }
    const player = getActivePlayer(state);
    if (!player || player.finished || player.remainingTime === null) {
      return { timedOut: false, matchEnded: false, crossedSecond: false };
    }

    const prevWhole = Math.ceil(player.remainingTime);
    player.remainingTime = Math.max(0, player.remainingTime - Math.max(0, deltaSeconds));
    const nextWhole = Math.ceil(player.remainingTime);
    const crossedSecond = nextWhole < prevWhole;

    if (player.remainingTime <= 0) {
      player.remainingTime = 0;
      player.timedOut = true;
      player.finished = true;

      const timedOutPlayerIndex = state.activePlayerIndex;
      const otherIndex = timedOutPlayerIndex === 0 ? 1 : 0;
      const otherPlayer = state.players.length > 1 ? state.players[otherIndex] : null;

      if (otherPlayer && canPlayerContinue(otherPlayer)) {
        state.activePlayerIndex = otherIndex;
        state.phase = 'transition';
        return {
          timedOut: true,
          timedOutPlayerIndex,
          switchTurn: true,
          nextPlayerIndex: otherIndex,
          matchEnded: false,
          crossedSecond
        };
      }

      state.phase = 'finished';
      return {
        timedOut: true,
        timedOutPlayerIndex,
        switchTurn: false,
        nextPlayerIndex: timedOutPlayerIndex,
        matchEnded: true,
        crossedSecond
      };
    }

    return {
      timedOut: false,
      matchEnded: false,
      crossedSecond,
      remainingWhole: nextWhole
    };
  }

  /**
   * Reverts the most recent answer/pass so an adult host can recover cleanly from speech misrecognition.
   */
  function undoLastAction(state) {
    if (!state || !Array.isArray(state.history) || state.history.length === 0) {
      return { undone: false };
    }
    const snap = state.history.pop();
    const prevActive = state.activePlayerIndex;
    state.activePlayerIndex = snap.activePlayerIndex;
    state.players = snap.players;
    state.phase = 'playing';
    return {
      undone: true,
      switchedBack: prevActive !== state.activePlayerIndex,
      activePlayerIndex: state.activePlayerIndex
    };
  }

  function determineWinner(state) {
    if (state.players.length === 1) {
      const p0 = state.players[0];
      const s0 = getStats(p0);
      const completedRosco = s0.total > 0 && s0.correct === s0.total;
      return {
        isSolo: true,
        winnerIndex: 0,
        isTie: false,
        completedRosco,
        reason: completedRosco ? 'rosco_complete' : p0.timedOut ? 'timeout' : 'finished',
        sameLength: true,
        players: [{ player: p0, stats: s0 }]
      };
    }

    const p0 = state.players[0];
    const p1 = state.players[1];
    const s0 = getStats(p0);
    const s1 = getStats(p1);

    const sameLength = s0.total === s1.total;
    const score0 = sameLength ? s0.correct : s0.correct / Math.max(1, s0.total);
    const score1 = sameLength ? s1.correct : s1.correct / Math.max(1, s1.total);
    const wrong0 = sameLength ? s0.wrong : s0.wrong / Math.max(1, s0.total);
    const wrong1 = sameLength ? s1.wrong : s1.wrong / Math.max(1, s1.total);
    const time0 = p0.remainingTime === null ? 0 : Math.round(p0.remainingTime * 10);
    const time1 = p1.remainingTime === null ? 0 : Math.round(p1.remainingTime * 10);

    let winnerIndex = null;
    let reason = 'tie';

    const eps = 1e-9;
    if (score0 > score1 + eps) {
      winnerIndex = 0;
      reason = sameLength ? 'correct' : 'completion';
    } else if (score1 > score0 + eps) {
      winnerIndex = 1;
      reason = sameLength ? 'correct' : 'completion';
    } else if (wrong0 < wrong1 - eps) {
      winnerIndex = 0;
      reason = 'fewer_wrong';
    } else if (wrong1 < wrong0 - eps) {
      winnerIndex = 1;
      reason = 'fewer_wrong';
    } else if (time0 > time1) {
      winnerIndex = 0;
      reason = 'remaining_time';
    } else if (time1 > time0) {
      winnerIndex = 1;
      reason = 'remaining_time';
    }

    return {
      isSolo: false,
      winnerIndex,
      isTie: winnerIndex === null,
      completedRosco: false,
      reason,
      sameLength,
      players: [
        { player: p0, stats: s0 },
        { player: p1, stats: s1 }
      ]
    };
  }

  const api = {
    createMatch,
    getActivePlayer,
    getActiveEntry,
    getStats,
    findNextUnresolvedIndex,
    submitOutcome,
    tickClock,
    undoLastAction,
    determineWinner,
    canPlayerContinue
  };

  global.RoscoKids = global.RoscoKids || {};
  global.RoscoKids.Engine = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
