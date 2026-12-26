(function (global) {
  'use strict';

  const SPOKEN_LETTER_NAMES = {
    A: 'a',
    B: 'be',
    C: 'ce',
    D: 'de',
    E: 'e',
    F: 'efe',
    G: 'ge',
    H: 'hache',
    I: 'i',
    J: 'jota',
    K: 'ka',
    L: 'ele',
    M: 'eme',
    N: 'ene',
    'Ñ': 'eñe',
    O: 'o',
    P: 'pe',
    Q: 'cú',
    R: 'erre',
    S: 'ese',
    T: 'te',
    U: 'u',
    V: 'uve',
    W: 'uve doble',
    X: 'equis',
    Y: 'i griega',
    Z: 'zeta'
  };

  const SPOKEN_LETTER_NAMES_EN = {
    A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F', G: 'G', H: 'H', I: 'I',
    J: 'J', K: 'K', L: 'L', M: 'M', N: 'N', O: 'O', P: 'P', Q: 'Q', R: 'R',
    S: 'S', T: 'T', U: 'U', V: 'V', W: 'W', X: 'X', Y: 'Y', Z: 'Z'
  };

  const SPOKEN_LETTER_NAMES_BY_LANG = {
    es: SPOKEN_LETTER_NAMES,
    en: SPOKEN_LETTER_NAMES_EN
  };

  const TRANSLATIONS = {
    es: {
      appTitle: 'RoscoKids',
      appSubtitle: 'Juego del Rosco por voz para 1 o 2 jugadores',
      backHubBtn: '← Todos los juegos',
      backHubAria: 'Volver al catálogo de pgarevalo-games',
      installAppBtn: 'Instalar como app',
      installAppAria: 'Crear acceso directo en la pantalla de inicio',
      installIosTitle: 'Instalar RoscoKids',
      installIosSubtitle: 'Añade un acceso directo a tu pantalla de inicio para abrirlo como una app:',
      installIosStep1: 'Pulsa el botón Compartir (⬆) en la barra del navegador.',
      installIosStep2: 'Elige «Añadir a pantalla de inicio» y pulsa «Añadir».',
      installIosCloseBtn: 'Entendido',
      langToggleLabel: 'ES / EN',
      setupHeading: 'Prepara tu Rosco',
      setupSubheading: 'Juega en solitario contra el reloj o en duelo de 2 jugadores, con pistas habladas adaptadas a cada perfil.',
      modeLabel: 'Modo de juego',
      mode1Player: '1 Jugador',
      mode2Players: '2 Jugadores',
      contestantsTitle: 'Concursantes',
      player1Label: 'Jugador 1',
      player2Label: 'Jugador 2',
      defaultPlayer1: 'Jugador 1',
      defaultPlayer2: 'Jugador 2',
      nameLabel: 'Nombre (opcional)',
      namePlaceholder1: 'Ej. Lucía',
      namePlaceholder2: 'Ej. Mateo',
      ageLabel: 'Edad',
      yearsSuffix: 'años',
      playerTypeKid: 'Niño / Joven',
      playerTypeAdult: 'Adulto',
      adultLevelLabel: 'Nivel de dificultad',
      adultLabel: 'Adulto',
      adultLevels: {
        easy: 'Fácil',
        medium: 'Medio',
        hard: 'Difícil'
      },
      bracketNames: {
        '4-6': 'Pequeños (4–6)',
        '7-9': 'Exploradores (7–9)',
        '10-12': 'Aventureros (10–12)',
        '13+': 'Expertos (13–16)',
        'adult-easy': 'Adulto · Fácil',
        'adult-medium': 'Adulto · Medio',
        'adult-hard': 'Adulto · Difícil'
      },
      wheelOptionsTitle: 'Reglas del Rosco',
      timePerPlayerLabel: 'Tiempo por jugador',
      perPlayerTimeLabel: 'Tiempo distinto por jugador (ventaja)',
      perPlayerTimeHint: 'Ideal para duelos niño vs adulto o edades distintas',
      secondsShort: 'seg',
      unlimitedLabel: 'Sin límite',
      unlimitedShort: '∞ Sin límite',
      includeNyeLabel: 'Incluir la letra Ñ',
      includeNyeHint: 'Rosco completo español de 27 letras',
      simplifyYoungerLabel: 'Simplificar letras difíciles (K, W, X) para peques (4–7 años)',
      simplifyYoungerHint: 'Aplica solo al jugador de 7 años o menos',
      voiceAndMediaTitle: 'Voz, cámara y micrófono',
      voiceOnlyLabel: 'Modo solo voz (ocultar pista escrita)',
      voiceOnlyHint: 'Los niños escuchan en lugar de leer',
      cameraLabel: 'Cámara en el centro del rosco',
      cameraHint: 'Muestra al concursante activo en directo',
      micLabel: 'Micrófono (reconocimiento de voz)',
      micHint: 'Escucha respuestas y detecta «paso», «siguiente» o «repetir»',
      soundFxLabel: 'Efectos de sonido',
      soundFxHint: 'Tonos de acierto, fallo, turno y tiempo',
      voiceSelectLabel: 'Voz en español',
      voiceDefaultOption: 'Automática (Español es-ES)',
      noSpanishVoices: 'Voz del navegador (sin voz es-ES específica)',
      noVoicesForLang: 'Voz del navegador (sin voz es-ES específica)',
      speechRateLabel: 'Velocidad de voz',
      speechPitchLabel: 'Tono de voz',
      testVoiceBtn: 'Probar voz',
      testVoiceSample: '¡Hola! Bienvenidos a RoscoKids. Empieza por la a: animal que hace miel.',
      startMatchBtn: '¡Empezar partida!',
      preparingMediaBtn: 'Solicitando permisos...',
      micDeniedBanner: 'Permiso de micrófono denegado. Puedes jugar usando los controles manuales o atajos de teclado.',
      setupSavedHint: 'La configuración se guarda automáticamente en este navegador.',

      // Header & Controls
      pauseBtn: 'Pausa',
      resumeBtn: 'Reanudar',
      restartBtn: 'Reiniciar',
      setupBtn: 'Ajustes',
      voiceOnlyActiveTag: 'Solo voz',
      voiceOnlyOffTag: 'Texto visible',

      // Wheel & Arena
      activeTurnTag: 'EN TURNO',
      waitingTurnTag: 'EN PAUSA',
      finishedTag: 'TERMINADO',
      timedOutTag: 'SIN TIEMPO',
      roundPrefix: 'Vuelta',
      correctShort: 'Aciertos',
      wrongShort: 'Fallos',
      remainingShort: 'Restantes',
      startsWith: 'Empieza por',
      containsLetter: 'Contiene la',
      listenPrompt: 'Escucha la pista con atención...',
      replayAudioBtn: 'Repetir audio',
      answerNowBtn: 'Responder ya',
      speakingStatus: 'Leyendo pista...',
      listeningStatus: 'Escuchando tu respuesta...',
      micMutedStatus: 'Micrófono pausado',
      manualModeStatus: 'Modo manual activo',
      micUnsupportedBanner: 'Tu navegador no admite reconocimiento de voz. Usa los controles manuales o atajos de teclado.',
      ttsUnsupportedBanner: 'Tu navegador no admite síntesis de voz. Se mostrará el texto de la pista.',
      cameraOffLabel: 'Cámara desactivada',
      cameraDeniedLabel: 'Sin permiso de cámara',
      cameraUnavailableLabel: 'Cámara no detectada',
      retryCameraBtn: 'Activar cámara',
      transcriptLabel: 'Lo que se escucha',
      transcriptPlaceholder: 'Di tu respuesta, «paso» o «repetir»...',
      transcriptManualPlaceholder: 'Escribe tu respuesta abajo o usa el control del presentador.',
      typedPlaceholder: 'Escribe tu respuesta aquí (o «paso» / «repetir»)...',
      typedSubmitBtn: 'Enviar',
      overrideKeyboard: 'Teclado',
      feedbackReplay: 'Repitiendo pista...',

      // Feedback
      feedbackCorrect: '¡Correcto!',
      feedbackWrong: '¡Fallo!',
      feedbackWas: 'Era:',
      feedbackPass: '¡Paso!',
      feedbackTimeout: '¡Se acabó el tiempo!',
      feedbackLastLetter: '¡Última letra pendiente!',
      feedbackWheelDone: '¡Rosco completado!',
      feedbackUndone: 'Última acción deshecha',

      // Host Overrides
      hostBarTitle: 'Control del presentador',
      overrideCorrect: 'Acierto',
      overrideWrong: 'Fallo',
      overridePass: 'Paso',
      overrideReplay: 'Repetir',
      overrideUndo: 'Deshacer',
      overridePeek: 'Ver pista',
      overrideHidePeek: 'Ocultar',
      peekAnswerPrefix: 'Respuesta:',

      // Turn Transition Banner
      nextTurnLabel: 'Siguiente turno',
      soloStartLabel: '¡A por el Rosco!',
      turnReadyBtn: '¡Listo ahora!',
      turnLetterPreview: 'Letra actual:',
      turnRemainingTime: 'Tiempo:',
      turnContinueSamePlayer: '¡Sigues tú!',

      // Pause Overlay
      pausedTitle: 'Partida en pausa',
      pausedSubtitle: 'El reloj y el micrófono están detenidos.',
      continueMatchBtn: 'Continuar partida',
      backToSetupBtn: 'Volver a configuración',

      // Summary Screen
      matchOverBadge: 'Fin de la partida',
      winnerBanner: '¡Gana {name}!',
      tieBanner: '¡Empate técnico!',
      soloPerfectBanner: '¡Rosco completado, {name}!',
      soloFinishBanner: '¡Buen trabajo, {name}!',
      soloBadgePerfect: 'ROSCO COMPLETO',
      soloBadgeDone: 'RESULTADO',
      newRecordBadge: '¡NUEVO RÉCORD!',
      bestRecordPrefix: 'Mejor récord:',
      summaryCorrect: 'Aciertos',
      summaryWrong: 'Fallos',
      summaryUnanswered: 'Sin responder',
      summaryTimeLeft: 'Tiempo restante',
      summaryCompletion: 'Completado',
      reviewAnswersBtn: 'Ver respuestas del rosco',
      hideAnswersBtn: 'Ocultar respuestas',
      rematchBtn: '¡Revancha!',
      newSetupBtn: 'Cambiar jugadores',
      statusCorrect: 'Acierto',
      statusWrong: 'Fallo',
      statusPassed: 'Pasada',
      statusPending: 'Sin jugar'
    },
    en: {
      appTitle: 'RoscoKids',
      appSubtitle: 'Voice-first alphabet wheel for 1 or 2 players',
      backHubBtn: '← All Games',
      backHubAria: 'Back to pgarevalo-games hub',
      installAppBtn: 'Install as App',
      installAppAria: 'Add shortcut to home screen',
      installIosTitle: 'Install RoscoKids',
      installIosSubtitle: 'Add a shortcut to your home screen to open it like an app:',
      installIosStep1: 'Tap the Share button (⬆) in your browser toolbar.',
      installIosStep2: 'Choose "Add to Home Screen" and tap "Add".',
      installIosCloseBtn: 'Got it',
      langToggleLabel: 'ES / EN',
      setupHeading: 'Set Up Your Alphabet Wheel',
      setupSubheading: 'Play solo against the clock or face off in a 2-player duel with spoken clues tailored to each player.',
      modeLabel: 'Game mode',
      mode1Player: '1 Player',
      mode2Players: '2 Players',
      contestantsTitle: 'Contestants',
      player1Label: 'Player 1',
      player2Label: 'Player 2',
      defaultPlayer1: 'Player 1',
      defaultPlayer2: 'Player 2',
      nameLabel: 'Name (optional)',
      namePlaceholder1: 'e.g. Lucia',
      namePlaceholder2: 'e.g. Mateo',
      ageLabel: 'Age',
      yearsSuffix: 'yrs',
      playerTypeKid: 'Kid / Teen',
      playerTypeAdult: 'Adult',
      adultLevelLabel: 'Difficulty level',
      adultLabel: 'Adult',
      adultLevels: {
        easy: 'Easy',
        medium: 'Medium',
        hard: 'Hard'
      },
      bracketNames: {
        '4-6': 'Little Kids (4–6)',
        '7-9': 'Explorers (7–9)',
        '10-12': 'Adventurers (10–12)',
        '13+': 'Experts (13–16)',
        'adult-easy': 'Adult · Easy',
        'adult-medium': 'Adult · Medium',
        'adult-hard': 'Adult · Hard'
      },
      wheelOptionsTitle: 'Wheel Rules',
      timePerPlayerLabel: 'Time per player',
      perPlayerTimeLabel: 'Custom time per player (handicap)',
      perPlayerTimeHint: 'Great for kid-vs-adult or mixed-age duels',
      secondsShort: 'sec',
      unlimitedLabel: 'No limit',
      unlimitedShort: '∞ No limit',
      includeNyeLabel: 'Include letter Ñ',
      includeNyeHint: 'Full 27-letter Spanish alphabet wheel',
      simplifyYoungerLabel: 'Simplify hard letters (Q, X, Z) for younger kids (4–7)',
      simplifyYoungerHint: 'Applies only to players aged 7 or younger',
      voiceAndMediaTitle: 'Voice, Camera & Mic',
      voiceOnlyLabel: 'Voice-only clue mode (hide written clue)',
      voiceOnlyHint: 'Kids listen instead of reading',
      cameraLabel: 'Live camera inside active wheel',
      cameraHint: 'Displays the active contestant in the center hub',
      micLabel: 'Microphone (voice recognition)',
      micHint: 'Captures English answers & detects "pass", "next", or "repeat"',
      soundFxLabel: 'Sound effects',
      soundFxHint: 'Turn chime, correct, wrong, pass & timeout cues',
      voiceSelectLabel: 'English voice',
      voiceDefaultOption: 'Automatic (English)',
      noSpanishVoices: 'Browser default voice (no dedicated English voice)',
      noVoicesForLang: 'Browser default voice (no dedicated English voice)',
      speechRateLabel: 'Speech rate',
      speechPitchLabel: 'Speech pitch',
      testVoiceBtn: 'Test voice',
      testVoiceSample: 'Hello! Welcome to RoscoKids. Starts with the letter B: a yellow and black insect that makes honey.',
      startMatchBtn: 'Start Match',
      preparingMediaBtn: 'Requesting permissions...',
      micDeniedBanner: 'Microphone permission was denied. You can play using the manual controls or keyboard shortcuts.',
      setupSavedHint: 'Settings are automatically saved in this browser.',

      // Header & Controls
      pauseBtn: 'Pause',
      resumeBtn: 'Resume',
      restartBtn: 'Restart',
      setupBtn: 'Setup',
      voiceOnlyActiveTag: 'Voice-only',
      voiceOnlyOffTag: 'Text visible',

      // Wheel & Arena
      activeTurnTag: 'ACTIVE TURN',
      waitingTurnTag: 'PAUSED',
      finishedTag: 'FINISHED',
      timedOutTag: 'TIME UP',
      roundPrefix: 'Round',
      correctShort: 'Correct',
      wrongShort: 'Wrong',
      remainingShort: 'Left',
      startsWith: 'Starts with',
      containsLetter: 'Contains',
      listenPrompt: 'Listen carefully to the clue...',
      replayAudioBtn: 'Replay Audio',
      answerNowBtn: 'Answer Now',
      speakingStatus: 'Speaking clue...',
      listeningStatus: 'Listening for answer...',
      micMutedStatus: 'Mic paused',
      manualModeStatus: 'Manual mode',
      micUnsupportedBanner: 'Speech recognition is unavailable in this browser. Use manual controls or keyboard shortcuts.',
      ttsUnsupportedBanner: 'Speech synthesis is unavailable in this browser. Written clues are shown instead.',
      cameraOffLabel: 'Camera off',
      cameraDeniedLabel: 'Camera permission denied',
      cameraUnavailableLabel: 'No camera detected',
      retryCameraBtn: 'Enable camera',
      transcriptLabel: 'Live transcript',
      transcriptPlaceholder: 'Say your answer, "pass", or "repeat"...',
      transcriptManualPlaceholder: 'Type your answer below or use the host controls.',
      typedPlaceholder: 'Type your answer here (or "pass" / "repeat")...',
      typedSubmitBtn: 'Submit',
      overrideKeyboard: 'Keyboard',
      feedbackReplay: 'Replaying clue...',

      // Feedback
      feedbackCorrect: 'Correct!',
      feedbackWrong: 'Wrong!',
      feedbackWas: 'Answer:',
      feedbackPass: 'Pass!',
      feedbackTimeout: 'Time is up!',
      feedbackLastLetter: 'Last remaining letter!',
      feedbackWheelDone: 'Wheel completed!',
      feedbackUndone: 'Last action undone',

      // Host Overrides
      hostBarTitle: 'Host Controls',
      overrideCorrect: 'Correct',
      overrideWrong: 'Wrong',
      overridePass: 'Pass',
      overrideReplay: 'Replay Clue',
      overrideUndo: 'Undo',
      overridePeek: 'Peek Clue',
      overrideHidePeek: 'Hide',
      peekAnswerPrefix: 'Answer:',

      // Turn Transition Banner
      nextTurnLabel: 'Up Next',
      soloStartLabel: 'Solo Challenge',
      turnReadyBtn: 'Go Now',
      turnLetterPreview: 'Active letter:',
      turnRemainingTime: 'Time:',
      turnContinueSamePlayer: 'Still your turn!',

      // Pause Overlay
      pausedTitle: 'Match Paused',
      pausedSubtitle: 'Clock and microphone are paused.',
      continueMatchBtn: 'Continue Match',
      backToSetupBtn: 'Back to Setup',

      // Summary Screen
      matchOverBadge: 'Match Complete',
      winnerBanner: '{name} Wins!',
      tieBanner: "It's a Tie!",
      soloPerfectBanner: 'Full Wheel Complete, {name}!',
      soloFinishBanner: 'Great Job, {name}!',
      soloBadgePerfect: 'PERFECT WHEEL',
      soloBadgeDone: 'SCORE',
      newRecordBadge: 'NEW RECORD!',
      bestRecordPrefix: 'Best record:',
      summaryCorrect: 'Correct',
      summaryWrong: 'Wrong',
      summaryUnanswered: 'Unanswered',
      summaryTimeLeft: 'Remaining Time',
      summaryCompletion: 'Completion',
      reviewAnswersBtn: 'Review All Answers',
      hideAnswersBtn: 'Hide Answers',
      rematchBtn: 'Rematch',
      newSetupBtn: 'Back to Setup',
      statusCorrect: 'Correct',
      statusWrong: 'Wrong',
      statusPassed: 'Passed',
      statusPending: 'Unplayed'
    }
  };

  function getStrings(lang) {
    return TRANSLATIONS[lang] || TRANSLATIONS.es;
  }

  function formatSpokenClue(question, lang) {
    const resolvedLang = (lang || (question && question.lang) || 'es') === 'en' ? 'en' : 'es';
    if (resolvedLang === 'en') {
      const letterName = SPOKEN_LETTER_NAMES_EN[question.letter] || question.letter;
      const prefix =
        question.matchType === 'contains'
          ? 'Contains the letter ' + letterName + ':'
          : 'Starts with the letter ' + letterName + ':';
      return prefix + ' ' + question.clue;
    }
    const letterName = SPOKEN_LETTER_NAMES[question.letter] || question.letter;
    const prefix =
      question.matchType === 'contains'
        ? 'Contiene la ' + letterName + ':'
        : 'Empieza por la ' + letterName + ':';
    return prefix + ' ' + question.clue;
  }

  function formatSpokenTurn(playerName, lang) {
    if (lang === 'en') {
      return playerName + "'s turn.";
    }
    return 'Turno de ' + playerName + '.';
  }

  function formatSpokenReveal(answer, lang) {
    if (lang === 'en') {
      return 'The answer was ' + answer + '.';
    }
    return 'Era ' + answer + '.';
  }

  const api = {
    SPOKEN_LETTER_NAMES,
    SPOKEN_LETTER_NAMES_EN,
    SPOKEN_LETTER_NAMES_BY_LANG,
    TRANSLATIONS,
    getStrings,
    formatSpokenClue,
    formatSpokenTurn,
    formatSpokenReveal
  };

  global.RoscoKids = global.RoscoKids || {};
  global.RoscoKids.I18n = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
