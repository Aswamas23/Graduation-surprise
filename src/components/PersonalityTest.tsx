import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { qualities } from '../data/qualities'

interface Props {
  onComplete: () => void
}

const SIZE_STYLES = {
  sm: { padding: '6px 14px', fontSize: '0.85rem' },
  md: { padding: '8px 18px', fontSize: '1rem' },
  lg: { padding: '10px 22px', fontSize: '1.1rem' },
}

// IDs of the four "Very handsome" cards
const HANDSOME_IDS = ['q2', 'q3', 'q4', 'q5']
const HANDSOME_ID_SET = new Set(HANDSOME_IDS)

export default function PersonalityTest({ onComplete }: Props) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  const toggle = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  // Count how many "Very handsome" cards are currently selected
  const handsomeSelected = HANDSOME_IDS.filter((id) => selectedIds.has(id)).length
  const handsomeNeeded = 3

  const showReveal = handsomeSelected >= handsomeNeeded

  // Hint message based on progress
  const getHint = () => {
    if (handsomeSelected === 0) return 'Hint: some qualities are more important than others... 👀'
    if (handsomeSelected === 1) return `${handsomeNeeded - handsomeSelected} more "Very handsome" to unlock the next page 👑`
    if (handsomeSelected === 2) return `So close! Just ${handsomeNeeded - handsomeSelected} more... you know it's true 👑`
    return null
  }

  const hint = getHint()

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #35105F 0%, #54218F 40%, #EDE4FA 100%)',
        padding: '80px 20px 60px',
      }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '16px' }}
        >
          <h1
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 900,
              color: '#FFFFFF',
              fontSize: 'clamp(1.8rem, 5vw, 3rem)',
              marginBottom: '12px',
            }}
          >
            Now let&apos;s talk about Adrian...
          </h1>
          <p
            style={{
              fontFamily: 'Lato, sans-serif',
              color: '#EDE4FA',
              fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
            }}
          >
            Click the qualities that describe him. Be honest though. 😇
          </p>
        </motion.div>

        {/* Counter + hint */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <motion.div
            animate={{ color: showReveal ? '#B99AE8' : '#D9D5E2' }}
            style={{
              fontFamily: 'Lato, sans-serif',
              fontSize: '0.95rem',
              marginBottom: '8px',
            }}
          >
            {selectedIds.size} qualities selected{showReveal ? ' ✨' : ''}
          </motion.div>

          <AnimatePresence mode="wait">
            {!showReveal && hint && (
              <motion.p
                key={hint}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                style={{
                  fontFamily: 'Lato, sans-serif',
                  fontSize: '0.88rem',
                  color: '#B99AE8',
                  fontStyle: 'italic',
                }}
              >
                {hint}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Cards */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'center',
          }}
        >
          {qualities.map((q, i) => {
            const isSelected = selectedIds.has(q.id)
            const isHandsome = HANDSOME_ID_SET.has(q.id)
            const sizeStyle = SIZE_STYLES[q.size]

            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggle(q.id)}
                style={{
                  ...sizeStyle,
                  borderRadius: '9999px',
                  border: `2px solid ${isSelected ? '#54218F' : isHandsome ? '#B99AE8' : '#B99AE8'}`,
                  backgroundColor: isSelected ? '#54218F' : '#FFFFFF',
                  color: isSelected ? '#FFFFFF' : '#54218F',
                  cursor: 'pointer',
                  fontFamily: 'Lato, sans-serif',
                  fontWeight: isSelected ? 700 : 400,
                  boxShadow: isSelected
                    ? '0 0 16px rgba(84, 33, 143, 0.5), 0 0 32px rgba(185, 154, 232, 0.3)'
                    : isHandsome
                    ? '0 2px 12px rgba(185, 154, 232, 0.4)'
                    : '0 2px 8px rgba(185, 154, 232, 0.2)',
                  transition: 'background-color 0.2s, color 0.2s, box-shadow 0.2s',
                  userSelect: 'none',
                  outline: isHandsome && !isSelected ? '1px dashed #B99AE8' : 'none',
                  outlineOffset: '2px',
                }}
              >
                {q.label}{isHandsome ? ' 👑' : ''}
              </motion.div>
            )
          })}
        </div>

        {/* Unlock requirement notice */}
        {!showReveal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            style={{
              textAlign: 'center',
              marginTop: '36px',
              fontFamily: 'Lato, sans-serif',
              fontSize: '0.85rem',
              color: '#D9D5E2',
            }}
          >
            Select at least <strong style={{ color: '#B99AE8' }}>3 × "Very handsome"</strong> to continue
            {handsomeSelected > 0 && (
              <span style={{ color: '#B99AE8' }}> ({handsomeSelected}/3 ✓)</span>
            )}
          </motion.div>
        )}

        {/* Reveal button */}
        <AnimatePresence>
          {showReveal && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '48px', gap: '12px' }}
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  color: '#FFFFFF',
                  fontSize: '1rem',
                  fontStyle: 'italic',
                }}
              >
                See? Wasn&apos;t that hard to admit 😂
              </motion.p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onComplete}
                style={{
                  backgroundColor: '#54218F',
                  color: '#FFFFFF',
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontWeight: 700,
                  fontSize: '1.2rem',
                  padding: '16px 40px',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 20px rgba(84, 33, 143, 0.4)',
                }}
              >
                Okay, enough about him 😂
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
