# RoscoKids — Voice-First 1- or 2-Player Alphabet Wheel

A zero-dependency static web application (vanilla HTML, CSS, and JavaScript) for a **1- or 2-player** bilingual Spanish & English **alphabet wheel** ("El Rosco") quiz game built for kids ages **4 to 16** and **adults** (with **Easy**, **Medium**, and **Hard** difficulty levels). Every clue is spoken aloud via the Web Speech API while written clues stay hidden/blurred by default so players listen and answer by voice instead of reading.

## Highlights

- **1-Player Solo or 2-Player Duel**: Switch between **1 Jugador / 1 Player** (solo challenge against the clock) and **2 Jugadores / 2 Players** (turn-based duel with independent clocks and wheels). Each contestant can be configured independently as a **Kid/Teen (ages 4–16)** or an **Adult (Easy / Medium / Hard)**, with their own language-matched alphabet wheel:
  - **Spanish (`ES`)**: `A–Z` + optional `Ñ` (27 letters), with optional simplification skipping `K, W, X` for ages 4–7.
  - **English (`EN`)**: `A–Z` (26 letters, no `Ñ`), with optional simplification skipping `Q, X, Z` for ages 4–7.
  Two players on the same age bracket or adult level receive distinct questions on every letter.
- **Bilingual Voice-First Gameplay**: Switching `ES / EN` on the Setup screen switches the UI, word bank, TTS voice (`es-*` / `en-*`, stored per language with adjustable rate & pitch), speech recognition locale, and voice commands (`"paso"` / `"repetir"` in Spanish; `"pass"` / `"next"` / `"repeat"` in English). Once a match starts, the language toggle is hidden so the active wheel and voice stay consistent. Written clues stay hidden/blurred in Voice-Only Mode.
- **Live Camera Hub & Speech Recognition**: Displays the active contestant's circular webcam feed inside the center of their wheel (with graceful fallback avatars if denied/unavailable) and listens for spoken answers and pass/replay phrases while automatically muting recognition during clue playback so the app never transcribes itself.
- **Adult Host Overrides & Shortcuts**: Discrete host bar + keyboard shortcuts (`C`/`1` Correct, `W`/`2` Wrong, `P`/`Space` Pass, `R` Replay Clue, `Z` Undo, `V` Peek Clue/Answer, `Esc` Pause) make it effortless to fix speech misrecognitions mid-match.
- **Zero External Dependencies**: Pure vanilla HTML/CSS/JS, procedural Web Audio API sound effects, `localStorage` config persistence, full bilingual `ES / EN` gameplay, and ready for GitHub Pages.

## Deploying to GitHub Pages

No build step or server is required:

1. Push this repository to GitHub (keeping `index.html` at the repository root).
2. In your repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your main branch (`main` / `master`) and `/ (root)`, then click **Save**.
4. Open the generated `https://<username>.github.io/<repo>/` URL.

> **Local preview**: You can open `index.html` directly or serve it locally (recommended for camera/microphone permissions):
> ```bash
> python3 -m http.server 8080
> # then open http://localhost:8080
> ```

## Browser Speech, Mic & Camera Caveats

- **HTTPS or `localhost` required**: Browsers only grant webcam (`getUserMedia`) and microphone (`SpeechRecognition`) permissions on HTTPS (including GitHub Pages) or `http://localhost`.
- **Speech Recognition support**: `SpeechRecognition` / `webkitSpeechRecognition` works best in **Chrome, Edge, and Safari** (desktop and Android/iOS). Firefox does not currently ship Web Speech Recognition; RoscoKids detects this automatically and lets you play smoothly using voice clues + host override buttons/keyboard shortcuts.
- **Spanish TTS voices (`es-ES`)**: Available voices depend on the OS and browser. If no dedicated `es-ES` voice appears in the dropdown, install a Spanish system voice (Windows/macOS/iOS/Android) or use Chrome's built-in Google Español voices.
- **Preventing self-hearing**: The app stops `SpeechRecognition` before reading each clue and waits briefly after playback ends before reopening the mic. Using moderate speaker volume or keeping kids close to the device mic further improves accuracy.
- **Mobile autoplay**: Tapping **¡Empezar partida! / Start Match** unlocks Web Audio sound effects and speech synthesis on mobile/tablet browsers.

## Adding New Age- & Difficulty-Tagged Questions

All questions live in [js/questions.js](js/questions.js) inside `QUESTION_BANK`, grouped strictly by bracket:

- `'4-6'` — Kids ages 4 to 6
- `'7-9'` — Kids ages 7 to 9
- `'10-12'` — Kids ages 10 to 12
- `'13+'` — Teens ages 13 to 16
- `'adult-easy'` — Adult (Easy / Fácil)
- `'adult-medium'` — Adult (Medium / Medio)
- `'adult-hard'` — Adult (Hard / Difícil)

Each bracket maps every Spanish letter (`A`–`Z` and `Ñ`) to an array of question objects (keep **at least 2 questions per letter** so same-age contestants never receive duplicate clues):

```js
A: [
  {
    matchType: 'starts',      // 'starts' ("Empieza por...") or 'contains' ("Contiene la...")
    answer: 'abeja',          // Primary Spanish answer (keep accents/ñ accurate)
    aliases: ['abejita'],     // Optional accepted child-friendly variants/synonyms
    clue: 'Insecto pequeño amarillo y negro que fabrica miel.'
  }
]
```

After adding or editing questions, run the built-in Node test suite to verify letter rules, `Ñ` handling, duplicate detection, and clue leakage checks:

```bash
node tests/run-tests.js
```

## Project Structure

```text
├── index.html          # Setup, Dual-Wheel Arena, Turn Banner, Pause & Summary views
├── css/styles.css      # TV-studio dark responsive styling & circular wheel layout
├── assets/favicon.svg  # Inline SVG favicon
├── js/
│   ├── i18n.js         # ES/EN UI strings & spoken clue/turn/reveal formatting
│   ├── storage.js      # localStorage settings persistence, per-language voices & records
│   ├── questions.js       # Bilingual question bank loader & wheel builder (7 age/adult brackets)
│   ├── questions-extra.js # Base Spanish expansion clues
│   ├── bank/              # Modular Spanish clue banks (21+ clues/letter/bracket, 3,971 total)
│   │   └── en/            # Modular English clue banks (21 clues/letter/bracket, 3,822 total, A–Z)
│   ├── matcher.js      # Bilingual normalization, pass/replay phrases & fuzzy pronunciation matcher
│   ├── audio.js        # Procedural Web Audio API sound effects
│   ├── speech.js       # Bilingual Web Speech TTS queue/cancellation + SpeechRecognition controller
│   ├── camera.js       # Single-stream getUserMedia webcam hub controller
│   ├── wheel.js        # Responsive circular Rosco wheel renderer
│   ├── gameEngine.js   # Pure 2-player state machine (clocks, turns, undo, winner logic)
│   └── app.js          # Main UI controller & keyboard shortcut handler
└── tests/run-tests.js  # Automated Node tests for bank integrity, matcher & engine
```
