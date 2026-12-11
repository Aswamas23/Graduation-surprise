import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface Props {
  onComplete: () => void
  onRestart: () => void
}

interface FloatingItem {
  id: number
  x: number
  y: number
  delay: number
  duration: number
  emoji: string
}

export default function FinalEnding({ onRestart }: Props) {
  const [items] = useState<FloatingItem[]>(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      y: Math.random() * 80 + 10,
      delay: Math.random() * 3,
      duration: Math.random() * 4 + 4,
      emoji: i % 3 === 0 ? '❤️' : i % 3 === 1 ? '✨' : '⭐',
    }))
  )

  const [showText, setShowText] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowText(true), 600)
    const t2 = setTimeout(() => setShowButton(true), 2200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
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
        padding: '40px 20px',
        textAlign: 'center',
      }}
    >
      {/* Floating particles */}
      {items.map((item) => (
        <motion.span
          key={item.id}
          style={{
            position: 'absolute',
            left: `${item.x}%`,
            top: `${item.y}%`,
            fontSize: 'clamp(0.9rem, 2vw, 1.3rem)',
            pointerEvents: 'none',
            opacity: 0.6,
          }}
          animate={{ y: [-15, 15, -15], opacity: [0.4, 0.8, 0.4] }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.span>
      ))}

      {/* Heart */}
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          fontSize: 'clamp(3rem, 8vw, 5rem)',
          marginBottom: '24px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        ❤️
      </motion.div>

      {showText && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <h2
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 700,
              color: '#FFFFFF',
              fontSize: 'clamp(1.3rem, 4vw, 2.2rem)',
              marginBottom: '16px',
              lineHeight: 1.4,
            }}
          >
            Made especially for you.
          </h2>
          <p
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontStyle: 'italic',
              color: '#EDE4FA',
              fontSize: 'clamp(0.95rem, 2.5vw, 1.2rem)',
              maxWidth: '500px',
              lineHeight: 1.7,
              marginBottom: '40px',
            }}
          >
            Because some people deserve more than just a congratulations message.
          </p>
        </motion.div>
      )}

      {showButton && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRestart}
          style={{
            backgroundColor: '#FFFFFF',
            color: '#54218F',
            fontFamily: '"Playfair Display", Georgia, serif',
            fontWeight: 700,
            fontSize: '1.1rem',
            padding: '14px 36px',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(255,255,255,0.3)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          Replay Your Surprise 🔄
        </motion.button>
      )}
    </div>
  )
}
