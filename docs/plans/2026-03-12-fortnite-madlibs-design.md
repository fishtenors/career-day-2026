# Fortnite Madlibs — Design Doc

**Date:** 2026-03-12
**Audience:** 3rd, 4th, and 5th graders at Career Day 2026

## Overview

A simple interactive frontend app with a Fortnite theme. Kids fill in 6 prompts one at a time to build a madlibs story, then the browser reads the story aloud using the Web Speech API.

## Inputs (shown one at a time)

| Step | Prompt | Example |
|------|--------|---------|
| 1 | Your name | "Alex" |
| 2 | A weapon | "rocket launcher" |
| 3 | A place in Fortnite | "Tilted Towers" |
| 4 | A silly action | "moonwalk" |
| 5 | A number | "47" |
| 6 | A best friend's name | "Jordan" |

## The Story

> {name} dropped into {place} with nothing but a {weapon}. The storm was closing in fast — only {number} seconds left! Suddenly, {friend} appeared out of nowhere and said "Quick, we have to {action} our way out of here!" So {name} and {friend} grabbed their gliders, did the most legendary {action} the island had ever seen, and secured the Victory Royale. WINNER WINNER CHICKEN DINNER!

Filled-in words are highlighted in gold in the story display.

## UX Flow

1. Landing screen with Fortnite-styled title and a "Start" button
2. Step-by-step input screen (one prompt at a time)
   - Progress indicator: "Step 2 of 6"
   - Text input with glowing blue border on focus
   - "Next" button advances to next step
   - Final step button reads "Read My Story!"
3. Story reveal screen
   - Full story displayed in a styled card
   - Filled-in words highlighted in gold
   - Browser TTS reads story aloud automatically
   - "Read Again" button to replay TTS
   - "Play Again" button to restart from step 1
4. Smooth fade/slide transition between steps

## Visual Design

- **Background:** Dark navy/black with slow animated storm gradient (purple/blue)
- **Accent color:** Bright yellow/gold for headlines, buttons, highlighted words
- **Font:** `Bangers` from Google Fonts (chunky, close to Fortnite lettering)
- **Inputs:** Dark background, glowing blue border on focus
- **Button:** Large bright yellow with bold drop shadow
- **Story card:** Slightly lighter dark panel, gold highlighted words

## Text-to-Speech

- Browser-native `SpeechSynthesis` API
- No API key or internet required for TTS
- Triggered automatically on story reveal
- "Read Again" button replays

## Tech Stack

- Vite + React
- Plain CSS (no UI library)
- Google Fonts via `<link>` in `index.html`
- No backend, runs with `npm run dev`

## File Structure

```
career-day-2026/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```
