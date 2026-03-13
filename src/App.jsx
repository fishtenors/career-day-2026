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
