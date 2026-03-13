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
