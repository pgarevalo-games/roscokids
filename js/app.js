(function (global) {
  'use strict';

  const { I18n, Storage, Questions, Matcher, Audio, Speech, Camera, Wheel, Engine } = global.RoscoKids;

  // ==================== Application State ====================
  let config = Storage.loadConfig();
  let matchState = null;
  let lastMatchQuestionIds = new Set();
  let seenQuestionIds = new Set(Storage.loadSeenQuestionIds());

  let screen = 'setup'; // 'setup' | 'game' | 'summary'
  let isSpeakingClue = false;
  let micState = 'paused'; // 'listening' | 'muted_for_tts' | 'paused' | 'unsupported' | 'denied' | 'error'
  let ringFlashState = ''; // '' | 'correct' | 'wrong' | 'passed'
  let isPeekingClue = false;
  let clueAutoReadDone = false; // prevents clock stalling on voluntary replays while keeping first read fair
  let isAdvancingStep = false; // prevents accidental double-grading during brief feedback beat
  let isStartingMatch = false; // prevents duplicate starts while awaiting initial media permission prompt
  let micPermissionDenied = false;
  let keyboardInputForced = false;
  let wakeLockSentinel = null;
  let revealSpeechTimerId = null;

  let questionCycleId = 0; // guards async callbacks from stale letters
  let clockRafId = null;
  let lastFrameTs = 0;
  let transitionTimerId = null;
  let transitionAnimFrameId = null;
  let pendingStepTimerId = null;
  let feedbackTimerId = null;
  let echoResumeTimerId = null;
  let reviewOpen = false;
  let deferredInstallPrompt = null;

  // ==================== DOM References ====================
  const $ = (id) => document.getElementById(id);

  const elScreenSetup = $('screen-setup');
  const elScreenGame = $('screen-game');
  const elScreenSummary = $('screen-summary');
  const elGameHeaderControls = $('game-header-controls');
  const elCapabilityBanner = $('browser-capability-banner');

  const elSetupForm = $('setup-form');
  const elPlayerCountSwitch = $('player-count-switch');
  const elContestantsRow = $('contestants-row');
  const elSetupPlayerCard1 = $('setup-player-card-1');
  const elInputName = [$('input-p0-name'), $('input-p1-name')];
  const elInputAge = [$('input-p0-age'), $('input-p1-age')];
  const elAgeGroup = [$('p0-age-group'), $('p1-age-group')];
  const elAdultLevelGroup = [$('p0-adult-level-group'), $('p1-adult-level-group')];
  const elBracketPreview = [$('p0-bracket-preview'), $('p1-bracket-preview')];
  const elTimePresets = $('time-presets');
  const elPerPlayerTimeWrap = $('per-player-time-wrap');
  const elTogglePerPlayerTime = $('toggle-per-player-time');
  const elPerPlayerTimeControls = $('per-player-time-controls');
  const elSelectPlayerTime = [$('select-p0-time'), $('select-p1-time')];
  const elLabelPlayerTime = [$('label-p0-time'), $('label-p1-time')];
  const elToggleNyeRow = $('toggle-include-nye-row');
  const elToggleNye = $('toggle-include-nye');
  const elToggleSimplify = $('toggle-simplify-younger');
  const elToggleVoiceOnly = $('toggle-voice-only');
  const elToggleCamera = $('toggle-camera');
  const elToggleMic = $('toggle-mic');
  const elToggleSoundFx = $('toggle-sound-fx');
  const elSelectVoice = $('select-voice');
  const elRangeRate = $('range-rate');
  const elRangePitch = $('range-pitch');
  const elRateVal = $('rate-value');
  const elPitchVal = $('pitch-value');
  const elBtnTestVoice = $('btn-test-voice');
  const elBtnStartMatch = $('btn-start-match');

  const elBtnBackHub = $('btn-back-hub');
  const elBtnLangToggle = $('btn-lang-toggle');
  const elLangEs = $('lang-pill-es');
  const elLangEn = $('lang-pill-en');
  const elBtnToggleVoiceOnly = $('btn-toggle-voice-only');
  const elVoiceOnlyChipLabel = $('voice-only-chip-label');
  const elBtnPause = $('btn-pause');
  const elBtnRestart = $('btn-restart');
  const elBtnToSetup = $('btn-to-setup');

  const elArenaStage = $('arena-stage');
  const elPanels = [$('player-panel-0'), $('player-panel-1')];
  const elPanelStatus = [$('panel-status-0'), $('panel-status-1')];
  const elPanelName = [$('panel-name-0'), $('panel-name-1')];
  const elPanelAge = [$('panel-age-0'), $('panel-age-1')];
  const elPanelRound = [$('panel-round-0'), $('panel-round-1')];
  const elPanelTimer = [$('panel-timer-0'), $('panel-timer-1')];
  const elTimerVal = [$('timer-val-0'), $('timer-val-1')];
  const elStatCorrect = [$('stat-correct-0'), $('stat-correct-1')];
  const elStatWrong = [$('stat-wrong-0'), $('stat-wrong-1')];
  const elStatRemaining = [$('stat-remaining-0'), $('stat-remaining-1')];

  const elConsolePlayerChip = $('console-player-chip');
  const elConsoleLetterMode = $('console-letter-mode');
  const elConsoleLetterChar = $('console-letter-char');
  const elAudioStatusPill = $('audio-status-pill');
  const elAudioStatusText = $('audio-status-text');
  const elFeedbackToast = $('feedback-toast');
  const elClueBox = $('clue-box');
  const elClueTextDisplay = $('clue-text-display');
  const elHostAnswerPeek = $('host-answer-peek');
  const elLiveTranscript = $('live-transcript-text');
  const elTypedAnswerForm = $('typed-answer-form');
  const elInputTypedAnswer = $('input-typed-answer');
  const elBtnAnswerNow = $('btn-answer-now');
  const elBtnReplayClue = $('btn-replay-clue');

  const elBtnCorrect = $('btn-override-correct');
  const elBtnWrong = $('btn-override-wrong');
  const elBtnPass = $('btn-override-pass');
  const elBtnUndo = $('btn-override-undo');
  const elBtnPeek = $('btn-override-peek');
  const elPeekBtnLabel = $('peek-btn-label');
  const elBtnToggleKeyboard = $('btn-toggle-keyboard');

  const elOverlayTransition = $('overlay-transition');
  const elTransitionCard = $('transition-card');
  const elTransitionKicker = $('transition-kicker');
  const elTransitionPlayerName = $('transition-player-name');
  const elTransitionMeta = $('transition-player-meta');
  const elTransitionLetter = $('transition-letter');
  const elTransitionTime = $('transition-time');
  const elTransitionFill = $('transition-progress-fill');
  const elBtnTransitionGo = $('btn-transition-go');
  const elBtnTransitionUndo = $('btn-transition-undo');

  const elOverlayPause = $('overlay-pause');
  const elBtnResumeMatch = $('btn-resume-match');
  const elBtnPauseSetup = $('btn-pause-setup');

  const elInstallAppWrap = $('install-app-wrap');
  const elBtnInstallApp = $('btn-install-app');
  const elOverlayInstallIos = $('overlay-install-ios');
  const elBtnInstallIosClose = $('btn-install-ios-close');

  const elConfettiLayer = $('confetti-layer');
  const elSummaryWinnerTitle = $('summary-winner-title');
  const elSummaryCards = $('summary-cards');
  const elSummaryReviewPanel = $('summary-review-panel');
  const elBtnRematch = $('btn-rematch');
  const elBtnSummarySetup = $('btn-summary-setup');
  const elBtnToggleReview = $('btn-toggle-review');

  // ==================== Controllers ====================
  let lastVoiceIssueKey = '';

  function trackEvent(name, params) {
    if (typeof global.pgTrack === 'function') {
      global.pgTrack(name, Object.assign({ game: 'roscokids', lang: config.uiLang }, params));
    }
  }

  const soundEngine = Audio.createSoundEngine();
  soundEngine.setEnabled(config.soundEffects);

  const speech = Speech.createSpeechController({
    onVoicesChanged: populateVoiceDropdown,
    onSpeakingChange: (speaking) => {
      isSpeakingClue = speaking;
      updateAudioStatusUI();
      updateWheelViews();
    },
    onMicState: (state, detail) => {
      micState = state;
      if (state === 'denied' || state === 'error' || state === 'unsupported') {
        const key = state + ':' + (detail || '');
        if (key !== lastVoiceIssueKey) {
          lastVoiceIssueKey = key;
          trackEvent('voice_issue', {
            issue: state,
            code: detail || 'none',
            screen
          });
        }
      }
      updateAudioStatusUI();
      updateWheelViews();
    },
    onInterimTranscript: (text) => {
      if (screen !== 'game' || !matchState || matchState.phase !== 'playing') return;
      setTranscriptDisplay(text, { isInterim: true });
    },
    onFinalTranscript: (primaryText, alternatives) => {
      handleSpokenAnswer(primaryText, alternatives);
    }
  });

  const camera = Camera.createCameraController(() => {
    syncCameraToActiveWheel();
    updateWheelViews();
  });

  const wheelViews = [
    Wheel.createWheelView($('wheel-mount-0'), 0, () => retryCamera(), (idx) => handleWheelHubTap(idx)),
    Wheel.createWheelView($('wheel-mount-1'), 1, () => retryCamera(), (idx) => handleWheelHubTap(idx))
  ];

  // ==================== Helpers ====================
  function t() {
    return I18n.getStrings(config.uiLang);
  }

  function getActiveVoiceURI(lang) {
    const resolved = (lang || config.uiLang) === 'en' ? 'en' : 'es';
    return resolved === 'en' ? config.voiceURIEn : config.voiceURI;
  }

  function setActiveVoiceURI(uri, lang) {
    const resolved = (lang || config.uiLang) === 'en' ? 'en' : 'es';
    if (resolved === 'en') {
      config.voiceURIEn = uri;
    } else {
      config.voiceURI = uri;
    }
  }

  function getMatchLang() {
    return matchState && matchState.lang ? matchState.lang : config.uiLang;
  }

  function formatPlayerShortTag(player) {
    const strings = t();
    if (player.type === 'adult') {
      const lvl = strings.adultLevels[player.adultLevel] || strings.adultLevels.medium;
      return strings.adultLabel + ' · ' + lvl;
    }
    return player.age + ' ' + strings.yearsSuffix;
  }

  function formatPlayerFullMeta(player) {
    const strings = t();
    if (player.type === 'adult') {
      return strings.bracketNames[player.bracket] || formatPlayerShortTag(player);
    }
    return player.age + ' ' + strings.yearsSuffix + ' · ' + strings.bracketNames[player.bracket];
  }

  function formatRemainingTime(player, withUnit) {
    const strings = t();
    if (!player || player.remainingTime === null) {
      return withUnit ? strings.unlimitedShort : '∞';
    }
    const secs = Math.ceil(player.remainingTime);
    return withUnit ? secs + ' ' + strings.secondsShort : String(secs);
  }

  function clearAsyncTimers() {
    if (transitionTimerId) {
      clearTimeout(transitionTimerId);
      transitionTimerId = null;
    }
    if (transitionAnimFrameId) {
      cancelAnimationFrame(transitionAnimFrameId);
      transitionAnimFrameId = null;
    }
    if (pendingStepTimerId) {
      clearTimeout(pendingStepTimerId);
      pendingStepTimerId = null;
    }
    if (echoResumeTimerId) {
      clearTimeout(echoResumeTimerId);
      echoResumeTimerId = null;
    }
    if (revealSpeechTimerId) {
      clearTimeout(revealSpeechTimerId);
      revealSpeechTimerId = null;
    }
  }

  async function acquireWakeLock() {
    if (wakeLockSentinel) return;
    try {
      if (typeof navigator !== 'undefined' && navigator.wakeLock && typeof navigator.wakeLock.request === 'function') {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        if (wakeLockSentinel && typeof wakeLockSentinel.addEventListener === 'function') {
          wakeLockSentinel.addEventListener('release', () => {
            wakeLockSentinel = null;
          });
        }
      }
    } catch (_err) {
      wakeLockSentinel = null;
    }
  }

  function releaseWakeLock() {
    if (!wakeLockSentinel) return;
    const lock = wakeLockSentinel;
    wakeLockSentinel = null;
    try {
      if (typeof lock.release === 'function') {
        const p = lock.release();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } catch (_err) {}
  }

  function stopClockLoop() {
    if (clockRafId) {
      cancelAnimationFrame(clockRafId);
      clockRafId = null;
    }
  }

  function showFeedbackToast(text, kind, durationMs) {
    if (feedbackTimerId) {
      clearTimeout(feedbackTimerId);
      feedbackTimerId = null;
    }
    elFeedbackToast.textContent = text;
    elFeedbackToast.className = 'feedback-toast toast-' + kind;
    elFeedbackToast.classList.remove('hidden');
    feedbackTimerId = setTimeout(() => {
      elFeedbackToast.classList.add('hidden');
    }, durationMs || 1500);
  }

  function setTranscriptDisplay(text, opts) {
    const options = opts || {};
    if (!text) {
      const strings = t();
      const useMic = config.micEnabled && speech.isAsrSupported && micState !== 'denied';
      elLiveTranscript.textContent = useMic
        ? strings.transcriptPlaceholder
        : strings.transcriptManualPlaceholder;
      elLiveTranscript.className = 'transcript-text is-placeholder';
      return;
    }
    elLiveTranscript.textContent = '«' + text + '»';
    elLiveTranscript.className = 'transcript-text' + (options.isInterim ? ' is-interim' : '');
  }

  function applyTranslations() {
    const strings = t();
    document.documentElement.lang = config.uiLang;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key && typeof strings[key] === 'string') {
        node.textContent = strings[key];
      }
    });

    if (elBtnBackHub) {
      elBtnBackHub.setAttribute('aria-label', strings.backHubAria);
    }

    if (elBtnInstallApp) {
      elBtnInstallApp.setAttribute('aria-label', strings.installAppAria);
    }

    elLangEs.classList.toggle('is-selected', config.uiLang === 'es');
    elLangEn.classList.toggle('is-selected', config.uiLang === 'en');

    elInputName[0].placeholder = strings.namePlaceholder1;
    elInputName[1].placeholder = strings.namePlaceholder2;
    if (elInputTypedAnswer) elInputTypedAnswer.placeholder = strings.typedPlaceholder;

    if (elToggleNyeRow) {
      elToggleNyeRow.classList.toggle('hidden', config.uiLang === 'en');
    }

    speech.updateSettings({
      lang: config.uiLang,
      voiceURI: getActiveVoiceURI(),
      rate: config.speechRate,
      pitch: config.speechPitch
    });

    populateAgeDropdowns();
    populatePerPlayerTimeDropdowns();
    updateAdultLevelLabels();
    populateVoiceDropdown(speech.getVoicesForLang(config.uiLang));
    updateSetupPreviews();
    updateVoiceOnlyUI();
    updateTypedAnswerVisibility();

    if (screen === 'game' && matchState) {
      renderGamePanels();
      renderActiveConsole();
      updateAudioStatusUI();
      updateCapabilityBanner();
    } else if (screen === 'summary' && matchState) {
      renderSummaryScreen();
    }
  }

  // ==================== Setup Screen Logic ====================
  function populateAgeDropdowns() {
    const strings = t();
    [0, 1].forEach((idx) => {
      const select = elInputAge[idx];
      const currentVal = config.players[idx].age;
      select.innerHTML = '';
      for (let age = 4; age <= 16; age++) {
        const opt = document.createElement('option');
        opt.value = String(age);
        opt.textContent = age + ' ' + strings.yearsSuffix;
        if (age === currentVal) opt.selected = true;
        select.appendChild(opt);
      }
    });
  }

  function populateVoiceDropdown(voices) {
    const strings = t();
    const list = Array.isArray(voices) ? voices : speech.getVoicesForLang(config.uiLang);
    const activeVoiceURI = getActiveVoiceURI();
    elSelectVoice.innerHTML = '';

    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent =
      list.length > 0 ? strings.voiceDefaultOption : strings.noVoicesForLang || strings.noSpanishVoices;
    elSelectVoice.appendChild(defaultOpt);

    list.forEach((voice) => {
      const opt = document.createElement('option');
      opt.value = voice.voiceURI;
      opt.textContent = voice.name + ' (' + voice.lang + ')';
      if (voice.voiceURI === activeVoiceURI) {
        opt.selected = true;
      }
      elSelectVoice.appendChild(opt);
    });
  }

  function updateAdultLevelLabels() {
    const strings = t();
    document.querySelectorAll('.level-pill').forEach((btn) => {
      const lvl = btn.dataset.adultLevel;
      if (lvl && strings.adultLevels[lvl]) {
        btn.textContent = strings.adultLevels[lvl];
      }
    });
  }

  function syncPlayerModeControls(idx) {
    const p = config.players[idx];
    const isAdult = p.type === 'adult';
    if (elAgeGroup[idx]) elAgeGroup[idx].classList.toggle('hidden', isAdult);
    if (elAdultLevelGroup[idx]) elAdultLevelGroup[idx].classList.toggle('hidden', !isAdult);

    document.querySelectorAll('.type-pill[data-player-idx="' + idx + '"]').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.playerType === p.type);
    });
    document.querySelectorAll('.level-pill[data-player-idx="' + idx + '"]').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.adultLevel === p.adultLevel);
    });
  }

  function populatePerPlayerTimeDropdowns() {
    const strings = t();
    const options = [150, 180, 240, 300, 360, 0];
    [0, 1].forEach((idx) => {
      const select = elSelectPlayerTime[idx];
      if (!select) return;
      const current = config.playerTimes && typeof config.playerTimes[idx] === 'number'
        ? config.playerTimes[idx]
        : config.timePerPlayer;
      select.innerHTML = '';
      options.forEach((sec) => {
        const opt = document.createElement('option');
        opt.value = String(sec);
        opt.textContent = sec === 0 ? strings.unlimitedShort : sec + ' ' + strings.secondsShort;
        if (sec === current) opt.selected = true;
        select.appendChild(opt);
      });
      if (elLabelPlayerTime[idx]) {
        const customName = (config.players[idx].name || '').trim();
        elLabelPlayerTime[idx].textContent =
          customName || (idx === 0 ? strings.defaultPlayer1 : strings.defaultPlayer2);
      }
    });
  }

  function syncPerPlayerTimeUI() {
    const isTwoPlayers = config.playerCount === 2;
    if (elPerPlayerTimeWrap) elPerPlayerTimeWrap.classList.toggle('hidden', !isTwoPlayers);
    if (elTogglePerPlayerTime) elTogglePerPlayerTime.checked = Boolean(config.perPlayerTimeEnabled);
    if (elPerPlayerTimeControls) {
      elPerPlayerTimeControls.classList.toggle('hidden', !isTwoPlayers || !config.perPlayerTimeEnabled);
    }
    populatePerPlayerTimeDropdowns();
  }

  function syncPlayerCountUI() {
    const isSolo = config.playerCount === 1;
    if (elContestantsRow) elContestantsRow.classList.toggle('is-solo', isSolo);
    if (elSetupPlayerCard1) elSetupPlayerCard1.classList.toggle('hidden', isSolo);
    if (elPlayerCountSwitch) {
      elPlayerCountSwitch.querySelectorAll('.mode-pill').forEach((btn) => {
        btn.classList.toggle('is-selected', Number(btn.dataset.playerCount) === config.playerCount);
      });
    }
    syncPerPlayerTimeUI();
  }

  function syncSetupFormFromConfig() {
    elInputName[0].value = config.players[0].name;
    elInputName[1].value = config.players[1].name;
    elInputAge[0].value = String(config.players[0].age);
    elInputAge[1].value = String(config.players[1].age);
    syncPlayerCountUI();
    syncPlayerModeControls(0);
    syncPlayerModeControls(1);

    if (elToggleNyeRow) {
      elToggleNyeRow.classList.toggle('hidden', config.uiLang === 'en');
    }

    elToggleNye.checked = config.includeNye;
    elToggleSimplify.checked = config.simplifyYounger;
    elToggleVoiceOnly.checked = config.voiceOnly;
    elToggleCamera.checked = config.cameraEnabled;
    elToggleMic.checked = config.micEnabled;
    elToggleSoundFx.checked = config.soundEffects;

    elRangeRate.value = String(config.speechRate);
    elRangePitch.value = String(config.speechPitch);
    elRateVal.textContent = config.speechRate.toFixed(2) + 'x';
    elPitchVal.textContent = config.speechPitch.toFixed(2);

    elTimePresets.querySelectorAll('.preset-pill').forEach((btn) => {
      btn.classList.toggle('is-selected', Number(btn.dataset.time) === config.timePerPlayer);
    });

    speech.updateSettings({
      lang: config.uiLang,
      voiceURI: getActiveVoiceURI(),
      rate: config.speechRate,
      pitch: config.speechPitch
    });
    soundEngine.setEnabled(config.soundEffects);
    updateSetupPreviews();
  }

  function updateSetupPreviews() {
    const strings = t();
    [0, 1].forEach((idx) => {
      const p = config.players[idx];
      const bracket = Questions.getQuestionBracket(p);
      const count = Questions.getWheelLetters(p, {
        lang: config.uiLang,
        includeNye: config.includeNye,
        simplifyYounger: config.simplifyYounger
      }).length;
      const letterWord = config.uiLang === 'es' ? 'letras' : 'letters';
      elBracketPreview[idx].textContent =
        strings.bracketNames[bracket] + ' · ' + count + ' ' + letterWord;
    });
  }

  function persistConfig() {
    config = Storage.saveConfig(config);
    speech.updateSettings({
      lang: config.uiLang,
      voiceURI: getActiveVoiceURI(),
      rate: config.speechRate,
      pitch: config.speechPitch
    });
    soundEngine.setEnabled(config.soundEffects);
    updateSetupPreviews();
    updateVoiceOnlyUI();
  }

  // ==================== Screen Switching ====================
  function setScreen(nextScreen) {
    screen = nextScreen;
    elScreenSetup.classList.toggle('hidden', nextScreen !== 'setup');
    elScreenGame.classList.toggle('hidden', nextScreen !== 'game');
    elScreenSummary.classList.toggle('hidden', nextScreen !== 'summary');
    elGameHeaderControls.classList.toggle('hidden', nextScreen !== 'game');

    if (elBtnLangToggle) {
      const canSwitchLang = nextScreen === 'setup';
      elBtnLangToggle.classList.toggle('hidden', !canSwitchLang);
      elBtnLangToggle.disabled = !canSwitchLang;
    }

    if (nextScreen !== 'game') {
      elOverlayTransition.classList.add('hidden');
      elOverlayPause.classList.add('hidden');
      stopClockLoop();
      clearAsyncTimers();
      speech.stopAll();
      camera.stop();
      releaseWakeLock();
    } else {
      acquireWakeLock();
    }
  }

  // ==================== Match Lifecycle ====================
  async function startNewMatch(usePreviousExclusion) {
    if (isStartingMatch) return;
    isStartingMatch = true;

    soundEngine.unlock();
    clearAsyncTimers();
    stopClockLoop();
    speech.stopAll();

    const startBtnLabel = elBtnStartMatch ? elBtnStartMatch.querySelector('[data-i18n="startMatchBtn"]') : null;
    if (elBtnStartMatch && screen === 'setup') {
      elBtnStartMatch.disabled = true;
      if (startBtnLabel) startBtnLabel.textContent = t().preparingMediaBtn;
    }

    // Request camera and microphone access up front BEFORE entering the arena and starting the clock
    micPermissionDenied = false;
    lastVoiceIssueKey = '';
    try {
      const mediaResult = await camera.prepareMedia({
        camera: config.cameraEnabled,
        mic: config.micEnabled && speech.isAsrSupported
      });
      if (mediaResult && mediaResult.micStatus === 'denied') {
        micPermissionDenied = true;
        micState = 'denied';
      }
    } catch (_err) {
      // Proceed gracefully into match even if media probing throws
    } finally {
      if (elBtnStartMatch) {
        elBtnStartMatch.disabled = false;
        if (startBtnLabel) startBtnLabel.textContent = t().startMatchBtn;
      }
      isStartingMatch = false;
    }

    questionCycleId++;
    isPeekingClue = false;
    ringFlashState = '';
    clueAutoReadDone = false;
    isAdvancingStep = false;
    reviewOpen = false;

    const excludeSet = new Set(seenQuestionIds);
    if (usePreviousExclusion) {
      lastMatchQuestionIds.forEach((id) => excludeSet.add(id));
    }
    matchState = Engine.createMatch(config, excludeSet);
    lastMatchQuestionIds = new Set(matchState.matchQuestionIds);

    const matchLang = matchState.lang || 'es';
    speech.updateSettings({
      lang: matchLang,
      voiceURI: getActiveVoiceURI(matchLang),
      rate: config.speechRate,
      pitch: config.speechPitch
    });

    // Track seen questions in localStorage; once every question in a bracket has been played,
    // clear older history for that bracket while preserving the just-dealt match as seen
    let updatedSeen = Storage.recordSeenQuestionIds(matchState.matchQuestionIds);
    seenQuestionIds = new Set(updatedSeen);

    const activeBank = Questions.getQuestionBank(matchLang);
    matchState.players.forEach((player) => {
      const bracketPool = activeBank[player.bracket] || {};
      const totalInBracket = Object.keys(bracketPool).reduce(
        (acc, l) => acc + (Array.isArray(bracketPool[l]) ? bracketPool[l].length : 0),
        0
      );
      const prefix = matchLang === 'en' ? 'en:' + player.bracket + ':' : player.bracket + ':';
      let seenInBracket = 0;
      seenQuestionIds.forEach((id) => {
        if (id.startsWith(prefix)) seenInBracket++;
      });
      if (totalInBracket > 0 && seenInBracket >= totalInBracket) {
        Storage.clearSeenQuestionIdsForBracket(player.bracket, undefined, matchLang);
        const keepCurrent = Array.from(matchState.matchQuestionIds).filter((id) => id.startsWith(prefix));
        updatedSeen = Storage.recordSeenQuestionIds(keepCurrent);
        seenQuestionIds = new Set(updatedSeen);
      }
    });

    // If TTS is unsupported, automatically turn off voice-only veil so clues remain playable
    if (!speech.isTtsSupported && config.voiceOnly) {
      config.voiceOnly = false;
      updateVoiceOnlyUI();
    }

    setScreen('game');
    updateCapabilityBanner();

    const isSolo = matchState.players.length === 1;
    if (elArenaStage) elArenaStage.classList.toggle('is-solo-arena', isSolo);
    if (elPanels[1]) elPanels[1].classList.toggle('hidden', isSolo);

    // Build active circular wheel(s)
    const strings = t();
    matchState.players.forEach((player, idx) => {
      wheelViews[idx].build(player, strings);
    });

    syncCameraToActiveWheel();
    renderGamePanels();
    renderActiveConsole();
    updateTypedAnswerVisibility();

    startClockLoop();
    showTurnTransition({ isFirstTurn: true });

    trackEvent('game_start', {
      players: matchState.players.length,
      bracket_p1: matchState.players[0] ? matchState.players[0].bracket : undefined,
      bracket_p2: matchState.players[1] ? matchState.players[1].bracket : undefined,
      voice_only: Boolean(config.voiceOnly),
      camera_enabled: Boolean(config.cameraEnabled),
      mic_enabled: Boolean(config.micEnabled),
      asr_supported: Boolean(speech.isAsrSupported),
      tts_supported: Boolean(speech.isTtsSupported),
      mic_denied: Boolean(micPermissionDenied),
      rematch: Boolean(usePreviousExclusion)
    });
  }

  function syncCameraToActiveWheel() {
    if (!matchState || screen !== 'game') {
      camera.detachVideo();
      return;
    }
    if (!config.cameraEnabled || !camera.hasActiveStream()) {
      camera.detachVideo();
      return;
    }
    const activeVideo = wheelViews[matchState.activePlayerIndex].getVideoElement();
    camera.attachToVideo(activeVideo);
  }

  async function retryCamera() {
    config.cameraEnabled = true;
    persistConfig();
    await camera.start();
    syncCameraToActiveWheel();
    updateWheelViews();
  }

  // ==================== Turn Transition Banner ====================
  function showTurnTransition(opts) {
    if (!matchState || screen !== 'game') return;
    const options = opts || {};
    const strings = t();

    clearAsyncTimers();
    speech.stopAll();
    questionCycleId++;
    const myCycle = questionCycleId;

    matchState.phase = 'transition';
    isPeekingClue = false;
    isAdvancingStep = false;
    ringFlashState = '';
    syncCameraToActiveWheel();
    renderGamePanels();
    renderActiveConsole();

    const activePlayer = Engine.getActivePlayer(matchState);
    const activeEntry = Engine.getActiveEntry(matchState);

    elTransitionCard.className = 'transition-card theme-' + activePlayer.index;
    elTransitionKicker.textContent =
      matchState.players.length === 1
        ? strings.soloStartLabel
        : options.samePlayer
          ? strings.turnContinueSamePlayer
          : strings.nextTurnLabel;
    elTransitionPlayerName.textContent = activePlayer.name;
    elTransitionMeta.textContent = formatPlayerFullMeta(activePlayer);
    elTransitionLetter.textContent = activeEntry ? activeEntry.letter : '—';
    elTransitionTime.textContent = formatRemainingTime(activePlayer, true);
    elBtnTransitionUndo.classList.toggle('hidden', matchState.history.length === 0 || Boolean(options.isFirstTurn));

    elOverlayTransition.classList.remove('hidden');

    soundEngine.playTurnChime();

    // Animate smooth countdown progress bar (2.2s)
    const durationMs = 2200;
    const startTs = performance.now();
    const animateBar = (now) => {
      if (myCycle !== questionCycleId || matchState.phase !== 'transition') return;
      const ratio = Math.max(0, 1 - (now - startTs) / durationMs);
      elTransitionFill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      if (ratio > 0) {
        transitionAnimFrameId = requestAnimationFrame(animateBar);
      }
    };
    elTransitionFill.style.transform = 'scaleX(1)';
    transitionAnimFrameId = requestAnimationFrame(animateBar);

    // Speak quick turn announcement without overlapping clue
    const turnAnnouncement = I18n.formatSpokenTurn(activePlayer.name, getMatchLang());
    let speechFinished = !speech.isTtsSupported;
    let timerFinished = false;

    const maybeBeginTurn = () => {
      if (myCycle !== questionCycleId || screen !== 'game' || matchState.phase !== 'transition') return;
      if (speechFinished && timerFinished) {
        beginActiveLetterTurn();
      }
    };

    if (speech.isTtsSupported) {
      speech.speak(turnAnnouncement).then(() => {
        speechFinished = true;
        maybeBeginTurn();
      });
    }

    transitionTimerId = setTimeout(() => {
      timerFinished = true;
      // Don't wait indefinitely if TTS hangs; wait at most an extra 800ms if still finishing
      if (speechFinished) {
        maybeBeginTurn();
      } else {
        transitionTimerId = setTimeout(() => {
          if (myCycle !== questionCycleId || matchState.phase !== 'transition') return;
          beginActiveLetterTurn();
        }, 800);
      }
    }, durationMs);
  }

  function skipTurnTransitionNow() {
    if (!matchState || matchState.phase !== 'transition') return;
    clearAsyncTimers();
    speech.cancelSpeech();
    beginActiveLetterTurn();
  }

  // ==================== Active Question Delivery (Voice-First) ====================
  function beginActiveLetterTurn() {
    if (!matchState || screen !== 'game') return;

    clearAsyncTimers();
    elOverlayTransition.classList.add('hidden');
    elOverlayPause.classList.add('hidden');

    matchState.phase = 'playing';
    isPeekingClue = false;
    isAdvancingStep = false;
    ringFlashState = '';
    clueAutoReadDone = false;

    syncCameraToActiveWheel();
    renderGamePanels();
    renderActiveConsole();
    setTranscriptDisplay('');

    deliverCurrentClue(true);
  }

  function deliverCurrentClue(isInitialRead) {
    if (!matchState || screen !== 'game' || matchState.phase !== 'playing') return;
    const entry = Engine.getActiveEntry(matchState);
    if (!entry) return;

    if (echoResumeTimerId) {
      clearTimeout(echoResumeTimerId);
      echoResumeTimerId = null;
    }

    questionCycleId++;
    const myCycle = questionCycleId;

    // Pause recognition strictly before speaking so the app never hears itself
    speech.stopListening();
    if (isInitialRead) {
      clueAutoReadDone = false;
    }

    const spokenText = I18n.formatSpokenClue(entry.question, getMatchLang());

    speech.speak(spokenText).then((res) => {
      if (myCycle !== questionCycleId || screen !== 'game' || !matchState || matchState.phase !== 'playing') {
        return;
      }
      if (res && res.cancelled) return;

      clueAutoReadDone = true;
      updateAudioStatusUI();

      // Brief 260ms echo tail guard before activating mic
      if (config.micEnabled && speech.isAsrSupported && !micPermissionDenied) {
        echoResumeTimerId = setTimeout(() => {
          if (myCycle !== questionCycleId || screen !== 'game' || !matchState || matchState.phase !== 'playing') {
            return;
          }
          speech.startListening();
          updateAudioStatusUI();
          updateWheelViews();
        }, 260);
      } else {
        updateAudioStatusUI();
        updateWheelViews();
      }
    });
  }

  function interruptAndAnswerNow() {
    if (screen !== 'game' || !matchState || matchState.phase !== 'playing' || isAdvancingStep) return;
    if (!isSpeakingClue && micState === 'listening') return;

    if (echoResumeTimerId) {
      clearTimeout(echoResumeTimerId);
      echoResumeTimerId = null;
    }

    questionCycleId++;
    const myCycle = questionCycleId;

    speech.cancelSpeech();
    isSpeakingClue = false;
    clueAutoReadDone = true;
    updateAudioStatusUI();
    updateWheelViews();

    if (config.micEnabled && speech.isAsrSupported && !micPermissionDenied) {
      echoResumeTimerId = setTimeout(() => {
        if (myCycle !== questionCycleId || screen !== 'game' || !matchState || matchState.phase !== 'playing') {
          return;
        }
        speech.startListening();
        updateAudioStatusUI();
        updateWheelViews();
      }, 120);
    }
  }

  function handleWheelHubTap(playerIdx) {
    if (screen !== 'game' || !matchState || matchState.phase !== 'playing') return;
    if (playerIdx !== matchState.activePlayerIndex) return;
    if (isSpeakingClue) {
      interruptAndAnswerNow();
    }
  }

  // ==================== Answer Evaluation (Voice & Manual Overrides) ====================
  function handleSpokenAnswer(primaryText, alternatives) {
    if (screen !== 'game' || !matchState || matchState.phase !== 'playing' || isAdvancingStep) return;
    if (speech.getIsSpeaking()) return;

    evaluateAndProcessInput(primaryText, alternatives);
  }

  function evaluateAndProcessInput(primaryText, alternatives) {
    if (screen !== 'game' || !matchState || matchState.phase !== 'playing' || isAdvancingStep) return;

    const activePlayer = Engine.getActivePlayer(matchState);
    const activeEntry = Engine.getActiveEntry(matchState);
    if (!activePlayer || !activeEntry) return;

    setTranscriptDisplay(primaryText, { isInterim: false });

    const candidateList = Array.isArray(alternatives) && alternatives.length > 0 ? alternatives : [primaryText];

    // Check every recognition alternative: prioritize 'replay', 'pass', or 'correct' hits
    let bestEval = null;
    const matchLang = getMatchLang();
    for (const alt of candidateList) {
      const evaluated = Matcher.evaluateAnswer(alt, activeEntry.question, {
        lang: matchLang,
        age: activePlayer.age,
        isAdult: activePlayer.type === 'adult'
      });
      if (evaluated.outcome === 'replay') {
        bestEval = evaluated;
        break;
      }
      if (evaluated.outcome === 'pass') {
        bestEval = evaluated;
        break;
      }
      if (evaluated.outcome === 'correct') {
        bestEval = evaluated;
        break;
      }
      if (!bestEval && evaluated.outcome !== 'empty') {
        bestEval = evaluated;
      }
    }

    if (!bestEval || bestEval.outcome === 'empty') return;

    if (bestEval.outcome === 'replay') {
      showFeedbackToast('🔊 ' + t().feedbackReplay, 'info', 1300);
      deliverCurrentClue(false);
      return;
    }

    applyOutcome(bestEval.outcome, primaryText);
  }

  function applyOutcome(outcome, transcript) {
    if (screen !== 'game' || !matchState || matchState.phase !== 'playing' || isAdvancingStep) return;

    isAdvancingStep = true;
    clearAsyncTimers();
    speech.stopAll();
    questionCycleId++;
    const myCycle = questionCycleId;

    const strings = t();
    const res = Engine.submitOutcome(matchState, outcome, transcript || '');
    if (!res.applied) {
      isAdvancingStep = false;
      return;
    }

    isPeekingClue = false;

    if (outcome === 'correct') {
      ringFlashState = 'correct';
      soundEngine.playCorrect();
      showFeedbackToast(
        res.playerCompleted ? '★ ' + strings.feedbackWheelDone : '✓ ' + strings.feedbackCorrect,
        'correct',
        1200
      );
    } else if (outcome === 'wrong') {
      ringFlashState = 'wrong';
      soundEngine.playWrong();
      showFeedbackToast(
        '✕ ' + strings.feedbackWrong + ' ' + strings.feedbackWas + ' ' + capitalize(res.revealedAnswer),
        'wrong',
        2800
      );
    } else {
      ringFlashState = '';
      soundEngine.playPass();
      showFeedbackToast(
        res.isLastLetterPass ? '↻ ' + strings.feedbackLastLetter : '↻ ' + strings.feedbackPass,
        'pass',
        1200
      );
    }

    renderGamePanels();
    // On wrong answer, keep the missed letter & revealed answer clearly visible and speak it aloud for non-readers
    if (outcome === 'wrong') {
      elHostAnswerPeek.textContent = strings.feedbackWas + ' ' + capitalize(res.revealedAnswer);
      elHostAnswerPeek.classList.remove('hidden');

      if (speech.isTtsSupported && res.revealedAnswer) {
        revealSpeechTimerId = setTimeout(() => {
          if (myCycle !== questionCycleId || screen !== 'game') return;
          speech.speak(I18n.formatSpokenReveal(res.revealedAnswer, getMatchLang()));
        }, 320);
      }
    } else {
      renderActiveConsole();
    }

    if (res.matchEnded) {
      pendingStepTimerId = setTimeout(() => {
        if (myCycle !== questionCycleId) return;
        finishMatch();
      }, outcome === 'wrong' ? 2700 : 1150);
      return;
    }

    if (res.switchTurn) {
      // Keep at least 2.6s on wrong answer so the player sees & hears the correct answer
      const delay = outcome === 'wrong' ? 2650 : 900;
      pendingStepTimerId = setTimeout(() => {
        if (myCycle !== questionCycleId) return;
        showTurnTransition({ isFirstTurn: false });
      }, delay);
      return;
    }

    // Same player continues (correct answer, solo mode, or opponent already finished)
    const nextDelay = outcome === 'wrong' ? 2650 : 720;
    pendingStepTimerId = setTimeout(() => {
      if (myCycle !== questionCycleId || screen !== 'game' || !matchState || matchState.phase !== 'playing') {
        return;
      }
      isAdvancingStep = false;
      ringFlashState = '';
      renderGamePanels();
      renderActiveConsole();
      setTranscriptDisplay('');
      deliverCurrentClue(true);
    }, nextDelay);
  }

  function handleUndo() {
    if (!matchState || screen !== 'game') return;
    if (matchState.phase !== 'playing' && matchState.phase !== 'transition') return;

    clearAsyncTimers();
    speech.stopAll();
    elOverlayTransition.classList.add('hidden');
    elOverlayPause.classList.add('hidden');

    const res = Engine.undoLastAction(matchState);
    if (!res.undone) return;

    isAdvancingStep = false;
    ringFlashState = '';
    isPeekingClue = false;
    syncCameraToActiveWheel();
    renderGamePanels();
    renderActiveConsole();
    setTranscriptDisplay('');
    showFeedbackToast('↶ ' + t().feedbackUndone, 'info', 1400);
    deliverCurrentClue(true);
  }

  // ==================== Clock Loop ====================
  function startClockLoop() {
    stopClockLoop();
    lastFrameTs = performance.now();

    const frame = (now) => {
      const dt = Math.min(0.25, Math.max(0, (now - lastFrameTs) / 1000));
      lastFrameTs = now;

      if (screen === 'game' && matchState && matchState.phase === 'playing') {
        // Clock starts ticking immediately when the question begins being asked;
        // pauses only during brief feedback/reveal animations, turn banners, and pause modal
        const shouldTick = !isAdvancingStep;
        if (shouldTick) {
          const tick = Engine.tickClock(matchState, dt);
          updateTimersOnly();

          if (tick.crossedSecond && tick.remainingWhole > 0 && tick.remainingWhole <= 10) {
            soundEngine.playTick();
          }

          if (tick.timedOut) {
            handleActivePlayerTimeout(tick);
          }
        }
      }

      if (screen === 'game') {
        clockRafId = requestAnimationFrame(frame);
      }
    };

    clockRafId = requestAnimationFrame(frame);
  }

  function handleActivePlayerTimeout(tick) {
    clearAsyncTimers();
    speech.stopAll();
    questionCycleId++;
    const myCycle = questionCycleId;

    soundEngine.playTimeout();
    showFeedbackToast('⏱ ' + t().feedbackTimeout, 'wrong', 1800);
    renderGamePanels();

    if (tick.matchEnded) {
      pendingStepTimerId = setTimeout(() => {
        if (myCycle !== questionCycleId) return;
        finishMatch();
      }, 1300);
    } else if (tick.switchTurn) {
      pendingStepTimerId = setTimeout(() => {
        if (myCycle !== questionCycleId) return;
        showTurnTransition({ isFirstTurn: false });
      }, 1300);
    }
  }

  // ==================== Pause / Resume ====================
  function pauseMatch() {
    if (screen !== 'game' || !matchState) return;
    if (matchState.phase !== 'playing' && matchState.phase !== 'transition') return;

    clearAsyncTimers();
    speech.stopAll();
    questionCycleId++;

    matchState._phaseBeforePause = matchState.phase;
    matchState.phase = 'paused';
    releaseWakeLock();
    elOverlayTransition.classList.add('hidden');
    elOverlayPause.classList.remove('hidden');
    updateAudioStatusUI();
    updateWheelViews();
  }

  function resumeMatch() {
    if (screen !== 'game' || !matchState || matchState.phase !== 'paused') return;
    elOverlayPause.classList.add('hidden');
    lastFrameTs = performance.now();
    acquireWakeLock();

    if (matchState._phaseBeforePause === 'transition') {
      showTurnTransition({ isFirstTurn: false });
    } else {
      matchState.phase = 'playing';
      isAdvancingStep = false;
      renderGamePanels();
      renderActiveConsole();
      deliverCurrentClue(true);
    }
  }

  // ==================== End-of-Game Summary ====================
  function finishMatch() {
    clearAsyncTimers();
    stopClockLoop();
    speech.stopAll();
    camera.stop();
    isAdvancingStep = false;
    elOverlayTransition.classList.add('hidden');
    elOverlayPause.classList.add('hidden');

    // Compute & save personal best records once per finished match
    if (matchState && !matchState._recordResults) {
      const matchLang = getMatchLang();
      matchState._recordResults = matchState.players.map((player) =>
        Storage.checkAndSaveRecord(player, Engine.getStats(player), undefined, matchLang)
      );
    }

    setScreen('summary');
    soundEngine.playVictory();
    renderSummaryScreen();
    launchConfetti();

    if (matchState) {
      const verdict = Engine.determineWinner(matchState);
      const p0Stats = verdict.players[0] ? verdict.players[0].stats : null;
      trackEvent('game_complete', {
        players: matchState.players.length,
        bracket_p1: matchState.players[0] ? matchState.players[0].bracket : undefined,
        correct_p1: p0Stats ? p0Stats.correct : 0,
        wrong_p1: p0Stats ? p0Stats.wrong : 0,
        completion_pct_p1: p0Stats ? p0Stats.completionPct : 0,
        completed_rosco: Boolean(verdict.completedRosco),
        is_tie: Boolean(verdict.isTie),
        mic_denied: Boolean(micPermissionDenied),
        used_keyboard: Boolean(keyboardInputForced)
      });
    }
  }

  function renderSummaryScreen() {
    if (!matchState) return;
    const strings = t();
    const verdict = Engine.determineWinner(matchState);

    if (verdict.isSolo) {
      const soloName = verdict.players[0].player.name;
      const tpl = verdict.completedRosco ? strings.soloPerfectBanner : strings.soloFinishBanner;
      elSummaryWinnerTitle.textContent = tpl.replace('{name}', soloName);
    } else if (verdict.isTie) {
      elSummaryWinnerTitle.textContent = strings.tieBanner;
    } else {
      const winnerName = verdict.players[verdict.winnerIndex].player.name;
      elSummaryWinnerTitle.textContent = strings.winnerBanner.replace('{name}', winnerName);
    }

    elSummaryCards.classList.toggle('is-solo', Boolean(verdict.isSolo));
    elSummaryReviewPanel.classList.toggle('is-solo', Boolean(verdict.isSolo));
    elSummaryCards.innerHTML = '';

    verdict.players.forEach(({ player, stats }, idx) => {
      const recInfo = matchState._recordResults && matchState._recordResults[idx]
        ? matchState._recordResults[idx]
        : null;
      const isNewRecord = Boolean(recInfo && recInfo.isNewRecord);
      const bestRec = recInfo ? recInfo.record : null;

      const isWinner = verdict.isSolo
        ? Boolean(verdict.completedRosco || isNewRecord)
        : !verdict.isTie && verdict.winnerIndex === idx;
      const card = document.createElement('article');
      card.className = 'summary-card' + (isWinner ? ' is-winner' : '');

      const primaryBadgeHtml = verdict.isSolo
        ? '<span class="winner-crown">' +
          (verdict.completedRosco ? '★ ' + strings.soloBadgePerfect : '★ ' + strings.soloBadgeDone) +
          '</span>'
        : isWinner
          ? '<span class="winner-crown">👑 ' + (config.uiLang === 'es' ? 'GANADOR' : 'WINNER') + '</span>'
          : '';

      const recordBadgeHtml = isNewRecord
        ? '<span class="record-badge">🏆 ' + escapeHtml(strings.newRecordBadge) + '</span>'
        : '';

      const badgeHtml =
        primaryBadgeHtml || recordBadgeHtml
          ? '<div class="summary-badges-stack">' + primaryBadgeHtml + recordBadgeHtml + '</div>'
          : '';

      const bestRecFootHtml = bestRec
        ? '<div class="summary-record-foot">' +
          '<span>' +
          escapeHtml(strings.bestRecordPrefix) +
          ' ' +
          escapeHtml(strings.bracketNames[player.bracket] || player.bracket) +
          '</span>' +
          '<strong>' +
          bestRec.correct +
          ' / ' +
          bestRec.total +
          ' (' +
          escapeHtml(bestRec.playerName) +
          ')</strong>' +
          '</div>'
        : '';

      const dotsHtml = player.wheel
        .map(
          (entry) =>
            '<span class="mini-dot is-' +
            entry.status +
            '" title="' +
            escapeHtml(entry.letter + ': ' + entry.question.answer) +
            '">' +
            escapeHtml(entry.letter) +
            '</span>'
        )
        .join('');

      card.innerHTML =
        '<div class="summary-card-head">' +
        '<div>' +
        '<h3 class="summary-player-title">' +
        escapeHtml(player.name) +
        '</h3>' +
        '<small class="panel-age-tag">' +
        escapeHtml(formatPlayerFullMeta(player)) +
        '</small>' +
        '</div>' +
        badgeHtml +
        '</div>' +
        '<div class="mini-dots-row">' +
        dotsHtml +
        '</div>' +
        '<div class="summary-stats-grid">' +
        '<div class="summary-metric"><span>' +
        strings.summaryCorrect +
        '</span><strong style="color:#34d399">' +
        stats.correct +
        ' / ' +
        stats.total +
        '</strong></div>' +
        '<div class="summary-metric"><span>' +
        strings.summaryWrong +
        '</span><strong style="color:#f87171">' +
        stats.wrong +
        '</strong></div>' +
        '<div class="summary-metric"><span>' +
        strings.summaryTimeLeft +
        '</span><strong style="color:#7dd3fc">' +
        escapeHtml(formatRemainingTime(player, true)) +
        '</strong></div>' +
        '<div class="summary-metric"><span>' +
        strings.summaryCompletion +
        '</span><strong style="color:#fde68a">' +
        stats.completionPct +
        '%</strong></div>' +
        '</div>' +
        bestRecFootHtml;

      elSummaryCards.appendChild(card);
    });

    elBtnToggleReview.textContent = reviewOpen ? strings.hideAnswersBtn : strings.reviewAnswersBtn;
    elSummaryReviewPanel.classList.toggle('hidden', !reviewOpen);
    if (reviewOpen) {
      renderReviewAnswers();
    }
  }

  function renderReviewAnswers() {
    if (!matchState) return;
    const strings = t();
    elSummaryReviewPanel.innerHTML = '';

    matchState.players.forEach((player) => {
      const col = document.createElement('div');
      col.className = 'review-column';
      const itemsHtml = player.wheel
        .map((entry) => {
          const statusLabel =
            entry.status === 'correct'
              ? strings.statusCorrect
              : entry.status === 'wrong'
                ? strings.statusWrong
                : entry.status === 'passed'
                  ? strings.statusPassed
                  : strings.statusPending;
          return (
            '<div class="review-item">' +
            '<span class="mini-dot is-' +
            entry.status +
            '">' +
            escapeHtml(entry.letter) +
            '</span>' +
            '<div>' +
            '<div class="review-answer-line">' +
            escapeHtml(capitalize(entry.question.answer)) +
            ' <small style="opacity:0.75;font-weight:600">(' +
            escapeHtml(statusLabel) +
            ')</small></div>' +
            '<div class="review-clue-line">' +
            escapeHtml(entry.question.clue) +
            '</div>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');

      col.innerHTML =
        '<h3>' + escapeHtml(player.name) + ' (' + escapeHtml(formatPlayerShortTag(player)) + ')</h3>' +
        '<div class="review-list">' +
        itemsHtml +
        '</div>';
      elSummaryReviewPanel.appendChild(col);
    });
  }

  function launchConfetti() {
    elConfettiLayer.innerHTML = '';
    const colors = ['#fbbf24', '#38bdf8', '#34d399', '#f472b6', '#c084fc', '#fb923c'];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = (2.1 + Math.random() * 1.8).toFixed(2) + 's';
      piece.style.animationDelay = (Math.random() * 0.7).toFixed(2) + 's';
      elConfettiLayer.appendChild(piece);
    }
    setTimeout(() => {
      elConfettiLayer.innerHTML = '';
    }, 4800);
  }

  // ==================== Rendering Helpers ====================
  function updateTimersOnly() {
    if (!matchState) return;
    matchState.players.forEach((player, idx) => {
      if (player.remainingTime === null) {
        elTimerVal[idx].textContent = '∞';
        elPanelTimer[idx].classList.remove('is-warning', 'is-critical');
        return;
      }
      const secs = Math.ceil(player.remainingTime);
      elTimerVal[idx].textContent = String(secs);
      elPanelTimer[idx].classList.toggle('is-warning', secs <= 30 && secs > 10 && !player.finished);
      elPanelTimer[idx].classList.toggle('is-critical', secs <= 10 && secs > 0 && !player.finished);
    });
  }

  function updateWheelViews() {
    if (!matchState) return;
    const strings = t();
    let ringState = 'active';
    if (ringFlashState) {
      ringState = ringFlashState;
    } else if (matchState.phase === 'paused') {
      ringState = 'paused';
    } else if (isSpeakingClue) {
      ringState = 'speaking';
    } else if (micState === 'listening') {
      ringState = 'listening';
    }

    matchState.players.forEach((player, idx) => {
      const isActive = idx === matchState.activePlayerIndex && matchState.phase !== 'finished';
      wheelViews[idx].update(player, {
        isActive,
        ringState,
        cameraEnabled: config.cameraEnabled,
        cameraStatus: camera.getStatus(),
        strings
      });
    });
  }

  function renderGamePanels() {
    if (!matchState) return;
    const strings = t();

    matchState.players.forEach((player, idx) => {
      const isActive = idx === matchState.activePlayerIndex && matchState.phase !== 'finished';
      const stats = Engine.getStats(player);

      elPanels[idx].classList.toggle('is-active-panel', isActive);
      elPanels[idx].classList.toggle('is-dimmed-panel', !isActive);

      if (player.finished) {
        elPanelStatus[idx].textContent = player.timedOut ? strings.timedOutTag : strings.finishedTag;
      } else {
        elPanelStatus[idx].textContent = isActive ? strings.activeTurnTag : strings.waitingTurnTag;
      }

      elPanelName[idx].textContent = player.name;
      elPanelAge[idx].textContent = formatPlayerShortTag(player);
      if (elPanelRound[idx]) {
        const roundNum = player.round || 1;
        elPanelRound[idx].textContent = strings.roundPrefix + ' ' + roundNum;
        elPanelRound[idx].classList.toggle('is-second-round', roundNum >= 2);
      }
      elStatCorrect[idx].textContent = String(stats.correct);
      elStatWrong[idx].textContent = String(stats.wrong);
      elStatRemaining[idx].textContent = String(stats.remaining);
    });

    updateTimersOnly();
    updateWheelViews();
    elBtnUndo.disabled = matchState.history.length === 0;
  }

  function renderActiveConsole() {
    if (!matchState) return;
    const strings = t();
    const player = Engine.getActivePlayer(matchState);
    const entry = Engine.getActiveEntry(matchState);

    elConsolePlayerChip.textContent = player.name;
    elConsolePlayerChip.className = 'console-player-chip theme-' + player.index;

    if (entry) {
      elConsoleLetterMode.textContent =
        entry.question.matchType === 'contains' ? strings.containsLetter : strings.startsWith;
      elConsoleLetterChar.textContent = entry.letter;
      elClueTextDisplay.textContent = entry.question.clue;
      elHostAnswerPeek.textContent =
        strings.peekAnswerPrefix + ' ' + capitalize(entry.question.answer);
    } else {
      elConsoleLetterMode.textContent = '';
      elConsoleLetterChar.textContent = '★';
      elClueTextDisplay.textContent = '';
      elHostAnswerPeek.textContent = '';
    }

    updateVoiceOnlyUI();
  }

  function updateVoiceOnlyUI() {
    const strings = t();
    const voiceOnlyActive = config.voiceOnly;

    elVoiceOnlyChipLabel.textContent = voiceOnlyActive
      ? strings.voiceOnlyActiveTag
      : strings.voiceOnlyOffTag;
    elBtnToggleVoiceOnly.classList.toggle('is-active-chip', voiceOnlyActive);

    elClueBox.classList.toggle('is-voice-only', voiceOnlyActive);
    elClueBox.classList.toggle('is-peeking', isPeekingClue);
    elHostAnswerPeek.classList.toggle('hidden', !isPeekingClue);
    elPeekBtnLabel.textContent = isPeekingClue ? strings.overrideHidePeek : strings.overridePeek;
  }

  function updateAudioStatusUI() {
    const strings = t();
    let cls = 'state-idle';
    let label = strings.manualModeStatus;

    if (matchState && matchState.phase === 'paused') {
      cls = 'state-manual';
      label = strings.micMutedStatus;
    } else if (isSpeakingClue) {
      cls = 'state-speaking';
      label = strings.speakingStatus;
    } else if (config.micEnabled && speech.isAsrSupported && micState === 'listening') {
      cls = 'state-listening';
      label = strings.listeningStatus;
    } else if (config.micEnabled && speech.isAsrSupported && micState === 'muted_for_tts') {
      cls = 'state-speaking';
      label = strings.micMutedStatus;
    } else {
      cls = 'state-manual';
      label = strings.manualModeStatus;
    }

    elAudioStatusPill.className = 'audio-status-pill ' + cls;
    elAudioStatusText.textContent = label;

    // Show "Responder ya / Answer Now" while TTS is reading so quick players can interrupt and speak immediately
    if (elBtnAnswerNow) {
      const canInterrupt =
        screen === 'game' &&
        Boolean(matchState) &&
        matchState.phase === 'playing' &&
        !isAdvancingStep &&
        isSpeakingClue;
      elBtnAnswerNow.classList.toggle('hidden', !canInterrupt);
    }
  }

  function updateTypedAnswerVisibility() {
    if (!elTypedAnswerForm) return;
    const micUnavailable = !config.micEnabled || !speech.isAsrSupported || micPermissionDenied;
    const showTyped = keyboardInputForced || micUnavailable;
    elTypedAnswerForm.classList.toggle('hidden', !showTyped);
    if (elBtnToggleKeyboard) {
      elBtnToggleKeyboard.classList.toggle('is-active-host', showTyped);
    }
  }

  function updateCapabilityBanner() {
    const strings = t();
    const notices = [];
    if (!speech.isTtsSupported) {
      notices.push(strings.ttsUnsupportedBanner);
    }
    if (config.micEnabled && !speech.isAsrSupported) {
      notices.push(strings.micUnsupportedBanner);
    } else if (config.micEnabled && micPermissionDenied) {
      notices.push(strings.micDeniedBanner);
    }
    if (notices.length > 0) {
      elCapabilityBanner.textContent = notices.join(' · ');
      elCapabilityBanner.classList.remove('hidden');
    } else {
      elCapabilityBanner.classList.add('hidden');
    }
    updateTypedAnswerVisibility();
  }

  function capitalize(word) {
    if (!word) return '';
    return word[0].toUpperCase() + word.slice(1);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== Event Wiring ====================
  function bindEvents() {
    // UI & game language switch (only available on setup screen)
    elBtnLangToggle.addEventListener('click', () => {
      if (screen !== 'setup') return;
      speech.cancelSpeech();
      config.uiLang = config.uiLang === 'es' ? 'en' : 'es';
      persistConfig();
      applyTranslations();
      trackEvent('language_change', { lang: config.uiLang });
    });

    // Player count selector (1 Player / 2 Players)
    if (elPlayerCountSwitch) {
      elPlayerCountSwitch.addEventListener('click', (e) => {
        const btn = e.target.closest('.mode-pill');
        if (!btn) return;
        config.playerCount = Number(btn.dataset.playerCount) === 1 ? 1 : 2;
        syncPlayerCountUI();
        persistConfig();
      });
    }

    // Setup inputs
    [0, 1].forEach((idx) => {
      elInputName[idx].addEventListener('input', (e) => {
        config.players[idx].name = e.target.value;
        populatePerPlayerTimeDropdowns();
        persistConfig();
      });

      const onAgeChange = (e) => {
        const parsed = Number(e.target.value);
        if (Number.isFinite(parsed)) {
          config.players[idx].age = Math.min(16, Math.max(4, Math.round(parsed)));
          persistConfig();
        }
      };
      elInputAge[idx].addEventListener('change', onAgeChange);
      elInputAge[idx].addEventListener('input', onAgeChange);
    });

    document.querySelectorAll('.type-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.playerIdx);
        const nextType = btn.dataset.playerType === 'adult' ? 'adult' : 'kid';
        config.players[idx].type = nextType;
        syncPlayerModeControls(idx);
        persistConfig();
      });
    });

    document.querySelectorAll('.level-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.playerIdx);
        const lvl = btn.dataset.adultLevel;
        if (lvl === 'easy' || lvl === 'medium' || lvl === 'hard') {
          config.players[idx].adultLevel = lvl;
          syncPlayerModeControls(idx);
          persistConfig();
        }
      });
    });

    document.querySelectorAll('.stepper-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.ageTarget);
        const delta = Number(btn.dataset.ageDelta);
        const nextAge = Math.min(16, Math.max(4, config.players[idx].age + delta));
        config.players[idx].age = nextAge;
        elInputAge[idx].value = String(nextAge);
        persistConfig();
      });
    });

    elTimePresets.addEventListener('click', (e) => {
      const btn = e.target.closest('.preset-pill');
      if (!btn) return;
      config.timePerPlayer = Number(btn.dataset.time);
      if (!config.perPlayerTimeEnabled) {
        config.playerTimes = [config.timePerPlayer, config.timePerPlayer];
        populatePerPlayerTimeDropdowns();
      }
      elTimePresets.querySelectorAll('.preset-pill').forEach((p) => {
        p.classList.toggle('is-selected', p === btn);
      });
      persistConfig();
    });

    if (elTogglePerPlayerTime) {
      elTogglePerPlayerTime.addEventListener('change', () => {
        config.perPlayerTimeEnabled = elTogglePerPlayerTime.checked;
        if (config.perPlayerTimeEnabled && config.playerTimes[0] === config.playerTimes[1]) {
          // Suggest a gentle default handicap when players are in different age/adult brackets
          const b0 = Questions.getQuestionBracket(config.players[0]);
          const b1 = Questions.getQuestionBracket(config.players[1]);
          const order = ['4-6', '7-9', '10-12', '13+', 'adult-easy', 'adult-medium', 'adult-hard'];
          const r0 = order.indexOf(b0);
          const r1 = order.indexOf(b1);
          if (r0 !== r1) {
            config.playerTimes = r0 < r1 ? [300, 180] : [180, 300];
          }
        }
        syncPerPlayerTimeUI();
        persistConfig();
      });
    }

    [0, 1].forEach((idx) => {
      if (!elSelectPlayerTime[idx]) return;
      elSelectPlayerTime[idx].addEventListener('change', (e) => {
        config.playerTimes[idx] = Number(e.target.value);
        persistConfig();
      });
    });

    elToggleNye.addEventListener('change', () => {
      config.includeNye = elToggleNye.checked;
      persistConfig();
    });

    elToggleSimplify.addEventListener('change', () => {
      config.simplifyYounger = elToggleSimplify.checked;
      persistConfig();
    });

    elToggleVoiceOnly.addEventListener('change', () => {
      config.voiceOnly = elToggleVoiceOnly.checked;
      persistConfig();
    });

    elToggleCamera.addEventListener('change', () => {
      config.cameraEnabled = elToggleCamera.checked;
      persistConfig();
    });

    elToggleMic.addEventListener('change', () => {
      config.micEnabled = elToggleMic.checked;
      persistConfig();
    });

    elToggleSoundFx.addEventListener('change', () => {
      config.soundEffects = elToggleSoundFx.checked;
      persistConfig();
    });

    elSelectVoice.addEventListener('change', () => {
      setActiveVoiceURI(elSelectVoice.value);
      persistConfig();
    });

    elRangeRate.addEventListener('input', () => {
      config.speechRate = Number(elRangeRate.value);
      elRateVal.textContent = config.speechRate.toFixed(2) + 'x';
      persistConfig();
    });

    elRangePitch.addEventListener('input', () => {
      config.speechPitch = Number(elRangePitch.value);
      elPitchVal.textContent = config.speechPitch.toFixed(2);
      persistConfig();
    });

    elBtnTestVoice.addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playTurnChime();
      speech.speak(t().testVoiceSample);
    });

    function handleStartMatchTrigger(e) {
      if (e) e.preventDefault();
      if (screen !== 'setup') return;
      persistConfig();
      startNewMatch(false);
    }

    elSetupForm.addEventListener('submit', handleStartMatchTrigger);
    if (elBtnStartMatch) {
      elBtnStartMatch.addEventListener('click', handleStartMatchTrigger);
    }
    elSetupForm.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target && e.target.tagName === 'INPUT' && e.target.type === 'text') {
        handleStartMatchTrigger(e);
      }
    });

    // Game top bar controls
    elBtnToggleVoiceOnly.addEventListener('click', () => {
      config.voiceOnly = !config.voiceOnly;
      elToggleVoiceOnly.checked = config.voiceOnly;
      if (!config.voiceOnly) isPeekingClue = false;
      persistConfig();
      trackEvent('rosco_input_mode', {
        control: 'voice_only',
        enabled: Boolean(config.voiceOnly)
      });
    });

    elBtnPause.addEventListener('click', () => {
      if (matchState && matchState.phase === 'paused') {
        resumeMatch();
      } else {
        pauseMatch();
      }
    });

    elBtnRestart.addEventListener('click', () => {
      startNewMatch(true);
    });

    elBtnToSetup.addEventListener('click', () => {
      setScreen('setup');
      syncSetupFormFromConfig();
    });

    // Replay, Interrupt-to-Answer & Host Override buttons
    if (elBtnAnswerNow) {
      elBtnAnswerNow.addEventListener('click', () => {
        interruptAndAnswerNow();
      });
    }

    elBtnReplayClue.addEventListener('click', () => {
      if (matchState && matchState.phase === 'playing') {
        deliverCurrentClue(false);
      }
    });

    elBtnCorrect.addEventListener('click', () => applyOutcome('correct'));
    elBtnWrong.addEventListener('click', () => applyOutcome('wrong'));
    elBtnPass.addEventListener('click', () => applyOutcome('pass'));
    elBtnUndo.addEventListener('click', () => handleUndo());
    elBtnPeek.addEventListener('click', () => {
      isPeekingClue = !isPeekingClue;
      updateVoiceOnlyUI();
    });

    if (elBtnToggleKeyboard) {
      elBtnToggleKeyboard.addEventListener('click', () => {
        keyboardInputForced = !keyboardInputForced;
        updateTypedAnswerVisibility();
        trackEvent('rosco_input_mode', {
          control: 'keyboard_fallback',
          enabled: Boolean(keyboardInputForced)
        });
        if (keyboardInputForced && elInputTypedAnswer) {
          elInputTypedAnswer.focus();
        }
      });
    }

    if (elTypedAnswerForm && elInputTypedAnswer) {
      elTypedAnswerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = (elInputTypedAnswer.value || '').trim();
        if (!val) return;
        elInputTypedAnswer.value = '';
        evaluateAndProcessInput(val, [val]);
      });
    }

    // Overlays
    elBtnTransitionGo.addEventListener('click', () => skipTurnTransitionNow());
    elBtnTransitionUndo.addEventListener('click', () => handleUndo());
    elBtnResumeMatch.addEventListener('click', () => resumeMatch());
    elBtnPauseSetup.addEventListener('click', () => {
      setScreen('setup');
      syncSetupFormFromConfig();
    });

    // Summary actions
    elBtnRematch.addEventListener('click', () => startNewMatch(true));
    elBtnSummarySetup.addEventListener('click', () => {
      setScreen('setup');
      syncSetupFormFromConfig();
    });
    elBtnToggleReview.addEventListener('click', () => {
      reviewOpen = !reviewOpen;
      renderSummaryScreen();
    });

    // Keyboard Shortcuts for Adult Host / Fast Control
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && elOverlayInstallIos && !elOverlayInstallIos.classList.contains('hidden')) {
        e.preventDefault();
        closeInstallIosModal();
        return;
      }
      if (screen !== 'game' || !matchState) return;
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();

      if (key === 'escape') {
        e.preventDefault();
        if (matchState.phase === 'paused') {
          resumeMatch();
        } else {
          pauseMatch();
        }
        return;
      }

      if (matchState.phase === 'transition') {
        if (key === 'enter' || key === ' ') {
          e.preventDefault();
          skipTurnTransitionNow();
        } else if (key === 'z') {
          e.preventDefault();
          handleUndo();
        }
        return;
      }

      if (matchState.phase !== 'playing') return;

      if (key === 'enter') {
        if (isSpeakingClue) {
          e.preventDefault();
          interruptAndAnswerNow();
        }
      } else if (key === 'c' || key === '1') {
        e.preventDefault();
        applyOutcome('correct');
      } else if (key === 'w' || key === '2') {
        e.preventDefault();
        applyOutcome('wrong');
      } else if (key === 'p' || key === ' ') {
        e.preventDefault();
        applyOutcome('pass');
      } else if (key === 'r') {
        e.preventDefault();
        deliverCurrentClue(false);
      } else if (key === 'z') {
        e.preventDefault();
        handleUndo();
      } else if (key === 'v') {
        e.preventDefault();
        isPeekingClue = !isPeekingClue;
        updateVoiceOnlyUI();
      }
    });

    // Re-acquire Screen Wake Lock if user returns to an active match on tablet/mobile
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && screen === 'game' && matchState && matchState.phase === 'playing') {
        acquireWakeLock();
      }
    });

    // Stop camera, speech & wake lock cleanly if user closes tab
    window.addEventListener('beforeunload', () => {
      speech.stopAll();
      camera.stop();
      releaseWakeLock();
    });

    // Mobile PWA install button & iOS home-screen guide modal
    if (elBtnInstallApp) {
      elBtnInstallApp.addEventListener('click', () => {
        handleInstallAppClick();
      });
    }

    if (elBtnInstallIosClose) {
      elBtnInstallIosClose.addEventListener('click', () => {
        closeInstallIosModal();
      });
    }

    if (elOverlayInstallIos) {
      elOverlayInstallIos.addEventListener('click', (e) => {
        if (e.target === elOverlayInstallIos) {
          closeInstallIosModal();
        }
      });
    }
  }

  // ==================== Mobile App Shortcut / PWA Support ====================
  function isStandaloneMode() {
    const mqStandalone =
      typeof window.matchMedia === 'function' &&
      (window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        window.matchMedia('(display-mode: minimal-ui)').matches);
    const iosStandalone = typeof window.navigator !== 'undefined' && window.navigator.standalone === true;
    return Boolean(mqStandalone || iosStandalone);
  }

  function isIosMobileBrowser() {
    if (typeof window.navigator === 'undefined') return false;
    const ua = String(window.navigator.userAgent || '');
    const isIosUa = /iphone|ipad|ipod/i.test(ua);
    const isIpadOs = window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1;
    return isIosUa || isIpadOs;
  }

  function updateHubBackLinkVisibility() {
    if (!elBtnBackHub) return;
    elBtnBackHub.classList.toggle('hidden', isStandaloneMode());
  }

  function updateInstallButtonVisibility() {
    if (!elInstallAppWrap) return;
    if (isStandaloneMode()) {
      elInstallAppWrap.classList.add('hidden');
      return;
    }
    const canInstall = Boolean(deferredInstallPrompt) || isIosMobileBrowser();
    elInstallAppWrap.classList.toggle('hidden', !canInstall);
  }

  function updateStandaloneUI() {
    updateHubBackLinkVisibility();
    updateInstallButtonVisibility();
  }

  function openInstallIosModal() {
    if (!elOverlayInstallIos) return;
    elOverlayInstallIos.classList.remove('hidden');
  }

  function closeInstallIosModal() {
    if (!elOverlayInstallIos) return;
    elOverlayInstallIos.classList.add('hidden');
  }

  async function handleInstallAppClick() {
    if (deferredInstallPrompt) {
      const promptEvent = deferredInstallPrompt;
      deferredInstallPrompt = null;
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        trackEvent('rosco_pwa_install', {
          platform: 'native_prompt',
          outcome: choice && choice.outcome ? choice.outcome : 'unknown'
        });
      } catch (_err) {
        // Ignore cancelled or unavailable prompt errors
      }
      updateInstallButtonVisibility();
      return;
    }

    if (isIosMobileBrowser()) {
      trackEvent('rosco_pwa_install', {
        platform: 'ios_guide',
        outcome: 'guide_opened'
      });
      openInstallIosModal();
    }
  }

  function initPwaSupport() {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      updateInstallButtonVisibility();
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      closeInstallIosModal();
      updateStandaloneUI();
      trackEvent('rosco_pwa_install', {
        platform: 'native_prompt',
        outcome: 'installed'
      });
    });

    if (typeof window.matchMedia === 'function') {
      ['(display-mode: standalone)', '(display-mode: fullscreen)', '(display-mode: minimal-ui)'].forEach((query) => {
        const mq = window.matchMedia(query);
        if (mq && typeof mq.addEventListener === 'function') {
          mq.addEventListener('change', updateStandaloneUI);
        }
      });
    }

    updateStandaloneUI();

    // Register Service Worker over HTTPS or localhost (never over file://)
    const isSecureHost =
      window.location &&
      (window.location.protocol === 'https:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1');
    if (isSecureHost && typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      const registerSw = () => {
        navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
      };
      if (document.readyState === 'complete') {
        registerSw();
      } else {
        window.addEventListener('load', registerSw, { once: true });
      }
    }
  }

  // ==================== Boot ====================
  function init() {
    try {
      applyTranslations();
    } catch (_err) {
      // Ensure controls still bind even if voice/translation init encounters a browser quirk
    }
    try {
      syncSetupFormFromConfig();
    } catch (_err) {
      // Ignore partial sync errors
    }
    bindEvents();
    initPwaSupport();
    setScreen('setup');
    global.RoscoKids._appBooted = true;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
