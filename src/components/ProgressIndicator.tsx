import { motion } from 'framer-motion'

type Screen = 'goat' | 'personality' | 'memory' | 'graduation' | 'poem' | 'ending'

const SCREENS: Screen[] = ['goat', 'personality', 'memory', 'graduation', 'poem']

interface Props {
  currentScreen: Screen
}

export default function ProgressIndicator({ currentScreen }: Props) {
  if (currentScreen === 'ending') return null

  const currentIndex = SCREENS.indexOf(currentScreen)

  return (
    <div
      style={{
        position: 'fixed',
        top: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        display: 'flex',
        gap: '8px',
        alignItems: 'center',
      }}
    >
      {SCREENS.map((screen, i) => {
        const isActive = i === currentIndex
        const isCompleted = i < currentIndex

        return (
          <motion.div
            key={screen}
            animate={{
              scale: isActive ? 1.3 : 1,
              backgroundColor: isActive
                ? '#54218F'
                : isCompleted
                ? '#B99AE8'
                : 'transparent',
            }}
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              border: `2px solid ${
                isCompleted ? '#B99AE8' : isActive ? '#54218F' : '#D9D5E2'
              }`,
            }}
            transition={{ duration: 0.3 }}
          />
        )
      })}
    </div>
  )
}
