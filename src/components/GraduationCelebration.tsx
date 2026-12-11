import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface Props {
  onComplete: () => void
}

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min
}

const CONFETTI_COLORS = ['#FFFFFF', '#EDE4FA', '#B99AE8', '#D9D5E2', '#FAF8FF']

interface ConfettiPiece {
  id: number
  x: number
  color: string
  delay: number
  duration: number
  isCircle: boolean
}

interface Star {
  id: number
  x: number
  y: number
  delay: number
  duration: number
}

export default function GraduationCelebration({ onComplete }: Props) {
  const [confetti] = useState<ConfettiPiece[]>(() =>
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: randomBetween(0, 100),
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: randomBetween(0, 4),
      duration: randomBetween(3, 8),
      isCircle: i % 3 === 0,
    }))
  )

  const [stars] = useState<Star[]>(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: randomBetween(5, 95),
      y: randomBetween(10, 80),
      delay: randomBetween(0, 2),
      duration: randomBetween(2, 4),
    }))
  )

  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShowButton(true), 3000)
    return () => clearTimeout(t)
  }, [])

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
        padding: '80px 20px 60px',
        textAlign: 'center',
      }}
    >
      {/* Confetti */}
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          style={{
            position: 'absolute',
            top: '-20px',
            left: `${piece.x}%`,
            width: piece.isCircle ? 8 : 6,
            height: piece.isCircle ? 8 : 14,
            borderRadius: piece.isCircle ? '50%' : '1px',
            backgroundColor: piece.color,
            pointerEvents: 'none',
          }}
          animate={{ y: ['0vh', '110vh'], rotate: [0, 720], opacity: [1, 0] }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Floating stars */}
      {stars.map((star) => (
        <motion.span
          key={star.id}
          style={{
            position: 'absolute',
            left: `${star.x}%`,
            top: `${star.y}%`,
            fontSize: 'clamp(1rem, 2vw, 1.4rem)',
            pointerEvents: 'none',
          }}
          animate={{ y: [-10, 10, -10], opacity: [0.6, 1, 0.6] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {star.id % 2 === 0 ? '⭐' : '✨'}
        </motion.span>
      ))}

      {/* Graduation cap */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
        style={{ fontSize: 'clamp(4rem, 10vw, 7rem)', marginBottom: '24px' }}
      >
        🎓
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 150, damping: 12, delay: 0.5 }}
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontWeight: 900,
          color: '#FFFFFF',
          fontSize: 'clamp(2.5rem, 7vw, 5rem)',
          marginBottom: '32px',
          textShadow: '0 0 40px rgba(185, 154, 232, 0.8)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        YOU DID IT! 🎓
      </motion.h1>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        style={{
          maxWidth: '640px',
          color: '#EDE4FA',
          fontFamily: 'Lato, sans-serif',
          fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
          lineHeight: 1.8,
          marginBottom: '48px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <p style={{ marginBottom: '16px' }}>
          All the hard work, late nights, challenges, sacrifices and moments of doubt have led to
          this beautiful achievement.
        </p>
        <p style={{ marginBottom: '16px' }}>
          Today, you get to celebrate the person you&apos;ve become and everything you&apos;ve
          accomplished.
        </p>
        <p>This is only the beginning. There are so many beautiful things waiting for you.</p>
      </motion.div>

      {/* Button */}
      {showButton && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onComplete}
          style={{
            backgroundColor: '#FFFFFF',
            color: '#54218F',
            fontFamily: '"Playfair Display", Georgia, serif',
            fontWeight: 700,
            fontSize: '1.1rem',
            padding: '16px 40px',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(255,255,255,0.3)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          One Last Thing...
        </motion.button>
      )}
    </div>
  )
}
