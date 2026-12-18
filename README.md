# Lingora

Static, no-build-step language learning and 60-second word duel web platform (English, Russian, German) with an Uzbek-language UI.

## Run

Just double-click `index.html` — it works directly from disk. For a production-like local server: `python -m http.server 8000` and open `http://localhost:8000`.

After changing any `.js` module, run `node build.js` once to refresh `app.js`.

## Module & File Structure

- `index.html` — semantic page markup, SEO/JSON-LD, ARIA controls. Loads the classic `app.js` bundle (with a fail-safe splash watchdog).
- `styles.css` — design system (semantic surface/text/accent tokens), responsive layout (`360px` / `768px` / `1280px`), splash reveal, and a readable light/dark theme system (`[data-theme]`, with a `prefers-color-scheme` no-JS fallback).
- `main.js` — application entry point wiring DOM events, keyboard shortcuts, and `pagehide` cleanup.
- `app.js` — generated single-file bundle of all modules; loaded by `index.html` so the page also works when opened directly via `file://` (ES modules would be blocked by CORS). Regenerate with `node build.js` after editing any source module.
- `build.js` — zero-dependency bundler that creates `app.js` from the source modules.
- `og-preview.svg` — editable source for `og-image.png` (1200×630 social preview). Rendered with: `chrome --headless --window-size=1200,630 --screenshot=og-image.png og-preview.svg`.
- `state.js` — shared constants, `LANGUAGE_DATA`, `SKILL_META`, reactive `state`, DOM helpers, `shuffleArray`, `localStorage` persistence, daily streak/goal/level/achievements logic. Storage keys intentionally keep the old `tilvera_*` prefix so existing learners do not lose progress after the rebrand.
- `practice.js` — 5-skill learning hub, 5-segment progress ring, hero live mini-quiz, 10-question leveled practice modal, `speechSynthesis` & `SpeechRecognition` integration, achievements modal.
- `duel.js` — 60-second 1v1 word duel vs bot (`Bot raqib`), 3-2-1 countdown, WebAudio sound toggle, post-duel missed-words review, dynamic leaderboard.
- `ui.js` — splash screen controller, language switcher, theme toggle, scroll-spy, parallax, timeline scroll, waitlist, and back-to-top.
- `data/en.js`, `data/ru.js`, `data/de.js` — base language data (`EN_DATA`, `RU_DATA`, `DE_DATA`) for all 5 skills (`vocabulary`, `grammar`, `reading`, `listening`, `speaking`) and `duelWords`.
- `data/vocab/en.js`, `data/vocab/ru.js`, `data/vocab/de.js` — leveled vocabulary banks (`A1`, `A2`, `B1`).
- `data/vocab-bank.js` — `extendLanguageData(LANGUAGE_DATA)` merger and `validateVocab(LANGUAGE_DATA)` dev validator.

## Data Schemas

### 1. Leveled Vocabulary Row (`data/vocab/*.js`)

```js
{
  w: 'Breakfast',                          // Target word (German nouns include der/die/das)
  uz: 'Nonushta',                          // Correct Uzbek translation
  wrong: ['Kechki ovqat', 'Tushlik', 'Shirinlik'], // Exactly 3 plausible distractors
  level: 'A1',                             // 'A1' | 'A2' | 'B1'
  topic: 'food',                           // 'daily life' | 'travel' | 'food' | 'work' | 'education' | 'family' | 'technology'
  ex: 'I eat breakfast at eight o’clock.', // Target-language example sentence
  exUz: 'Men soat sakkizda nonushta qilaman.', // Uzbek translation of example
}
```

### 2. Skill Question Types (`skills[].questions[]` & `skills[].levels`)

- **Standard multiple-choice** (`grammar`, `reading`, `listening`, `speaking`):
  ```js
  {
    prompt: 'Question text',
    options: ['A', 'B', 'C', 'D'], // 4 choices
    correct: 0,                    // 0-based index
    explanation: 'Short Uzbek explanation',
    passage: 'Optional 40-80 word passage (for reading)',
  }
  ```
- **Listening choice** (`type: 'listen-choice'`):
  ```js
  {
    type: 'listen-choice',
    audioText: 'Good morning, how are you?',
    audioLang: 'en-US',            // 'en-US' | 'ru-RU' | 'de-DE'
    prompt: 'Eshiting va tarjimasini tanlang:',
    options: ['...', '...', '...', '...'],
    correct: 0,
    explanation: '...',
  }
  ```
- **Listening dictation** (`type: 'listen-dictation'`):
  ```js
  {
    type: 'listen-dictation',
    audioText: 'Please open the window',
    audioLang: 'en-US',
    prompt: 'Eshiting va eshitgan gapingizni yozing:',
    expectedText: 'Please open the window',
    explanation: '...',
  }
  ```
- **Speaking phrase** (`type: 'speak-phrase'`):
  ```js
  {
    type: 'speak-phrase',
    audioLang: 'en-US',
    targetPhrase: 'Nice to meet you',
    hintUz: 'Tanishganimdan xursandman',
    prompt: 'Quyidagi iborani aniq talaffuz qiling:',
    explanation: '...',
  }
  ```

### 3. Duel Word (`duelWords[]`)

```js
{
  word: 'Reliable',
  options: ['Ishonchli', 'Shubhali', 'Qimmat', 'Shovqinli'],
  correct: 0,
  level: 'B1', // 'A1' | 'A2' | 'B1'
}
```

## How to Add a New Language

1. Create `data/<code >.js` exporting `<CODE>_DATA` (with `code`, `name`, `label`, `opponent`, `heroCard`, `skills`, `duelWords`).
2. Create `data/vocab/<code>.js` exporting `<CODE>_VOCAB` rows and register it in `VOCAB_BANKS` inside `data/vocab-bank.js`.
3. Import `<CODE>_DATA` in `state.js`, add it to `LANGUAGE_DATA` and `LANG_ORDER`, and add its BCP-47 tag to `LANG_BCP47` in `practice.js`.
4. Add the language pill/tab buttons in `index.html` with `data-lang="<code>"`.
5. Run `validateVocab(LANGUAGE_DATA)` in the browser console or Node to verify `0 errors`.
