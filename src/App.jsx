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
  const [value, setValue] = useState('')
  const inputRef = useRef(null)
  const prompt = PROMPTS[stepIndex]
  const progress = ((stepIndex + 1) / PROMPTS.length) * 100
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

function StoryScreen({ answers, onRestart }) {
  const story = buildStory(answers)

  function speakStory() {
    const synth = window.speechSynthesis
    synth.cancel()
    synth.resume()
    const utterance = new SpeechSynthesisUtterance(story)
    utterance.rate = 0.9
    utterance.pitch = 1.1
    const voices = synth.getVoices()
    const englishVoice = voices.find(v => v.lang.startsWith('en')) || voices[0]
    if (englishVoice) utterance.voice = englishVoice
    synth.speak(utterance)
  }

  function renderStory() {
    // Build a version of the story with unique markers around each answer occurrence
    // We replace in the original story string, not the remaining string, to handle
    // all occurrences including duplicates
    const MARKER = '\u0000'
    const entries = Object.entries(answers) // [[key, value], ...]

    // Split story into segments: plain text and highlighted spans
    // Use a regex that finds all answer values (longest first to avoid partial matches)
    const answerValues = [...new Set(Object.values(answers))]
    answerValues.sort((a, b) => b.length - a.length) // longest first

    if (answerValues.length === 0) return [story]

    const pattern = new RegExp(
      '(' + answerValues.map(v => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')',
      'g'
    )

    const segments = story.split(pattern)
    const answerSet = new Set(Object.values(answers))

    return segments.map((seg, i) =>
      answerSet.has(seg)
        ? <span key={i} className="highlight">{seg}</span>
        : seg
    )
  }

  return (
    <div className="screen story-screen">
      <h2>Your Victory Royale Story!</h2>
      <div className="story-card">
        {renderStory()}
      </div>
      <div className="button-row">
        <button className="btn btn-secondary" onClick={() => speakStory()}>
          Read Aloud
        </button>
        <button className="btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  )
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

  function handleAnswer(key, value) {
    const newAnswers = { ...answers, [key]: value }
    setAnswers(newAnswers)
    if (stepIndex < PROMPTS.length - 1) {
      setStepIndex(stepIndex + 1)
    } else {
      setScreen('story')
    }
  }

  return (
    <>
      {screen === 'landing' && <LandingScreen onStart={handleStart} />}
      {screen === 'input'   && <InputScreen stepIndex={stepIndex} answers={answers} onAnswer={handleAnswer} />}
      {screen === 'story'   && <StoryScreen answers={answers} onRestart={() => setScreen('landing')} />}
    </>
  )
}
