'use strict';

const assert = require('assert');
const I18n = require('../js/i18n.js');
const Storage = require('../js/storage.js');
const Questions = require('../js/questions.js');
const Matcher = require('../js/matcher.js');
const Engine = require('../js/gameEngine.js');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log('  ✓', name);
    passed++;
  } catch (err) {
    console.error('  ✕', name);
    console.error('   ', err && err.stack ? err.stack : err);
    failed++;
  }
}

console.log('\n1. Question Bank Integrity Tests');

test('All 7 brackets cover all 27 Spanish letters with >= 21 clues per letter per bracket (>= 147 per letter total)', () => {
  const brackets = ['4-6', '7-9', '10-12', '13+', 'adult-easy', 'adult-medium', 'adult-hard'];
  assert.strictEqual(Questions.ALPHABET_FULL.length, 27);
  assert.strictEqual(Questions.ALPHABET_NO_NYE.length, 26);

  let totalQuestions = 0;
  for (const letter of Questions.ALPHABET_FULL) {
    let perLetterAcrossAllBrackets = 0;
    for (const bracket of brackets) {
      assert.ok(Questions.QUESTION_BANK[bracket], 'Missing bracket ' + bracket);
      const list = Questions.QUESTION_BANK[bracket][letter];
      assert.ok(
        Array.isArray(list) && list.length >= 21,
        `Bracket ${bracket} letter ${letter} must have >= 21 questions (got ${list ? list.length : 0})`
      );
      perLetterAcrossAllBrackets += list.length;
      totalQuestions += list.length;
    }
    assert.ok(
      perLetterAcrossAllBrackets >= 147,
      `Letter ${letter} must have >= 147 total clues across brackets (got ${perLetterAcrossAllBrackets})`
    );
  }
  assert.ok(totalQuestions >= 3969, `Expected >= 3969 total questions, got ${totalQuestions}`);
});

test('Every question strictly satisfies its letter rule (starts/contains), preserves Ñ, and does not leak its answer in the clue', () => {
  for (const bracket of Object.keys(Questions.QUESTION_BANK)) {
    const seenAnswersInBracket = new Set();
    for (const letter of Questions.ALPHABET_FULL) {
      const targetLetter = Matcher.normalizeText(letter);
      const list = Questions.QUESTION_BANK[bracket][letter];

      for (const q of list) {
        assert.ok(q.id, 'Question missing id');
        assert.strictEqual(q.letter, letter);
        assert.strictEqual(q.bracket, bracket);
        assert.ok(q.matchType === 'starts' || q.matchType === 'contains', `Invalid matchType on ${q.id}`);

        const normAns = Matcher.normalizeText(q.answer);
        assert.ok(normAns.length > 0, `Empty answer on ${q.id}`);
        assert.ok(!seenAnswersInBracket.has(normAns), `Duplicate answer "${normAns}" inside bracket ${bracket}`);
        seenAnswersInBracket.add(normAns);

        if (q.matchType === 'starts') {
          assert.strictEqual(
            normAns[0],
            targetLetter,
            `starts-with mismatch on ${q.id}: answer "${q.answer}" (${normAns}) does not start with "${letter}"`
          );
        } else {
          assert.ok(
            normAns.includes(targetLetter),
            `contains mismatch on ${q.id}: answer "${q.answer}" (${normAns}) does not contain "${letter}"`
          );
        }

        // Clue should never literally contain the exact answer word as a standalone token
        const normClue = Matcher.normalizeText(q.clue);
        const paddedClue = ' ' + normClue + ' ';
        assert.ok(
          !paddedClue.includes(' ' + normAns + ' '),
          `Clue leaks answer on ${q.id}: "${q.clue}" contains "${q.answer}"`
        );
      }
    }
  }
});

test('Age bracket mapping and wheel simplification work strictly by age', () => {
  assert.strictEqual(Questions.getAgeBracket(4), '4-6');
  assert.strictEqual(Questions.getAgeBracket(6), '4-6');
  assert.strictEqual(Questions.getAgeBracket(7), '7-9');
  assert.strictEqual(Questions.getAgeBracket(9), '7-9');
  assert.strictEqual(Questions.getAgeBracket(10), '10-12');
  assert.strictEqual(Questions.getAgeBracket(12), '10-12');
  assert.strictEqual(Questions.getAgeBracket(13), '13+');
  assert.strictEqual(Questions.getAgeBracket(16), '13+');

  // Younger player (5) with simplifyYounger ON skips K, W, X -> 24 letters (with Ñ) or 23 (without Ñ)
  const youngSimple = Questions.getWheelLetters(5, { includeNye: true, simplifyYounger: true });
  assert.strictEqual(youngSimple.length, 24);
  assert.ok(!youngSimple.includes('K') && !youngSimple.includes('W') && !youngSimple.includes('X'));
  assert.ok(youngSimple.includes('Ñ'));

  const youngSimpleNoNye = Questions.getWheelLetters(5, { includeNye: false, simplifyYounger: true });
  assert.strictEqual(youngSimpleNoNye.length, 23);
  assert.ok(!youngSimpleNoNye.includes('Ñ'));

  // Older player (10) still gets all 27 letters even when simplifyYounger is ON
  const olderFull = Questions.getWheelLetters(10, { includeNye: true, simplifyYounger: true });
  assert.strictEqual(olderFull.length, 27);

  // English wheel never includes Ñ (26 letters) and simplifies Q, X, Z (not K, W, X) for younger kids (4-7)
  const enOlder = Questions.getWheelLetters(10, { lang: 'en', includeNye: true, simplifyYounger: true });
  assert.strictEqual(enOlder.length, 26);
  assert.ok(!enOlder.includes('Ñ'));
  assert.ok(enOlder.includes('Q') && enOlder.includes('X') && enOlder.includes('Z'));

  const enYoungSimple = Questions.getWheelLetters(5, { lang: 'en', includeNye: true, simplifyYounger: true });
  assert.strictEqual(enYoungSimple.length, 23);
  assert.ok(!enYoungSimple.includes('Ñ'));
  assert.ok(!enYoungSimple.includes('Q') && !enYoungSimple.includes('X') && !enYoungSimple.includes('Z'));
  assert.ok(enYoungSimple.includes('K') && enYoungSimple.includes('W'));

  // Adult in English always gets all 26 letters even with simplifyYounger ON
  const enAdult = Questions.getWheelLetters({ type: 'adult', age: 5, adultLevel: 'hard' }, { lang: 'en', includeNye: true, simplifyYounger: true });
  assert.strictEqual(enAdult.length, 26);
  assert.ok(!enAdult.includes('Ñ'));
});

test('All 7 English brackets cover all 26 A–Z letters (no Ñ) with >= 21 clues per letter per bracket (>= 3822 total)', () => {
  const brackets = ['4-6', '7-9', '10-12', '13+', 'adult-easy', 'adult-medium', 'adult-hard'];
  const enBank = Questions.getQuestionBank('en');
  assert.strictEqual(Questions.ALPHABET_EN.length, 26);
  assert.ok(!Questions.ALPHABET_EN.includes('Ñ'));

  let totalQuestions = 0;
  for (const letter of Questions.ALPHABET_EN) {
    let perLetterAcrossAllBrackets = 0;
    for (const bracket of brackets) {
      assert.ok(enBank[bracket], 'Missing English bracket ' + bracket);
      assert.strictEqual(enBank[bracket]['Ñ'], undefined, `English bracket ${bracket} must not have Ñ`);
      const list = enBank[bracket][letter];
      assert.ok(
        Array.isArray(list) && list.length >= 21,
        `English bracket ${bracket} letter ${letter} must have >= 21 questions (got ${list ? list.length : 0})`
      );
      perLetterAcrossAllBrackets += list.length;
      totalQuestions += list.length;
    }
    assert.ok(
      perLetterAcrossAllBrackets >= 147,
      `English letter ${letter} must have >= 147 total clues across brackets (got ${perLetterAcrossAllBrackets})`
    );
  }
  assert.ok(totalQuestions >= 3822, `Expected >= 3822 total English questions, got ${totalQuestions}`);
});

test('Every English question strictly satisfies its letter rule (starts/contains), has unique answers per bracket, and does not leak its answer', () => {
  const enBank = Questions.getQuestionBank('en');
  for (const bracket of Object.keys(enBank)) {
    const seenAnswersInBracket = new Set();
    for (const letter of Questions.ALPHABET_EN) {
      const targetLetter = Matcher.normalizeText(letter);
      const list = enBank[bracket][letter];

      for (const q of list) {
        assert.ok(q.id && q.id.startsWith('en:'), `English question missing en: id prefix: ${q.id}`);
        assert.strictEqual(q.lang, 'en');
        assert.strictEqual(q.letter, letter);
        assert.strictEqual(q.bracket, bracket);
        assert.ok(q.matchType === 'starts' || q.matchType === 'contains', `Invalid matchType on ${q.id}`);

        const normAns = Matcher.normalizeText(q.answer);
        assert.ok(normAns.length > 0, `Empty answer on ${q.id}`);
        assert.ok(!seenAnswersInBracket.has(normAns), `Duplicate English answer "${normAns}" inside bracket ${bracket}`);
        seenAnswersInBracket.add(normAns);

        if (q.matchType === 'starts') {
          assert.strictEqual(
            normAns[0],
            targetLetter,
            `English starts-with mismatch on ${q.id}: answer "${q.answer}" (${normAns}) does not start with "${letter}"`
          );
        } else {
          assert.ok(
            normAns.includes(targetLetter),
            `English contains mismatch on ${q.id}: answer "${q.answer}" (${normAns}) does not contain "${letter}"`
          );
        }

        const normClue = Matcher.normalizeText(q.clue);
        const paddedClue = ' ' + normClue + ' ';
        assert.ok(
          !paddedClue.includes(' ' + normAns + ' '),
          `English clue leaks answer on ${q.id}: "${q.clue}" contains "${q.answer}"`
        );
      }
    }
  }
});

test('English matches use 26-letter wheels (no Ñ), distinct questions for same-level players, and 21 zero-repeat solo games', () => {
  const match = Engine.createMatch({
    uiLang: 'en',
    players: [
      { name: 'Emma', age: 8 },
      { name: 'Noah', age: 8 }
    ],
    timePerPlayer: 180,
    includeNye: true, // Ignored in English
    simplifyYounger: false
  });

  assert.strictEqual(match.lang, 'en');
  assert.strictEqual(match.players[0].lang, 'en');
  assert.strictEqual(match.players[0].wheel.length, 26);
  assert.strictEqual(match.players[1].wheel.length, 26);
  assert.ok(match.players[0].wheel.every((e) => e.letter !== 'Ñ' && e.question.lang === 'en'));

  for (let i = 0; i < 26; i++) {
    const q0 = match.players[0].wheel[i].question;
    const q1 = match.players[1].wheel[i].question;
    assert.strictEqual(q0.bracket, '7-9');
    assert.strictEqual(q1.bracket, '7-9');
    assert.notStrictEqual(q0.id, q1.id, `Duplicate English question on letter ${q0.letter}`);
  }

  // 21 consecutive zero-repeat solo games in English
  const seen = new Set();
  for (let game = 0; game < 21; game++) {
    const solo = Engine.createMatch(
      {
        uiLang: 'en',
        playerCount: 1,
        players: [{ name: 'Sam', type: 'kid', age: 11 }],
        timePerPlayer: 180,
        includeNye: true,
        simplifyYounger: true
      },
      seen
    );
    assert.strictEqual(solo.players[0].wheel.length, 26);
    for (const entry of solo.players[0].wheel) {
      assert.strictEqual(entry.question.lang, 'en');
      assert.ok(!seen.has(entry.question.id), `Repeated English question ${entry.question.id} in game ${game + 1}`);
      seen.add(entry.question.id);
    }
  }
  assert.strictEqual(seen.size, 546);
});

test('Same-age contestants receive distinct questions on every single letter', () => {
  const match = Engine.createMatch({
    uiLang: 'es',
    players: [
      { name: 'Ana', age: 8 },
      { name: 'Luis', age: 8 }
    ],
    timePerPlayer: 120,
    includeNye: true,
    simplifyYounger: false
  });

  assert.strictEqual(match.players[0].wheel.length, 27);
  assert.strictEqual(match.players[1].wheel.length, 27);

  for (let i = 0; i < 27; i++) {
    const q0 = match.players[0].wheel[i].question;
    const q1 = match.players[1].wheel[i].question;
    assert.strictEqual(q0.bracket, '7-9');
    assert.strictEqual(q1.bracket, '7-9');
    assert.notStrictEqual(q0.id, q1.id, `Duplicate question on letter ${q0.letter}`);
  }
});

test('Different-age and Kid-vs-Adult contestants receive strictly matched wheels without simplifying adults', () => {
  const match = Engine.createMatch({
    uiLang: 'es',
    players: [
      { name: 'Leo', type: 'kid', age: 5 },
      { name: 'Sofía', type: 'kid', age: 14 }
    ],
    timePerPlayer: 150,
    includeNye: true,
    simplifyYounger: true
  });

  assert.strictEqual(match.players[0].wheel.length, 24);
  assert.strictEqual(match.players[1].wheel.length, 27);
  assert.ok(match.players[0].wheel.every((e) => e.question.bracket === '4-6'));
  assert.ok(match.players[1].wheel.every((e) => e.question.bracket === '13+'));

  // Kid (age 5, simplified to 24) vs Adult Hard (age field irrelevant -> always full 27 letters, adult-hard)
  const mixed = Engine.createMatch({
    uiLang: 'es',
    players: [
      { name: 'Leo', type: 'kid', age: 5 },
      { name: 'Mamá', type: 'adult', age: 5, adultLevel: 'hard' }
    ],
    timePerPlayer: 150,
    includeNye: true,
    simplifyYounger: true
  });

  assert.strictEqual(mixed.players[0].type, 'kid');
  assert.strictEqual(mixed.players[0].wheel.length, 24);
  assert.ok(mixed.players[0].wheel.every((e) => e.question.bracket === '4-6'));

  assert.strictEqual(mixed.players[1].type, 'adult');
  assert.strictEqual(mixed.players[1].adultLevel, 'hard');
  assert.strictEqual(mixed.players[1].bracket, 'adult-hard');
  assert.strictEqual(mixed.players[1].wheel.length, 27);
  assert.ok(mixed.players[1].wheel.every((e) => e.question.bracket === 'adult-hard'));
});

test('Two adults on the same difficulty level receive distinct questions on every single letter', () => {
  for (const level of ['easy', 'medium', 'hard']) {
    const match = Engine.createMatch({
      uiLang: 'es',
      players: [
        { name: 'Adulto 1', type: 'adult', adultLevel: level },
        { name: 'Adulto 2', type: 'adult', adultLevel: level }
      ],
      timePerPlayer: 150,
      includeNye: true,
      simplifyYounger: true
    });

    assert.strictEqual(match.players[0].wheel.length, 27);
    assert.strictEqual(match.players[1].wheel.length, 27);

    for (let i = 0; i < 27; i++) {
      const q0 = match.players[0].wheel[i].question;
      const q1 = match.players[1].wheel[i].question;
      assert.strictEqual(q0.bracket, 'adult-' + level);
      assert.strictEqual(q1.bracket, 'adult-' + level);
      assert.notStrictEqual(q0.id, q1.id, `Duplicate adult question on ${level} letter ${q0.letter}`);
    }
  }
});

console.log('\n2. Normalization & Fuzzy Matcher Tests');

test('Text normalization strips accents & punctuation while keeping Ñ distinct', () => {
  assert.strictEqual(Matcher.normalizeText('  ¡Árbol, avión y pingüino! '), 'arbol avion y pinguino');
  assert.strictEqual(Matcher.normalizeText('Piña, ARAÑA y Ñandú'), 'piña araña y ñandu');
  assert.strictEqual(Matcher.normalizeText('Piña', { foldNye: true }), 'pina');
});

test('Pass phrase detection recognizes natural Spanish pass phrases and avoids false positives', () => {
  assert.strictEqual(Matcher.isPassPhrase('paso'), true);
  assert.strictEqual(Matcher.isPassPhrase('pasar'), true);
  assert.strictEqual(Matcher.isPassPhrase('paso turno'), true);
  assert.strictEqual(Matcher.isPassPhrase('pasar letra'), true);
  assert.strictEqual(Matcher.isPassPhrase('pasa letra'), true);
  assert.strictEqual(Matcher.isPassPhrase('siguiente'), true);
  assert.strictEqual(Matcher.isPassPhrase('pues siguiente'), true);
  assert.strictEqual(Matcher.isPassPhrase('la siguiente'), true);
  assert.strictEqual(Matcher.isPassPhrase('siguiente letra'), true);
  assert.strictEqual(Matcher.isPassPhrase('no sé'), true);
  assert.strictEqual(Matcher.isPassPhrase('no lo sé'), true);
  assert.strictEqual(Matcher.isPassPhrase('eh no me la sé'), true);
  assert.strictEqual(Matcher.isPassPhrase('ni idea'), true);
  assert.strictEqual(Matcher.isPassPhrase('saltar'), true);
  assert.strictEqual(Matcher.isPassPhrase('paso de cebra'), false);
  assert.strictEqual(Matcher.isPassPhrase('elefante'), false);

  // Guard: if a custom question's actual answer is "saltar", answering "saltar" scores correct instead of passing
  const customQ = { letter: 'S', matchType: 'starts', answer: 'saltar', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('saltar', customQ, { age: 7 }).outcome, 'correct');
});

test('Voice replay phrase detection recognizes natural Spanish replay requests', () => {
  assert.strictEqual(Matcher.isReplayPhrase('repetir'), true);
  assert.strictEqual(Matcher.isReplayPhrase('repite'), true);
  assert.strictEqual(Matcher.isReplayPhrase('pues repíteme'), true);
  assert.strictEqual(Matcher.isReplayPhrase('repetir pista'), true);
  assert.strictEqual(Matcher.isReplayPhrase('otra vez'), true);
  assert.strictEqual(Matcher.isReplayPhrase('no he oído'), true);
  assert.strictEqual(Matcher.isReplayPhrase('puedes repetir'), true);
  assert.strictEqual(Matcher.isReplayPhrase('elefante'), false);

  const q = { letter: 'E', matchType: 'starts', answer: 'elefante', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('otra vez', q, { age: 6 }).outcome, 'replay');
  assert.strictEqual(Matcher.evaluateAnswer('repetir', q, { age: 6 }).outcome, 'replay');
});

test('Matcher handles articles, filler phrases, plurals, aliases, and kid pronunciation safely', () => {
  const qElefante = { letter: 'E', matchType: 'starts', answer: 'elefante', aliases: ['elefantito'] };
  assert.strictEqual(Matcher.evaluateAnswer('el elefante', qElefante, { age: 5 }).outcome, 'correct');
  assert.strictEqual(Matcher.evaluateAnswer('creo que es un elefante', qElefante, { age: 5 }).outcome, 'correct');
  assert.strictEqual(Matcher.evaluateAnswer('elefantes', qElefante, { age: 5 }).outcome, 'correct');
  assert.strictEqual(Matcher.evaluateAnswer('elefanta', qElefante, { age: 5 }).outcome, 'correct');
  assert.strictEqual(Matcher.evaluateAnswer('jirafa', qElefante, { age: 5 }).outcome, 'wrong');

  // Phonetic initial guard: "pato" must NOT match "gato" on starts-with G, while "elado" DOES match "helado"
  const qGato = { letter: 'G', matchType: 'starts', answer: 'gato', aliases: ['gatito'] };
  assert.strictEqual(Matcher.evaluateAnswer('pato', qGato, { age: 5 }).outcome, 'wrong');
  assert.strictEqual(Matcher.evaluateAnswer('gatito', qGato, { age: 5 }).outcome, 'correct');

  const qHelado = { letter: 'H', matchType: 'starts', answer: 'helado', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('elado', qHelado, { age: 5 }).outcome, 'correct');

  const qVaca = { letter: 'V', matchType: 'starts', answer: 'vaca', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('baca', qVaca, { age: 5 }).outcome, 'correct');

  // Short words require exact match (sol != sal)
  const qSol = { letter: 'S', matchType: 'starts', answer: 'sol', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('sal', qSol, { age: 5 }).outcome, 'wrong');
  assert.strictEqual(Matcher.evaluateAnswer('el sol', qSol, { age: 5 }).outcome, 'correct');

  // Spoken pass phrase overrides mismatch cleanly
  assert.strictEqual(Matcher.evaluateAnswer('siguiente letra', qSol, { age: 5 }).outcome, 'pass');
});

test('English matcher handles pass/replay commands, fillers, articles, plurals, and English phonetics safely', () => {
  // Pass commands
  assert.strictEqual(Matcher.isPassPhrase('pass', 'en'), true);
  assert.strictEqual(Matcher.isPassPhrase('skip', 'en'), true);
  assert.strictEqual(Matcher.isPassPhrase('next', 'en'), true);
  assert.strictEqual(Matcher.isPassPhrase('next letter', 'en'), true);
  assert.strictEqual(Matcher.isPassPhrase("I don't know", 'en'), true);
  assert.strictEqual(Matcher.isPassPhrase('no idea', 'en'), true);
  assert.strictEqual(Matcher.isPassPhrase('elephant', 'en'), false);

  // Replay commands
  assert.strictEqual(Matcher.isReplayPhrase('repeat', 'en'), true);
  assert.strictEqual(Matcher.isReplayPhrase('again', 'en'), true);
  assert.strictEqual(Matcher.isReplayPhrase('say it again', 'en'), true);
  assert.strictEqual(Matcher.isReplayPhrase('repeat the clue', 'en'), true);
  assert.strictEqual(Matcher.isReplayPhrase('pardon', 'en'), true);
  assert.strictEqual(Matcher.isReplayPhrase('giraffe', 'en'), false);

  // Guard: if an English answer is literally "pass", answering "pass" scores correct
  const qPass = { lang: 'en', letter: 'P', matchType: 'starts', answer: 'pass', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('pass', qPass, { lang: 'en', age: 8 }).outcome, 'correct');

  // Articles, fillers, plurals, aliases
  const qElephant = { lang: 'en', letter: 'E', matchType: 'starts', answer: 'elephant', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('an elephant', qElephant, { lang: 'en', age: 6 }).outcome, 'correct');
  assert.strictEqual(Matcher.evaluateAnswer("I think it's the elephant", qElephant, { lang: 'en', age: 6 }).outcome, 'correct');
  assert.strictEqual(Matcher.evaluateAnswer('elephants', qElephant, { lang: 'en', age: 6 }).outcome, 'correct');
  assert.strictEqual(Matcher.evaluateAnswer('repeat clue', qElephant, { lang: 'en', age: 6 }).outcome, 'replay');
  assert.strictEqual(Matcher.evaluateAnswer('next letter', qElephant, { lang: 'en', age: 6 }).outcome, 'pass');

  const qCherry = { lang: 'en', letter: 'C', matchType: 'starts', answer: 'cherry', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('cherries', qCherry, { lang: 'en', age: 6 }).outcome, 'correct');

  const qBox = { lang: 'en', letter: 'X', matchType: 'contains', answer: 'box', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('boxes', qBox, { lang: 'en', age: 6 }).outcome, 'correct');

  // English phonetic initials: photo/foto, knight/night, giraffe/jiraffe accepted; bat != vat
  const qKnight = { lang: 'en', letter: 'K', matchType: 'starts', answer: 'knight', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('night', qKnight, { lang: 'en', age: 8 }).outcome, 'correct');

  const qPhoto = { lang: 'en', letter: 'P', matchType: 'starts', answer: 'photo', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('foto', qPhoto, { lang: 'en', age: 8 }).outcome, 'correct');

  const qBat = { lang: 'en', letter: 'B', matchType: 'starts', answer: 'bat', aliases: [] };
  assert.strictEqual(Matcher.evaluateAnswer('vat', qBat, { lang: 'en', age: 8 }).outcome, 'wrong');
});

console.log('\n3. Two-Player Game Engine Flow, Clock & Undo Tests');

test('Default player names apply when blank and respect UI language', () => {
  const mEs = Engine.createMatch({ uiLang: 'es', players: [{ name: '', age: 6 }, { name: '  ', age: 9 }], timePerPlayer: 120 });
  assert.strictEqual(mEs.players[0].name, 'Jugador 1');
  assert.strictEqual(mEs.players[1].name, 'Jugador 2');

  const mEn = Engine.createMatch({ uiLang: 'en', players: [{ name: '', age: 6 }, { name: '', age: 9 }], timePerPlayer: 120 });
  assert.strictEqual(mEn.players[0].name, 'Player 1');
  assert.strictEqual(mEn.players[1].name, 'Player 2');
});

test('Correct keeps turn, wrong and pass switch turns, and passed letters wrap around', () => {
  const match = Engine.createMatch({
    uiLang: 'es',
    players: [{ name: 'P1', age: 8 }, { name: 'P2', age: 8 }],
    timePerPlayer: 100
  });
  match.phase = 'playing';

  // P1 answers A correctly -> stays on P1, moves to B (index 1)
  const r1 = Engine.submitOutcome(match, 'correct', 'arcoiris');
  assert.strictEqual(r1.switchTurn, false);
  assert.strictEqual(match.activePlayerIndex, 0);
  assert.strictEqual(match.players[0].wheel[0].status, 'correct');
  assert.strictEqual(match.players[0].currentIndex, 1);

  // P1 passes on B -> marks passed, advances P1 pointer to C (index 2), switches to P2
  const r2 = Engine.submitOutcome(match, 'pass', 'paso');
  assert.strictEqual(r2.switchTurn, true);
  assert.strictEqual(match.players[0].wheel[1].status, 'passed');
  assert.strictEqual(match.players[0].currentIndex, 2);
  assert.strictEqual(match.activePlayerIndex, 1);
  assert.strictEqual(match.phase, 'transition');

  // Resume P2, P2 misses A -> marks wrong, advances P2 pointer to B, switches back to P1
  match.phase = 'playing';
  const r3 = Engine.submitOutcome(match, 'wrong', 'mal');
  assert.strictEqual(r3.switchTurn, true);
  assert.strictEqual(match.players[1].wheel[0].status, 'wrong');
  assert.strictEqual(match.players[1].currentIndex, 1);
  assert.strictEqual(match.activePlayerIndex, 0);

  // Undo reverts P2's wrong answer and puts turn back on P2 at letter A!
  const undoRes = Engine.undoLastAction(match);
  assert.strictEqual(undoRes.undone, true);
  assert.strictEqual(undoRes.switchedBack, true);
  assert.strictEqual(match.activePlayerIndex, 1);
  assert.strictEqual(match.players[1].wheel[0].status, 'pending');
  assert.strictEqual(match.players[1].currentIndex, 0);
});

test('Clock ticks ONLY for the active player and switches turn cleanly on timeout', () => {
  const match = Engine.createMatch({
    uiLang: 'es',
    players: [{ name: 'P1', age: 8 }, { name: 'P2', age: 8 }],
    timePerPlayer: 10
  });
  match.phase = 'playing';

  const t1 = Engine.tickClock(match, 4);
  assert.strictEqual(t1.timedOut, false);
  assert.strictEqual(match.players[0].remainingTime, 6);
  assert.strictEqual(match.players[1].remainingTime, 10);

  // Timeout P1 -> switches to P2
  const t2 = Engine.tickClock(match, 7);
  assert.strictEqual(t2.timedOut, true);
  assert.strictEqual(t2.switchTurn, true);
  assert.strictEqual(t2.matchEnded, false);
  assert.strictEqual(match.players[0].timedOut, true);
  assert.strictEqual(match.players[0].finished, true);
  assert.strictEqual(match.activePlayerIndex, 1);

  // Timeout P2 -> match ends!
  match.phase = 'playing';
  const t3 = Engine.tickClock(match, 12);
  assert.strictEqual(t3.timedOut, true);
  assert.strictEqual(t3.matchEnded, true);
  assert.strictEqual(match.phase, 'finished');
});

test('Winner determination compares fairly for equal and simplified wheel lengths', () => {
  const match = Engine.createMatch({
    uiLang: 'es',
    players: [{ name: 'Peque', age: 5 }, { name: 'Mayor', age: 12 }],
    timePerPlayer: 100,
    includeNye: true,
    simplifyYounger: true
  });
  // Peque gets 24/24 (100%), Mayor gets 25/27 (92.6%) -> Peque wins by completion percentage!
  match.players[0].wheel.forEach((e) => (e.status = 'correct'));
  match.players[0].finished = true;
  match.players[1].wheel.forEach((e, i) => (e.status = i < 25 ? 'correct' : 'wrong'));
  match.players[1].finished = true;

  const verdict = Engine.determineWinner(match);
  assert.strictEqual(verdict.sameLength, false);
  assert.strictEqual(verdict.winnerIndex, 0);
  assert.strictEqual(verdict.reason, 'completion');
});

test('1-player solo mode runs full lifecycle without turn switching and ends on completion or timeout', () => {
  const solo = Engine.createMatch({
    uiLang: 'es',
    playerCount: 1,
    players: [
      { name: 'Lucía', type: 'kid', age: 6 },
      { name: 'Ignorado', type: 'adult', adultLevel: 'hard' }
    ],
    timePerPlayer: 30,
    includeNye: true,
    simplifyYounger: true
  });

  assert.strictEqual(solo.playerCount, 1);
  assert.strictEqual(solo.players.length, 1);
  assert.strictEqual(solo.players[0].wheel.length, 24);
  solo.phase = 'playing';

  // Correct advances without switching
  const r1 = Engine.submitOutcome(solo, 'correct', 'abeja');
  assert.strictEqual(r1.switchTurn, false);
  assert.strictEqual(solo.activePlayerIndex, 0);
  assert.strictEqual(solo.players[0].currentIndex, 1);

  // Pass marks orange and stays on solo player
  const r2 = Engine.submitOutcome(solo, 'pass', 'paso');
  assert.strictEqual(r2.switchTurn, false);
  assert.strictEqual(r2.samePlayerContinues, true);
  assert.strictEqual(solo.players[0].wheel[1].status, 'passed');
  assert.strictEqual(solo.players[0].currentIndex, 2);

  // Wrong marks red and stays on solo player
  const r3 = Engine.submitOutcome(solo, 'wrong', 'mal');
  assert.strictEqual(r3.switchTurn, false);
  assert.strictEqual(r3.samePlayerContinues, true);
  assert.strictEqual(solo.players[0].wheel[2].status, 'wrong');
  assert.strictEqual(solo.players[0].currentIndex, 3);

  // Undo reverts the wrong answer cleanly
  const u = Engine.undoLastAction(solo);
  assert.strictEqual(u.undone, true);
  assert.strictEqual(solo.players[0].wheel[2].status, 'pending');
  assert.strictEqual(solo.players[0].currentIndex, 2);

  // Timeout immediately ends solo match
  const t = Engine.tickClock(solo, 35);
  assert.strictEqual(t.timedOut, true);
  assert.strictEqual(t.matchEnded, true);
  assert.strictEqual(solo.phase, 'finished');

  const verdict = Engine.determineWinner(solo);
  assert.strictEqual(verdict.isSolo, true);
  assert.strictEqual(verdict.completedRosco, false);
  assert.strictEqual(verdict.players.length, 1);
  assert.strictEqual(verdict.players[0].stats.correct, 1);
});

console.log('\n4. Storage & Spoken Clue Formatting Tests');

test('Storage sanitizes and persists configuration round-trip', () => {
  const mem = {};
  const mockStorage = {
    getItem: (k) => (k in mem ? mem[k] : null),
    setItem: (k, v) => {
      mem[k] = String(v);
    }
  };

  const saved = Storage.saveConfig(
    {
      uiLang: 'en',
      playerCount: 1,
      players: [
        { name: 'Lucía', type: 'kid', age: 99, adultLevel: 'invalid' },
        { name: 'Papá', type: 'adult', age: 2, adultLevel: 'hard' }
      ],
      timePerPlayer: 180,
      includeNye: false,
      simplifyYounger: true,
      voiceOnly: true,
      cameraEnabled: false,
      micEnabled: true,
      soundEffects: false,
      speechRate: 1.8,
      speechPitch: 0.2
    },
    mockStorage
  );

  assert.strictEqual(saved.playerCount, 1);
  assert.strictEqual(saved.players[0].type, 'kid');
  assert.strictEqual(saved.players[0].age, 16); // clamped
  assert.strictEqual(saved.players[0].adultLevel, 'medium'); // fallback
  assert.strictEqual(saved.players[1].type, 'adult');
  assert.strictEqual(saved.players[1].age, 4); // clamped
  assert.strictEqual(saved.players[1].adultLevel, 'hard');
  assert.strictEqual(saved.speechRate, 1.3); // clamped
  assert.strictEqual(saved.speechPitch, 0.7); // clamped

  const loaded = Storage.loadConfig(mockStorage);
  assert.deepStrictEqual(loaded, saved);

  // Verify new time clamping (150-360s) and Unlimited (0) support + defaults
  assert.strictEqual(Storage.DEFAULT_CONFIG.timePerPlayer, 240);
  assert.strictEqual(Storage.DEFAULT_CONFIG.speechRate, 1.05);
  assert.strictEqual(Storage.sanitizeConfig({ timePerPlayer: 90 }).timePerPlayer, 150);
  assert.strictEqual(Storage.sanitizeConfig({ timePerPlayer: 500 }).timePerPlayer, 360);
  assert.strictEqual(Storage.sanitizeConfig({ timePerPlayer: 0 }).timePerPlayer, 0);
});

test('Unlimited time mode (timePerPlayer: 0) never expires and computes summary cleanly', () => {
  const m = Engine.createMatch({
    uiLang: 'es',
    playerCount: 1,
    players: [{ name: 'Lucía', type: 'kid', age: 6 }],
    timePerPlayer: 0
  });
  assert.strictEqual(m.unlimitedTime, true);
  assert.strictEqual(m.players[0].remainingTime, null);
  m.phase = 'playing';

  const tick = Engine.tickClock(m, 999);
  assert.strictEqual(tick.timedOut, false);
  assert.strictEqual(tick.matchEnded, false);
  assert.strictEqual(m.players[0].remainingTime, null);

  m.players[0].wheel.forEach((e) => (e.status = 'correct'));
  m.players[0].finished = true;
  const verdict = Engine.determineWinner(m);
  assert.strictEqual(verdict.isSolo, true);
  assert.strictEqual(verdict.completedRosco, true);
});

test('Per-player time handicap supports independent clocks (including mixed unlimited + timed) and tracks rounds', () => {
  const m = Engine.createMatch({
    uiLang: 'es',
    playerCount: 2,
    players: [
      { name: 'Peque', type: 'kid', age: 5 },
      { name: 'Adulto', type: 'adult', adultLevel: 'hard' }
    ],
    timePerPlayer: 240,
    perPlayerTimeEnabled: true,
    playerTimes: [0, 180],
    includeNye: true,
    simplifyYounger: true
  });

  assert.strictEqual(m.unlimitedTime, false);
  assert.strictEqual(m.players[0].remainingTime, null);
  assert.strictEqual(m.players[1].remainingTime, 180);
  assert.strictEqual(m.players[0].round, 1);

  // Peque passes all letters to wrap around into Round 2
  m.phase = 'playing';
  m.players[0].wheel.forEach((e, i) => {
    if (i > 0 && i < m.players[0].wheel.length - 1) e.status = 'correct';
  });
  m.players[0].currentIndex = m.players[0].wheel.length - 1;
  Engine.submitOutcome(m, 'correct', 'ok');
  // Wrapped back to index 0 -> round increments to 2!
  assert.strictEqual(m.players[0].currentIndex, 0);
  assert.strictEqual(m.players[0].round, 2);

  // Undo restores round back to 1
  Engine.undoLastAction(m);
  assert.strictEqual(m.players[0].round, 1);

  // Tick Peque (unlimited -> stays null) vs Adulto (timed -> ticks down)
  Engine.tickClock(m, 10);
  assert.strictEqual(m.players[0].remainingTime, null);
  m.activePlayerIndex = 1;
  Engine.tickClock(m, 10);
  assert.strictEqual(m.players[1].remainingTime, 170);
});

test('Storage syncs shared hub language key (pgarevalo_games_lang) and tracks bracket personal best records', () => {
  const mem = { pgarevalo_games_lang: 'en' };
  const mockStorage = {
    getItem: (k) => (k in mem ? mem[k] : null),
    setItem: (k, v) => {
      mem[k] = String(v);
    }
  };

  // Reads shared hub language on boot
  const loaded = Storage.loadConfig(mockStorage);
  assert.strictEqual(loaded.uiLang, 'en');

  // Saving ES updates shared hub key too
  loaded.uiLang = 'es';
  Storage.saveConfig(loaded, mockStorage);
  assert.strictEqual(mem.pgarevalo_games_lang, 'es');

  // Personal best records per bracket
  const p = { name: 'Lucía', bracket: '10-12', remainingTime: 42 };
  const r1 = Storage.checkAndSaveRecord(p, { correct: 18, total: 27, completionPct: 67, wrong: 2 }, mockStorage);
  assert.strictEqual(r1.isNewRecord, true);

  const r2 = Storage.checkAndSaveRecord(p, { correct: 15, total: 27, completionPct: 56, wrong: 3 }, mockStorage);
  assert.strictEqual(r2.isNewRecord, false);
  assert.strictEqual(r2.record.correct, 18);

  const r3 = Storage.checkAndSaveRecord({ name: 'Mateo', bracket: '10-12', remainingTime: 50 }, { correct: 22, total: 27, completionPct: 81, wrong: 1 }, mockStorage);
  assert.strictEqual(r3.isNewRecord, true);
  assert.strictEqual(r3.record.playerName, 'Mateo');
});

test('Storage handles SecurityError when localStorage getter throws', () => {
  const brokenStorage = {
    getItem() {
      throw new Error('SecurityError: Access is denied');
    },
    setItem() {
      throw new Error('SecurityError: Access is denied');
    }
  };
  const loaded = Storage.loadConfig(brokenStorage);
  assert.strictEqual(loaded.players[0].age, 6);
  const saved = Storage.saveConfig(loaded, brokenStorage);
  assert.strictEqual(saved.players[1].age, 9);
});

test('A 12-year-old can play 21 consecutive solo matches with zero repeated questions', () => {
  const seen = new Set();
  for (let game = 0; game < 21; game++) {
    const match = Engine.createMatch(
      {
        uiLang: 'es',
        playerCount: 1,
        players: [{ name: 'Alex', type: 'kid', age: 12 }],
        timePerPlayer: 150,
        includeNye: true,
        simplifyYounger: true
      },
      seen
    );
    assert.strictEqual(match.players[0].wheel.length, 27);
    for (const entry of match.players[0].wheel) {
      assert.strictEqual(entry.question.bracket, '10-12');
      assert.ok(!seen.has(entry.question.id), `Repeated question ${entry.question.id} in game ${game + 1}`);
      seen.add(entry.question.id);
    }
  }
  assert.strictEqual(seen.size, 567);
});

test('Storage records, loads, and clears seen question history cleanly', () => {
  const mem = {};
  const mockStorage = {
    getItem: (k) => (k in mem ? mem[k] : null),
    setItem: (k, v) => {
      mem[k] = String(v);
    }
  };
  Storage.recordSeenQuestionIds(['10-12:A:0', '10-12:B:1', '7-9:A:0'], mockStorage);
  assert.deepStrictEqual(Storage.loadSeenQuestionIds(mockStorage), ['10-12:A:0', '10-12:B:1', '7-9:A:0']);

  Storage.clearSeenQuestionIdsForBracket('10-12', mockStorage);
  assert.deepStrictEqual(Storage.loadSeenQuestionIds(mockStorage), ['7-9:A:0']);
});

test('Spoken Spanish clues pronounce letter names explicitly (e.g. hache, eñe, cú, i griega)', () => {
  const s1 = I18n.formatSpokenClue({ letter: 'Ñ', matchType: 'contains', clue: 'Fruta tropical.' });
  assert.strictEqual(s1, 'Contiene la eñe: Fruta tropical.');

  const s2 = I18n.formatSpokenClue({ letter: 'H', matchType: 'starts', clue: 'Postre frío.' });
  assert.strictEqual(s2, 'Empieza por la hache: Postre frío.');

  const s3 = I18n.formatSpokenClue({ letter: 'Y', matchType: 'starts', clue: 'Postre cremoso.' });
  assert.strictEqual(s3, 'Empieza por la i griega: Postre cremoso.');

  const s4 = I18n.formatSpokenClue({ letter: 'Q', matchType: 'starts', clue: 'Comida hecha con leche.' });
  assert.strictEqual(s4, 'Empieza por la cú: Comida hecha con leche.');

  const s5 = I18n.formatSpokenClue({ letter: 'Q', matchType: 'contains', clue: 'Objeto con mango y red.' });
  assert.strictEqual(s5, 'Contiene la cú: Objeto con mango y red.');

  assert.strictEqual(I18n.formatSpokenReveal('elefante'), 'Era elefante.');

  // English spoken prompts use clear letter phrasing
  assert.strictEqual(
    I18n.formatSpokenClue({ lang: 'en', letter: 'A', matchType: 'starts', clue: 'A crisp red fruit.' }, 'en'),
    'Starts with the letter A: A crisp red fruit.'
  );
  assert.strictEqual(
    I18n.formatSpokenClue({ lang: 'en', letter: 'X', matchType: 'contains', clue: 'A yellow cab.' }, 'en'),
    'Contains the letter X: A yellow cab.'
  );
  assert.strictEqual(I18n.formatSpokenTurn('Emma', 'en'), "Emma's turn.");
  assert.strictEqual(I18n.formatSpokenReveal('elephant', 'en'), 'The answer was elephant.');
});

test('Storage keeps Spanish and English voices, seen history, and personal best records separate', () => {
  const mem = {};
  const mockStorage = {
    getItem: (k) => (k in mem ? mem[k] : null),
    setItem: (k, v) => {
      mem[k] = String(v);
    }
  };

  const saved = Storage.saveConfig({ uiLang: 'en', voiceURI: 'es-voice', voiceURIEn: 'en-voice' }, mockStorage);
  assert.strictEqual(saved.voiceURI, 'es-voice');
  assert.strictEqual(saved.voiceURIEn, 'en-voice');

  Storage.recordSeenQuestionIds(['10-12:A:0', 'en:10-12:A:0', 'en:7-9:B:1'], mockStorage);
  Storage.clearSeenQuestionIdsForBracket('10-12', mockStorage, 'en');
  assert.deepStrictEqual(Storage.loadSeenQuestionIds(mockStorage), ['10-12:A:0', 'en:7-9:B:1']);

  const esRec = Storage.checkAndSaveRecord({ name: 'Lucía', lang: 'es', bracket: '10-12', remainingTime: 40 }, { correct: 25, total: 27, completionPct: 93, wrong: 1 }, mockStorage, 'es');
  const enRec = Storage.checkAndSaveRecord({ name: 'Emma', lang: 'en', bracket: '10-12', remainingTime: 50 }, { correct: 20, total: 26, completionPct: 77, wrong: 2 }, mockStorage, 'en');
  assert.strictEqual(esRec.isNewRecord, true);
  assert.strictEqual(enRec.isNewRecord, true);
  const allRecords = Storage.loadRecords(mockStorage);
  assert.strictEqual(allRecords['10-12'].playerName, 'Lucía');
  assert.strictEqual(allRecords['en:10-12'].playerName, 'Emma');
});

test('Hub back button strings match MathJump in Spanish and English', () => {
  const es = I18n.getStrings('es');
  const en = I18n.getStrings('en');
  assert.strictEqual(es.backHubBtn, '← Todos los juegos');
  assert.strictEqual(en.backHubBtn, '← All Games');
  assert.strictEqual(es.backHubAria, 'Volver al catálogo de pgarevalo-games');
  assert.strictEqual(en.backHubAria, 'Back to pgarevalo-games hub');
});

console.log('\n5. Mobile App Shortcut / PWA Integrity Tests');

test('Web App Manifest, PNG icons, meta tags, and Service Worker precache stay valid and in sync', () => {
  const fs = require('fs');
  const path = require('path');
  const rootDir = path.join(__dirname, '..');

  const manifestPath = path.join(rootDir, 'manifest.webmanifest');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  assert.strictEqual(manifest.name, 'RoscoKids');
  assert.strictEqual(manifest.short_name, 'RoscoKids');
  assert.strictEqual(manifest.start_url, './');
  assert.strictEqual(manifest.scope, './');
  assert.strictEqual(manifest.display, 'standalone');
  assert.strictEqual(manifest.theme_color, '#050b1a');
  assert.strictEqual(manifest.background_color, '#050b1a');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 3);

  const has192 = manifest.icons.some((i) => i.sizes === '192x192' && i.type === 'image/png');
  const has512 = manifest.icons.some((i) => i.sizes === '512x512' && i.type === 'image/png' && i.purpose === 'any');
  const hasMaskable = manifest.icons.some((i) => i.sizes === '512x512' && i.purpose === 'maskable');
  assert.ok(has192, 'Manifest must include a 192x192 PNG icon');
  assert.ok(has512, 'Manifest must include a 512x512 PNG icon');
  assert.ok(hasMaskable, 'Manifest must include a 512x512 maskable PNG icon');

  const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const icon of manifest.icons) {
    const iconFile = path.join(rootDir, icon.src);
    assert.ok(fs.existsSync(iconFile), `Missing manifest icon file: ${icon.src}`);
    const header = fs.readFileSync(iconFile).subarray(0, 8);
    assert.ok(header.equals(pngSig), `Icon is not a valid PNG: ${icon.src}`);
  }

  const appleIconPath = path.join(rootDir, 'assets/apple-touch-icon.png');
  assert.ok(fs.existsSync(appleIconPath), 'Missing assets/apple-touch-icon.png');
  assert.ok(fs.readFileSync(appleIconPath).subarray(0, 8).equals(pngSig), 'apple-touch-icon.png must be a valid PNG');

  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  assert.ok(html.includes('<link rel="manifest" href="manifest.webmanifest" />'), 'index.html missing manifest link');
  assert.ok(html.includes('<link rel="apple-touch-icon" sizes="180x180" href="assets/apple-touch-icon.png" />'), 'index.html missing apple-touch-icon');
  assert.ok(html.includes('<meta name="theme-color" content="#050b1a" />'), 'index.html missing theme-color');
  assert.ok(html.includes('<meta name="apple-mobile-web-app-capable" content="yes" />'), 'index.html missing apple-mobile-web-app-capable');
  assert.ok(html.includes('<meta name="mobile-web-app-capable" content="yes" />'), 'index.html missing mobile-web-app-capable');
  assert.ok(html.includes('<meta name="apple-mobile-web-app-title" content="RoscoKids" />'), 'index.html missing apple-mobile-web-app-title');

  // Verify sw.js precache list exists on disk and includes every local stylesheet/script from index.html
  const swSrc = fs.readFileSync(path.join(rootDir, 'sw.js'), 'utf8');
  const precacheMatch = swSrc.match(/PRECACHE_ASSETS\s*=\s*\[([\s\S]*?)\];/);
  assert.ok(precacheMatch, 'sw.js missing PRECACHE_ASSETS array');
  const precacheUrls = Array.from(precacheMatch[1].matchAll(/'([^']+)'/g), (m) => m[1]);
  assert.ok(precacheUrls.length >= 20, 'sw.js precache list unexpectedly short');

  for (const relUrl of precacheUrls) {
    if (relUrl === './') continue;
    const cleanRel = relUrl.replace(/^\.\//, '').split('?')[0];
    assert.ok(fs.existsSync(path.join(rootDir, cleanRel)), `sw.js precache entry does not exist: ${relUrl}`);
  }

  const localRefs = Array.from(html.matchAll(/(?:href|src)="((?:css|js)\/[^"]+)"/g), (m) => './' + m[1]);
  for (const ref of localRefs) {
    assert.ok(precacheUrls.includes(ref), `sw.js PRECACHE_ASSETS is missing local asset from index.html: ${ref}`);
  }

  // Verify ES & EN install strings exist
  for (const lang of ['es', 'en']) {
    const s = I18n.getStrings(lang);
    assert.ok(s.installAppBtn && s.installAppAria && s.installIosTitle && s.installIosStep1 && s.installIosStep2 && s.installIosCloseBtn);
  }

  // Verify standalone PWA mode hides the "All games" hub link in both CSS and JS
  const cssSrc = fs.readFileSync(path.join(rootDir, 'css/styles.css'), 'utf8');
  assert.ok(
    /@media\s*\(display-mode:\s*standalone\)[\s\S]*?\.hub-back-link\s*\{\s*display:\s*none\s*!important;\s*\}/.test(cssSrc),
    'css/styles.css must hide .hub-back-link in standalone display mode'
  );
  const appSrc = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');
  assert.ok(
    appSrc.includes("elBtnBackHub.classList.toggle('hidden', isStandaloneMode())"),
    'js/app.js must toggle elBtnBackHub visibility based on isStandaloneMode()'
  );

  // Verify setup Ñ row hook and language-specific hard-letter labels
  assert.ok(html.includes('id="toggle-include-nye-row"'), 'index.html missing toggle-include-nye-row wrapper');
  assert.ok(I18n.getStrings('es').simplifyYoungerLabel.includes('K, W, X'), 'ES simplify label should mention K, W, X');
  assert.ok(I18n.getStrings('en').simplifyYoungerLabel.includes('Q, X, Z'), 'EN simplify label should mention Q, X, Z');
});

test('Speech controller filters voices and sets TTS/ASR locale per language', () => {
  const mockVoices = [
    { name: 'Mónica', lang: 'es-ES', voiceURI: 'es-monica' },
    { name: 'Paulina', lang: 'es-MX', voiceURI: 'es-paulina' },
    { name: 'Daniel', lang: 'en-GB', voiceURI: 'en-daniel' },
    { name: 'Samantha', lang: 'en-US', voiceURI: 'en-samantha' }
  ];
  const prevWindow = global.window;
  const createdRecs = [];
  global.window = {
    speechSynthesis: {
      getVoices: () => mockVoices,
      addEventListener: () => {},
      cancel: () => {},
      speak: () => {}
    },
    SpeechRecognition: function MockRec() {
      this.start = () => {};
      this.abort = () => {};
      createdRecs.push(this);
    }
  };
  try {
    const Speech = require('../js/speech.js');
    const ctrl = Speech.createSpeechController({});

    const esVoices = ctrl.getVoicesForLang('es');
    assert.strictEqual(esVoices.length, 2);
    assert.strictEqual(esVoices[0].voiceURI, 'es-monica'); // es-ES prioritized

    const enVoices = ctrl.getVoicesForLang('en');
    assert.strictEqual(enVoices.length, 2);
    assert.strictEqual(enVoices[0].voiceURI, 'en-samantha'); // en-US prioritized over en-GB

    ctrl.updateSettings({ lang: 'en', voiceURI: 'en-daniel' });
    ctrl.startListening();
    assert.strictEqual(createdRecs.length, 1);
    assert.strictEqual(createdRecs[0].lang, 'en-GB');
    ctrl.stopListening();

    ctrl.updateSettings({ lang: 'es', voiceURI: 'en-daniel' }); // stale EN voice ignored in ES mode
    ctrl.startListening();
    assert.strictEqual(createdRecs.length, 2);
    assert.strictEqual(createdRecs[1].lang, 'es-ES');
    ctrl.stopListening();
  } finally {
    if (prevWindow === undefined) delete global.window;
    else global.window = prevWindow;
  }
});

console.log(`\nSummary: ${passed} passed, ${failed} failed\n`);
if (failed > 0) {
  process.exit(1);
}
