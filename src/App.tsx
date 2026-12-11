import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ParticleBackground from './components/ParticleBackground'
import ProgressIndicator from './components/ProgressIndicator'
import MusicToggle from './components/MusicToggle'
import GoatTest from './components/GoatTest'
import PersonalityTest from './components/PersonalityTest'
import MemoryLane from './components/MemoryLane'
import GraduationCelebration from './components/GraduationCelebration'
import PoemScroll from './components/PoemScroll'
import FinalEnding from './components/FinalEnding'

type Screen = 'goat' | 'personality' | 'memory' | 'graduation' | 'poem' | 'ending'

const SCREEN_ORDER: Screen[] = [
  'goat',
  'personality',
  'memory',
  'graduation',
  'poem',
  'ending',
]

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('goat')

  const advance = () => {
    setCurrentScreen((prev) => {
      const idx = SCREEN_ORDER.indexOf(prev)
      if (idx < SCREEN_ORDER.length - 1) return SCREEN_ORDER[idx + 1]
      return prev
    })
  }

  const restart = () => setCurrentScreen('goat')

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <ParticleBackground />
      <ProgressIndicator currentScreen={currentScreen} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <AnimatePresence mode="wait">
          {currentScreen === 'goat' && (
            <motion.div
              key="goat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GoatTest onComplete={advance} />
            </motion.div>
          )}
          {currentScreen === 'personality' && (
            <motion.div
              key="personality"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PersonalityTest onComplete={advance} />
            </motion.div>
          )}
          {currentScreen === 'memory' && (
            <motion.div
              key="memory"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <MemoryLane onComplete={advance} />
            </motion.div>
          )}
          {currentScreen === 'graduation' && (
            <motion.div
              key="graduation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GraduationCelebration onComplete={advance} />
            </motion.div>
          )}
          {currentScreen === 'poem' && (
            <motion.div
              key="poem"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PoemScroll onComplete={advance} />
            </motion.div>
          )}
          {currentScreen === 'ending' && (
            <motion.div
              key="ending"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <FinalEnding onComplete={advance} onRestart={restart} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <MusicToggle />
    </div>
  )
}
