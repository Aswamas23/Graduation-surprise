import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  onComplete: () => void
}

const CONFETTI_COLORS = ['#54218F', '#B99AE8', '#EDE4FA', '#FFFFFF', '#D9D5E2', '#35105F']

function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min) + min)
}

export default function GoatTest({ onComplete }: Props) {
  const [answered, setAnswered] = useState(false)
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0, initialized: false })
  const [noAttempts, setNoAttempts] = useState(0)
  const [showHint, setShowHint] = useState(false)

  const moveNoButton = useCallback(() => {
    const margin = 140
    const x = randomBetween(margin, Math.max(margin + 10, window.innerWidth - margin))
    const y = randomBetween(120, Math.max(130, window.innerHeight - 100))
    setNoPosition({ x, y, initialized: true })
    setNoAttempts((prev) => {
      const next = prev + 1
      if (next >= 3) setShowHint(true)
      return next
    })
  }, [])

  const handleYes = () => {
    setAnswered(true)
    setTimeout(() => onComplete(), 2800)
  }

  const confettiPieces = answered
    ? Array.from({ length: 50 }, (_, i) => ({
        id: i,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        x: randomBetween(-400, 400),
        y: randomBetween(-600, -200),
        rotate: randomBetween(0, 720),
        delay: Math.random() * 0.4,
        isCircle: i % 3 === 0,
      }))
    : []

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #35105F 0%, #54218F 50%, #35105F 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '20px',
      }}
    >
      {/* Confetti overlay */}
      <AnimatePresence>
        {answered && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 50,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {confettiPieces.map((piece) => (
              <motion.div
                key={piece.id}
                initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
                animate={{
                  x: piece.x,
                  y: piece.y,
                  opacity: 0,
                  rotate: piece.rotate,
                  scale: 0.5,
                }}
                transition={{ duration: 1.8, delay: piece.delay, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  width: piece.isCircle ? 10 : 8,
                  height: piece.isCircle ? 10 : 14,
                  borderRadius: piece.isCircle ? '50%' : '2px',
                  backgroundColor: piece.color,
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Intro text */}
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontStyle: 'italic',
          color: '#EDE4FA',
          fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
          textAlign: 'center',
          maxWidth: '500px',
          marginBottom: '40px',
          lineHeight: 1.6,
        }}
      >
        Before we celebrate someone special, we need to settle something important...
      </motion.p>

      {/* Main question */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5, type: 'spring' }}
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontWeight: 900,
          color: '#FFFFFF',
          fontSize: 'clamp(2rem, 6vw, 4rem)',
          textAlign: 'center',
          marginBottom: '50px',
          textShadow: '0 0 30px rgba(185, 154, 232, 0.6)',
        }}
      >
        IS ADRIAN THE GOAT? 🐐
      </motion.h1>

      {/* Answer state */}
      <AnimatePresence>
        {answered ? (
          <motion.p
            key="correct"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              color: '#EDE4FA',
              fontSize: 'clamp(1.1rem, 3vw, 1.6rem)',
              textAlign: 'center',
            }}
          >
            Correct answer. You clearly have excellent taste. ✨
          </motion.p>
        ) : (
          <motion.div
            key="buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            {/* YES button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleYes}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#54218F',
                fontFamily: 'Lato, sans-serif',
                fontWeight: 700,
                fontSize: '1.1rem',
                padding: '14px 36px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(255,255,255,0.3)',
              }}
            >
              YES, OBVIOUSLY 🐐
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hint text */}
      <AnimatePresence>
        {showHint && !answered && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              marginTop: '30px',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontStyle: 'italic',
              color: '#EDE4FA',
              fontSize: '1rem',
              textAlign: 'center',
            }}
          >
            Just admit it. We both know the answer.
          </motion.p>
        )}
      </AnimatePresence>

      {/* NO button — fixed position, dodges on hover/click */}
      {!answered && (
        <motion.button
          onMouseEnter={moveNoButton}
          onClick={moveNoButton}
          animate={
            noPosition.initialized
              ? {
                  x: noPosition.x - window.innerWidth / 2,
                  y: noPosition.y - window.innerHeight / 2,
                }
              : {}
          }
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          style={{
            position: 'fixed',
            left: noPosition.initialized ? 'auto' : '50%',
            top: noPosition.initialized ? 'auto' : '65%',
            transform: noPosition.initialized ? 'none' : 'translateX(60px)',
            backgroundColor: 'rgba(255,255,255,0.15)',
            color: '#EDE4FA',
            fontFamily: 'Lato, sans-serif',
            fontWeight: 700,
            fontSize: '1.1rem',
            padding: '14px 36px',
            borderRadius: '12px',
            border: '2px solid rgba(255,255,255,0.3)',
            cursor: 'pointer',
            zIndex: 10,
          }}
        >
          NO
        </motion.button>
      )}
    </div>
  )
}
