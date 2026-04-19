import { useState, useCallback } from 'react'
import LiquidEther from './components/LiquidEther'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import './App.css'

const COMMANDS = [
  {
    cmd: 'npm create vite@latest portfolio -- --template react',
    outputs: [
      { text: '> create-vite portfolio', color: '#ffffff55' },
      { text: 'Scaffolding project in ./portfolio...', color: '#ffffff55' },
      { text: '✓ Done. Now run:', color: '#4ade80' },
    ],
  },
  {
    cmd: 'npm install',
    outputs: [
      { text: 'added 284 packages in 3.2s', color: '#ffffff55' },
      { text: '94 packages are looking for funding', color: '#facc15' },
      { text: 'found 0 vulnerabilities', color: '#4ade80' },
    ],
  },
  {
    cmd: 'npm run dev',
    outputs: [
      { text: '  VITE v6.3.2  ready in 312ms', color: '#ffffff55' },
      { text: '  ➜  Local:   http://localhost:5173/', color: '#38bdf8' },
      { text: '  ➜  Network: use --host to expose', color: '#ffffff33' },
    ],
  },
]

import { useState as useS, useEffect } from 'react'

function useTypewriter(commands, onAllDone) {
  const [cmdIndex, setCmdIndex] = useS(0)
  const [typed, setTyped] = useS('')
  const [outputs, setOutputs] = useS([])
  const [phase, setPhase] = useS('typing')
  const [outIndex, setOutIndex] = useS(0)
  const [nameGlow, setNameGlow] = useS(1)

  useEffect(() => {
    const cmd = commands[cmdIndex]
    if (!cmd) return
    if (phase === 'typing') {
      if (typed.length < cmd.cmd.length) {
        const t = setTimeout(() => setTyped(cmd.cmd.slice(0, typed.length + 1)), 30 + Math.random() * 20)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('output'), 300)
        return () => clearTimeout(t)
      }
    }
    if (phase === 'output') {
      if (outIndex < cmd.outputs.length) {
        const t = setTimeout(() => {
          setOutputs(prev => [...prev, cmd.outputs[outIndex]])
          setOutIndex(i => i + 1)
        }, 220)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('wait'), 900)
        return () => clearTimeout(t)
      }
    }
    if (phase === 'wait') {
      const nextIndex = cmdIndex + 1
      if (nextIndex >= commands.length) {
        let step = 0
        const glow = setInterval(() => {
          step++
          setNameGlow(0.5 + 0.5 * Math.abs(Math.sin(step * 0.4)))
          if (step > 18) {
            clearInterval(glow)
            setNameGlow(1)
            setTimeout(() => onAllDone(), 600)
          }
        }, 50)
        return () => clearInterval(glow)
      }
      const t = setTimeout(() => {
        setTyped('')
        setOutputs([])
        setOutIndex(0)
        setPhase('typing')
        setCmdIndex(nextIndex)
      }, 200)
      return () => clearTimeout(t)
    }
  }, [phase, typed, outIndex, cmdIndex, commands, onAllDone])

  return { typed, outputs, nameGlow }
}

function LoadingScreen({ onComplete }) {
  const [fading, setFading] = useState(false)
  const handleDone = useCallback(() => {
    setFading(true)
    setTimeout(() => onComplete(), 900)
  }, [onComplete])
  const { typed, outputs, nameGlow } = useTypewriter(COMMANDS, handleDone)

  return (
    <div className={`loading-screen${fading ? ' fade-out' : ''}`}>
      <div className="loading-inner">
        <div className="name-block">
          <span className="name-text" style={{ opacity: nameGlow }}>Christian</span>
          <span className="name-dot">.dev</span>
        </div>
        <div className="terminal-line">
          <span className="prompt">$</span>
          <span className="typed-cmd">{typed}</span>
          <span className="cursor" />
        </div>
        <div className="output-lines">
          {outputs.map((line, i) => (
            <div key={i} className="output-line" style={{ color: line.color, animationDelay: `${i * 0.05}s` }}>
              {line.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      {loaded && (
        <div className="app-wrapper">
          <div className="bg-liquid">
            <LiquidEther
              colors={['#5227FF', '#9333ea', '#c084fc', '#FF9FFC', '#B497CF']}
              mouseForce={20}
              cursorSize={100}
              isViscous
              viscous={30}
              iterationsViscous={32}
              iterationsPoisson={32}
              resolution={0.5}
              isBounce={false}
              autoDemo
              autoSpeed={0.5}
              autoIntensity={2.2}
              takeoverDuration={0.25}
              autoResumeDelay={3000}
              autoRampDuration={0.6}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
          <Navbar />
          <Hero />
        </div>
      )}
    </>
  )
}