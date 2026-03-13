# Fortnite Madlibs Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a step-by-step Fortnite-themed madlibs web app that reads the completed story aloud using the browser's Speech Synthesis API.

**Architecture:** A single-page React app with a state machine managing three screens: landing, step-by-step input, and story reveal. All logic lives in `App.jsx`; all styling in `App.css`. The story template is a pure function that takes an answers object and returns a string.

**Tech Stack:** Vite, React 18, plain CSS, Google Fonts (Bangers), browser `SpeechSynthesis` API, Vitest + @testing-library/react for unit tests.

---

### Task 1: Scaffold Vite + React project

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/App.css`

**Step 1: Scaffold the project**

Run from `/Users/jasonb/Development/career-day-2026`:
```bash
npm create vite@latest . -- --template react
```
When prompted about non-empty directory, choose "Ignore files and continue".

**Step 2: Install dependencies**

```bash
npm install
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

**Step 3: Configure Vitest**

Replace contents of `vite.config.js`:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test-setup.js',
  },
})
```

**Step 4: Create test setup file**

Create `src/test-setup.js`:
```js
import '@testing-library/jest-dom'
```

**Step 5: Add test script to package.json**

In `package.json`, ensure `"scripts"` includes:
```json
"test": "vitest run",
"test:watch": "vitest"
```

**Step 6: Verify dev server starts**

```bash
npm run dev
```
Expected: Server running at `http://localhost:5173`. Open in browser and confirm default Vite+React page loads. Stop server with Ctrl+C.

**Step 7: Commit**

```bash
git add -A
git commit -m "feat: scaffold Vite + React project with Vitest"
```

---

### Task 2: Add Fortnite fonts and base CSS reset

**Files:**
- Modify: `index.html`
- Modify: `src/App.css`

**Step 1: Add Google Font to index.html**

Replace the contents of `index.html` with:
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Bangers&family=Nunito:wght@400;700&display=swap" rel="stylesheet" />
    <title>Fortnite Madlibs</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**Step 2: Replace App.css with base styles**

Replace entire `src/App.css` with:
```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-color: #0a0e1a;
  color: #ffffff;
  font-family: 'Nunito', sans-serif;
  min-height: 100vh;
  overflow: hidden;
}

#root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

/* Animated storm background */
#root::before {
  content: '';
  position: fixed;
  inset: 0;
  background: radial-gradient(ellipse at 70% 40%, rgba(100, 20, 180, 0.35) 0%, transparent 60%),
              radial-gradient(ellipse at 20% 70%, rgba(20, 60, 180, 0.3) 0%, transparent 55%);
  animation: stormPulse 6s ease-in-out infinite alternate;
  z-index: 0;
  pointer-events: none;
}

@keyframes stormPulse {
  from { opacity: 0.6; transform: scale(1); }
  to   { opacity: 1;   transform: scale(1.06); }
}

.screen {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
  max-width: 600px;
  padding: 32px 24px;
  animation: fadeIn 0.4s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

h1 {
  font-family: 'Bangers', cursive;
  font-size: 4rem;
  letter-spacing: 3px;
  color: #ffe033;
  text-shadow: 3px 3px 0 #b8860b, 5px 5px 0 #000;
  text-align: center;
  line-height: 1.1;
}

h2 {
  font-family: 'Bangers', cursive;
  font-size: 2rem;
  letter-spacing: 2px;
  color: #ffe033;
  text-shadow: 2px 2px 0 #000;
  text-align: center;
}

.subtitle {
  font-size: 1.1rem;
  color: #aac4ff;
  text-align: center;
}

.btn {
  font-family: 'Bangers', cursive;
  font-size: 1.6rem;
  letter-spacing: 2px;
  color: #0a0e1a;
  background: #ffe033;
  border: none;
  border-radius: 8px;
  padding: 14px 48px;
  cursor: pointer;
  box-shadow: 0 6px 0 #b8860b, 0 8px 16px rgba(0,0,0,0.5);
  transition: transform 0.1s, box-shadow 0.1s;
  text-transform: uppercase;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 0 #b8860b, 0 12px 20px rgba(0,0,0,0.5);
}

.btn:active {
  transform: translateY(3px);
  box-shadow: 0 3px 0 #b8860b, 0 4px 8px rgba(0,0,0,0.5);
}

.btn-secondary {
  background: transparent;
  color: #ffe033;
  border: 2px solid #ffe033;
  box-shadow: none;
  font-size: 1.1rem;
  padding: 10px 28px;
}

.btn-secondary:hover {
  background: rgba(255, 224, 51, 0.1);
  box-shadow: none;
}

.input-field {
  width: 100%;
  background: rgba(255,255,255,0.05);
  border: 2px solid rgba(255,255,255,0.2);
  border-radius: 8px;
  color: #fff;
  font-family: 'Nunito', sans-serif;
  font-size: 1.4rem;
  padding: 14px 18px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  text-align: center;
}

.input-field:focus {
  border-color: #4fc3f7;
  box-shadow: 0 0 12px rgba(79, 195, 247, 0.4);
}

.progress {
  font-size: 0.9rem;
  color: #aac4ff;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.progress-bar-container {
  width: 100%;
  height: 6px;
  background: rgba(255,255,255,0.1);
  border-radius: 999px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #4fc3f7, #ffe033);
  border-radius: 999px;
  transition: width 0.4s ease;
}

.story-card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 12px;
  padding: 28px 32px;
  font-size: 1.25rem;
  line-height: 1.8;
  text-align: center;
  width: 100%;
}

.highlight {
  color: #ffe033;
  font-weight: 700;
}

.button-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}
```

**Step 3: Verify styles load**

```bash
npm run dev
```
The page background should now be dark navy. Stop server.

**Step 4: Commit**

```bash
git add index.html src/App.css
git commit -m "feat: add Fortnite fonts and base CSS styles"
```

---

### Task 3: Implement story generation (pure function + tests)

**Files:**
- Create: `src/story.js`
- Create: `src/story.test.js`

**Step 1: Write the failing test**

Create `src/story.test.js`:
```js
import { buildStory } from './story'

const answers = {
  name: 'Alex',
  weapon: 'rocket launcher',
  place: 'Tilted Towers',
  action: 'moonwalk',
  number: '47',
  friend: 'Jordan',
}

describe('buildStory', () => {
  it('substitutes all placeholders', () => {
    const result = buildStory(answers)
    expect(result).toContain('Alex')
    expect(result).toContain('rocket launcher')
    expect(result).toContain('Tilted Towers')
    expect(result).toContain('moonwalk')
    expect(result).toContain('47')
    expect(result).toContain('Jordan')
  })

  it('contains no unfilled placeholders', () => {
    const result = buildStory(answers)
    expect(result).not.toMatch(/\{[a-z]+\}/)
  })

  it('returns a non-empty string', () => {
    const result = buildStory(answers)
    expect(typeof result).toBe('string')
    expect(result.length).toBeGreaterThan(0)
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npm test
```
Expected: FAIL — "Cannot find module './story'"

**Step 3: Implement story.js**

Create `src/story.js`:
```js
export function buildStory({ name, weapon, place, action, number, friend }) {
  return `${name} dropped into ${place} with nothing but a ${weapon}. ` +
    `The storm was closing in fast — only ${number} seconds left! ` +
    `Suddenly, ${friend} appeared out of nowhere and said ` +
    `"Quick, we have to ${action} our way out of here!" ` +
    `So ${name} and ${friend} grabbed their gliders, did the most legendary ${action} ` +
    `the island had ever seen, and secured the Victory Royale. ` +
    `WINNER WINNER CHICKEN DINNER!`
}

export const PROMPTS = [
  { key: 'name',   label: 'What is your name?',                   placeholder: 'e.g. Alex' },
  { key: 'weapon', label: 'Name a weapon',                         placeholder: 'e.g. rocket launcher' },
  { key: 'place',  label: 'Name a place in Fortnite',             placeholder: 'e.g. Tilted Towers' },
  { key: 'action', label: 'Name a silly action',                  placeholder: 'e.g. moonwalk' },
  { key: 'number', label: 'Pick a random number',                 placeholder: 'e.g. 47' },
  { key: 'friend', label: "What is your best friend's name?",     placeholder: 'e.g. Jordan' },
]
```

**Step 4: Run test to verify it passes**

```bash
npm test
```
Expected: All 3 tests PASS.

**Step 5: Commit**

```bash
git add src/story.js src/story.test.js
git commit -m "feat: add story template and buildStory function with tests"
```

---

### Task 4: Build the Landing screen component

**Files:**
- Modify: `src/App.jsx`

**Step 1: Replace App.jsx with the Landing screen**

Replace entire `src/App.jsx` with:
```jsx
import { useState, useEffect, useRef } from 'react'
import './App.css'
import { PROMPTS, buildStory } from './story'

function LandingScreen({ onStart }) {
  return (
    <div className="screen">
      <h1>Fortnite Madlibs</h1>
      <p className="subtitle">Fill in the blanks. Hear your story. Win the Victory Royale.</p>
      <button className="btn" onClick={onStart}>
        Drop In!
      </button>
    </div>
  )
}

function InputScreen({ stepIndex, answers, onAnswer }) {
  return <div>Input placeholder</div>
}

function StoryScreen({ answers, onRestart }) {
  return <div>Story placeholder</div>
}

export default function App() {
  const [screen, setScreen] = useState('landing') // 'landing' | 'input' | 'story'
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState({})

  function handleStart() {
    setStepIndex(0)
    setAnswers({})
    setScreen('input')
  }

  return (
    <>
      {screen === 'landing' && <LandingScreen onStart={handleStart} />}
      {screen === 'input'   && <InputScreen stepIndex={stepIndex} answers={answers} onAnswer={() => {}} />}
      {screen === 'story'   && <StoryScreen answers={answers} onRestart={() => setScreen('landing')} />}
    </>
  )
}
```

**Step 2: Verify landing screen renders**

```bash
npm run dev
```
Expected: Dark background, "Fortnite Madlibs" in yellow Bangers font, "Drop In!" button. Stop server.

**Step 3: Commit**

```bash
git add src/App.jsx
git commit -m "feat: add landing screen with Fortnite styling"
```

---

### Task 5: Build the step-by-step Input screen

**Files:**
- Modify: `src/App.jsx`

**Step 1: Replace InputScreen component in App.jsx**

Find and replace the `InputScreen` function (the placeholder) with:
```jsx
function InputScreen({ stepIndex, answers, onAnswer }) {
  const [value, setValue] = useState('')
  const inputRef = useRef(null)
  const prompt = PROMPTS[stepIndex]
  const progress = ((stepIndex) / PROMPTS.length) * 100
  const isLast = stepIndex === PROMPTS.length - 1

  useEffect(() => {
    setValue('')
    inputRef.current?.focus()
  }, [stepIndex])

  function handleSubmit(e) {
    e.preventDefault()
    if (!value.trim()) return
    onAnswer(prompt.key, value.trim())
  }

  return (
    <div className="screen">
      <div className="progress">Step {stepIndex + 1} of {PROMPTS.length}</div>
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <h2>{prompt.label}</h2>
      <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
        <input
          ref={inputRef}
          className="input-field"
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder={prompt.placeholder}
          autoComplete="off"
        />
        <button className="btn" type="submit">
          {isLast ? 'Read My Story!' : 'Next →'}
        </button>
      </form>
    </div>
  )
}
```

**Step 2: Wire up onAnswer in App**

In the `App` component, replace the `handleStart` and state section with:
```jsx
  function handleStart() {
    setStepIndex(0)
    setAnswers({})
    setScreen('input')
  }

  function handleAnswer(key, value) {
    const newAnswers = { ...answers, [key]: value }
    setAnswers(newAnswers)
    if (stepIndex < PROMPTS.length - 1) {
      setStepIndex(stepIndex + 1)
    } else {
      setScreen('story')
    }
  }
```

Then update the `InputScreen` usage to pass `onAnswer`:
```jsx
{screen === 'input' && <InputScreen stepIndex={stepIndex} answers={answers} onAnswer={handleAnswer} />}
```

**Step 3: Verify input flow works**

```bash
npm run dev
```
Click "Drop In!" — you should see Step 1 of 6 with the first prompt. Fill in each field and hit Next. After step 6 you should see the Story placeholder. Stop server.

**Step 4: Commit**

```bash
git add src/App.jsx
git commit -m "feat: add step-by-step input screen with progress bar"
```

---

### Task 6: Build the Story reveal screen with TTS

**Files:**
- Modify: `src/App.jsx`

**Step 1: Replace StoryScreen placeholder in App.jsx**

Find and replace the `StoryScreen` function with:
```jsx
function StoryScreen({ answers, onRestart }) {
  const story = buildStory(answers)
  const storyRef = useRef(null)

  useEffect(() => {
    speakStory(story)
    return () => window.speechSynthesis.cancel()
  }, [story])

  function speakStory(text) {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.92
    utterance.pitch = 1.1
    window.speechSynthesis.speak(utterance)
  }

  function renderStory() {
    const parts = []
    let remaining = story
    const highlights = Object.values(answers)

    // Replace each answer with a highlighted span
    highlights.forEach(word => {
      const idx = remaining.indexOf(word)
      if (idx === -1) return
      if (idx > 0) parts.push(remaining.slice(0, idx))
      parts.push(<span key={word + idx} className="highlight">{word}</span>)
      remaining = remaining.slice(idx + word.length)
    })
    parts.push(remaining)
    return parts
  }

  return (
    <div className="screen">
      <h2>Your Victory Royale Story!</h2>
      <div className="story-card" ref={storyRef}>
        {renderStory()}
      </div>
      <div className="button-row">
        <button className="btn btn-secondary" onClick={() => speakStory(story)}>
          Read Again
        </button>
        <button className="btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  )
}
```

**Step 2: Verify the full flow**

```bash
npm run dev
```
Complete all 6 steps. Story screen should:
- Display the story with filled-in words in gold
- Read the story aloud automatically (ensure speaker volume is up)
- "Read Again" replays the TTS
- "Play Again" returns to the landing screen

Stop server.

**Step 3: Commit**

```bash
git add src/App.jsx
git commit -m "feat: add story reveal screen with TTS and highlight"
```

---

### Task 7: Polish and final verification

**Files:**
- Modify: `src/App.css` (minor additions)

**Step 1: Add overflow scroll to story screen for safety**

Add to the bottom of `src/App.css`:
```css
.story-card {
  max-height: 55vh;
  overflow-y: auto;
}

/* Make story screen scrollable if content overflows */
.screen.story-screen {
  overflow-y: auto;
  max-height: 95vh;
}
```

Add `story-screen` class to the StoryScreen's outer div:
```jsx
<div className="screen story-screen">
```

**Step 2: Run all tests one final time**

```bash
npm test
```
Expected: All tests pass.

**Step 3: Full manual smoke test**

```bash
npm run dev
```
Walk through this checklist:
- [ ] Landing screen shows with Fortnite styling
- [ ] "Drop In!" starts the input flow
- [ ] Progress bar advances each step
- [ ] Final step says "Read My Story!" instead of "Next →"
- [ ] Story screen shows with gold highlighted words
- [ ] TTS reads the story aloud
- [ ] "Read Again" replays TTS
- [ ] "Play Again" resets to landing

**Step 4: Final commit**

```bash
git add src/App.css src/App.jsx
git commit -m "feat: polish story screen layout and overflow"
```

---

## Running the App

```bash
cd /Users/jasonb/Development/career-day-2026
npm run dev
```

Open `http://localhost:5173` in the browser. That's it — no build step needed for the presentation.
