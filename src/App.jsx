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
