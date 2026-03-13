# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server at http://localhost:5173
npm test             # Run tests once
npm run test:watch   # Run tests in watch mode
npm run build        # Production build
npm run lint         # ESLint
```

To run a single test file: `npx vitest run src/story.test.js`

## Architecture

Single-page React app with no backend. All logic is in two files:

- **`src/story.js`** — Pure functions only. `PROMPTS` defines the 6 madlibs inputs (key, label, placeholder). `buildStory(answers)` takes an answers object `{ name, weapon, place, action, number, friend }` and returns the completed story string.

- **`src/App.jsx`** — Three screen components (`LandingScreen`, `InputScreen`, `StoryScreen`) controlled by a state machine in the root `App` component. State: `screen` ('landing' | 'input' | 'story'), `stepIndex` (0–5), `answers` (object). `InputScreen` is driven entirely by `PROMPTS[stepIndex]`. `StoryScreen` calls `buildStory(answers)` and uses `window.speechSynthesis` for TTS via the browser's Web Speech API.

- **`src/App.css`** — All styling. Fortnite theme: dark navy (`#0a0e1a`), gold (`#ffe033`), Bangers font for headings. Key classes: `.screen`, `.btn`, `.btn-secondary`, `.input-field`, `.progress-bar`, `.story-card`, `.highlight`.

## TTS Notes

The app uses `window.speechSynthesis` (Web Speech API) for read-aloud. This API has known reliability issues in Chrome and Brave. The current implementation calls `synth.cancel()` + `synth.resume()` before speaking and explicitly selects an English voice from `getVoices()`. The `voiceschanged` event is used as a fallback if voices haven't loaded yet.
