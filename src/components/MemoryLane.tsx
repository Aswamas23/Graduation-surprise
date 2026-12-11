import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getOrderedPhotos } from '../data/photos'
import PhotoGallery from './PhotoGallery'

interface Props {
  onComplete: () => void
}

export default function MemoryLane({ onComplete }: Props) {
  const [phase, setPhase] = useState<'intro' | 'gallery' | 'final'>('intro')
  const photos = getOrderedPhotos()

  useEffect(() => {
    if (phase === 'intro') {
      const timer = setTimeout(() => setPhase('gallery'), 3000)
      return () => clearTimeout(timer)
    }
    return undefined
  }, [phase])

  if (phase === 'intro') {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #35105F 0%, #54218F 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
          textAlign: 'center',
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontStyle: 'italic',
            fontWeight: 700,
            color: '#FFFFFF',
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            maxWidth: '700px',
            lineHeight: 1.5,
            marginBottom: '32px',
          }}
        >
          Every picture tells a story. Here&apos;s a little collection of yours.
        </motion.h2>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setPhase('gallery')}
          style={{
            backgroundColor: 'rgba(255,255,255,0.15)',
            color: '#FFFFFF',
            fontFamily: 'Lato, sans-serif',
            fontWeight: 700,
            fontSize: '1rem',
            padding: '12px 32px',
            borderRadius: '12px',
            border: '2px solid rgba(255,255,255,0.4)',
            cursor: 'pointer',
          }}
        >
          Let&apos;s Begin →
        </motion.button>
      </div>
    )
  }

  if (phase === 'gallery') {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(180deg, #EDE4FA 0%, #FAF8FF 100%)',
          paddingTop: '60px',
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontWeight: 700,
            color: '#54218F',
            fontSize: 'clamp(1.4rem, 3.5vw, 2.2rem)',
            textAlign: 'center',
            marginBottom: '32px',
          }}
        >
          Memory Lane 📸
        </motion.h2>
        <PhotoGallery photos={photos} onComplete={() => setPhase('final')} />
      </div>
    )
  }

  // phase === 'final'
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #35105F 0%, #54218F 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        textAlign: 'center',
      }}
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontStyle: 'italic',
          color: '#FFFFFF',
          fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
          maxWidth: '600px',
          lineHeight: 1.6,
          marginBottom: '40px',
        }}
      >
        Forty pictures, countless memories, and a person worth celebrating.
      </motion.p>
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onComplete}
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
        }}
      >
        Continue to Celebration →
      </motion.button>
    </div>
  )
}
