import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { poem, poemTitle, poemClosing } from '../data/poem'

interface Props {
  onComplete: () => void
}

export default function PoemScroll({ onComplete }: Props) {
  const [scrollState, setScrollState] = useState<'initial' | 'unrolling' | 'revealed'>('initial')
  const [showContinue, setShowContinue] = useState(false)

  useEffect(() => {
    if (scrollState === 'revealed') {
      const t = setTimeout(() => setShowContinue(true), poem.length * 400 + 1500)
      return () => clearTimeout(t)
    }
    return undefined
  }, [scrollState])

  const handleUnroll = () => {
    setScrollState('unrolling')
    setTimeout(() => setScrollState('revealed'), 400)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #35105F 0%, #54218F 40%, #EDE4FA 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: scrollState === 'initial' ? 'center' : 'flex-start',
        padding: 'clamp(60px, 8vw, 100px) 16px 60px',
      }}
    >
      {scrollState === 'initial' && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center' }}
        >
          <p
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              color: '#EDE4FA',
              fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
              marginBottom: '32px',
              fontStyle: 'italic',
            }}
          >
            Your Final Surprise
          </p>

          {/* Rolled scroll visual */}
          <div
            style={{
              width: '220px',
              height: '60px',
              margin: '0 auto 32px',
              position: 'relative',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(180deg, #EDE0CC, #F5F0E8, #EDE0CC)',
                borderRadius: '30px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
              }}
            />
            {/* Left rod */}
            <div
              style={{
                position: 'absolute',
                left: '-8px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '16px',
                height: '70px',
                background: 'linear-gradient(90deg, #6B4226, #A0522D, #6B4226)',
                borderRadius: '8px',
              }}
            />
            {/* Right rod */}
            <div
              style={{
                position: 'absolute',
                right: '-8px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '16px',
                height: '70px',
                background: 'linear-gradient(90deg, #6B4226, #A0522D, #6B4226)',
                borderRadius: '8px',
              }}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleUnroll}
            style={{
              backgroundColor: '#54218F',
              color: '#FFFFFF',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 700,
              fontSize: '1.1rem',
              padding: '14px 36px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(84, 33, 143, 0.5)',
            }}
          >
            Unroll your final surprise 📜
          </motion.button>
        </motion.div>
      )}

      <AnimatePresence>
        {(scrollState === 'unrolling' || scrollState === 'revealed') && (
          <motion.div
            key="parchment"
            initial={{ opacity: 0, scaleY: 0.05 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%',
              maxWidth: '680px',
              transformOrigin: 'top center',
              background: 'linear-gradient(180deg, #F5F0E8 0%, #EDE0CC 50%, #F5F0E8 100%)',
              border: '2px solid #B99AE8',
              borderRadius: '8px',
              boxShadow:
                '0 8px 40px rgba(84,33,143,0.3), inset 0 0 60px rgba(237,224,204,0.5)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Paper texture overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(185,154,232,0.06) 29px)',
                pointerEvents: 'none',
              }}
            />

            {/* Top rod */}
            <div
              style={{
                height: '20px',
                background: 'linear-gradient(180deg, #A0522D, #6B4226, #A0522D)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 4px',
              }}
            >
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 40% 40%, #C68642, #6B4226)',
                }}
              />
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 40% 40%, #C68642, #6B4226)',
                }}
              />
            </div>

            {/* Parchment content */}
            <div
              style={{
                padding: 'clamp(24px, 5vw, 40px) clamp(20px, 6vw, 48px)',
                position: 'relative',
                zIndex: 1,
              }}
            >
              {/* Decorative corners */}
              <span
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  color: '#B99AE8',
                  fontSize: '1.4rem',
                }}
              >
                ❧
              </span>
              <span
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  color: '#B99AE8',
                  fontSize: '1.4rem',
                }}
              >
                ❦
              </span>
              <span
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '12px',
                  color: '#B99AE8',
                  fontSize: '1.4rem',
                }}
              >
                ✦
              </span>
              <span
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '12px',
                  color: '#B99AE8',
                  fontSize: '1.4rem',
                }}
              >
                ✦
              </span>

              {/* Title */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: scrollState === 'revealed' ? 1 : 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                style={{ textAlign: 'center', marginBottom: '28px' }}
              >
                <h2
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontWeight: 700,
                    color: '#54218F',
                    fontSize: 'clamp(1rem, 3vw, 1.5rem)',
                    letterSpacing: '0.15em',
                    paddingBottom: '12px',
                    borderBottom: '1px solid #B99AE8',
                    display: 'inline-block',
                  }}
                >
                  {poemTitle}
                </h2>
              </motion.div>

              {/* Stanzas */}
              {poem.map((stanza, si) => (
                <motion.div
                  key={si}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: scrollState === 'revealed' ? 1 : 0,
                    y: scrollState === 'revealed' ? 0 : 10,
                  }}
                  transition={{ delay: 0.6 + si * 0.4, duration: 0.7 }}
                  style={{ textAlign: 'center', marginBottom: '24px' }}
                >
                  {stanza.lines.map((line, li) => (
                    <p
                      key={li}
                      style={{
                        fontFamily: '"Dancing Script", cursive',
                        color: '#35105F',
                        fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                        lineHeight: 2,
                        margin: 0,
                      }}
                    >
                      {line}
                    </p>
                  ))}
                </motion.div>
              ))}

              {/* Closing lines */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: scrollState === 'revealed' ? 1 : 0,
                  y: scrollState === 'revealed' ? 0 : 10,
                }}
                transition={{ delay: 0.6 + poem.length * 0.4 + 0.2, duration: 0.8 }}
                style={{
                  textAlign: 'center',
                  marginTop: '8px',
                  paddingTop: '16px',
                  borderTop: '1px solid #B99AE8',
                }}
              >
                {poemClosing.map((line, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: '"Dancing Script", cursive',
                      color: '#54218F',
                      fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
                      fontWeight: 700,
                      lineHeight: 2,
                      margin: 0,
                    }}
                  >
                    {line}
                  </p>
                ))}
              </motion.div>
            </div>

            {/* Bottom rod */}
            <div
              style={{
                height: '20px',
                background: 'linear-gradient(180deg, #A0522D, #6B4226, #A0522D)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 4px',
              }}
            >
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 40% 40%, #C68642, #6B4226)',
                }}
              />
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 40% 40%, #C68642, #6B4226)',
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Continue button */}
      <AnimatePresence>
        {showContinue && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onComplete}
            style={{
              marginTop: '32px',
              backgroundColor: '#54218F',
              color: '#FFFFFF',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 700,
              fontSize: '1.1rem',
              padding: '14px 36px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(84, 33, 143, 0.4)',
            }}
          >
            Continue →
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
