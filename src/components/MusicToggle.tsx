import { useEffect, useRef, useState } from 'react'
import { Music, VolumeX } from 'lucide-react'

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const hasStarted = useRef(false)

  // Initialise the audio element once
  useEffect(() => {
    const audio = new Audio(`${import.meta.env.BASE_URL}music/background.mp3`)
    audio.loop = true
    audioRef.current = audio
    return () => { audio.pause() }
  }, [])

  // Autoplay on the first user interaction anywhere on the page
  useEffect(() => {
    const startOnInteraction = () => {
      if (hasStarted.current || !audioRef.current) return
      hasStarted.current = true
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch(() => {})
      // Remove listeners after first interaction
      window.removeEventListener('click', startOnInteraction)
      window.removeEventListener('keydown', startOnInteraction)
      window.removeEventListener('touchstart', startOnInteraction)
    }

    window.addEventListener('click', startOnInteraction)
    window.addEventListener('keydown', startOnInteraction)
    window.addEventListener('touchstart', startOnInteraction)

    return () => {
      window.removeEventListener('click', startOnInteraction)
      window.removeEventListener('keydown', startOnInteraction)
      window.removeEventListener('touchstart', startOnInteraction)
    }
  }, [])

  const toggle = () => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play().catch(() => {})
      setIsPlaying(true)
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={isPlaying ? 'Mute music' : 'Play music'}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 200,
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        backgroundColor: '#54218F',
        color: 'white',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 12px rgba(84, 33, 143, 0.4)',
        opacity: 0.85,
      }}
    >
      {isPlaying ? <Music size={18} /> : <VolumeX size={18} />}
    </button>
  )
}
