import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { getPhotoUrl } from '../data/photos'

interface Photo {
  id: string
  filename: string
  caption: string
  order: number
}

interface Props {
  photos: Photo[]
  onComplete: () => void
}

const ROTATIONS = [-3, 2, -1.5, 1, -2.5, 3, -0.5, 2.5, -2, 1.5]

export default function PhotoGallery({ photos, onComplete }: Props) {
  const [errorIds, setErrorIds] = useState<Set<string>>(new Set())
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const handleError = useCallback((id: string) => {
    setErrorIds((prev) => new Set([...prev, id]))
  }, [])

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }, [])

  const closeLightbox = useCallback(() => setLightboxOpen(false), [])

  const prevPhoto = useCallback(() => {
    setLightboxIndex((i) => (i - 1 + photos.length) % photos.length)
  }, [photos.length])

  const nextPhoto = useCallback(() => {
    setLightboxIndex((i) => (i + 1) % photos.length)
  }, [photos.length])

  useEffect(() => {
    if (!lightboxOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevPhoto()
      else if (e.key === 'ArrowRight') nextPhoto()
      else if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxOpen, prevPhoto, nextPhoto, closeLightbox])

  return (
    <div style={{ padding: '20px 16px 60px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '24px',
          marginBottom: '48px',
        }}
      >
        {photos.map((photo, i) => {
          const hasError = errorIds.has(photo.id)
          const rotation = ROTATIONS[i % ROTATIONS.length]

          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.04, 1.2) }}
              whileHover={{ scale: 1.04, zIndex: 10 }}
              onClick={() => openLightbox(i)}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '4px',
                padding: '12px 12px 32px',
                boxShadow: '0 4px 20px rgba(185, 154, 232, 0.4)',
                transform: `rotate(${rotation}deg)`,
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              {hasError ? (
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '1',
                    backgroundColor: '#54218F',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '2px',
                    color: '#EDE4FA',
                    fontSize: '0.8rem',
                    textAlign: 'center',
                    padding: '8px',
                    gap: '8px',
                  }}
                >
                  <span style={{ fontSize: '1.5rem' }}>📷</span>
                  <span style={{ fontFamily: '"Dancing Script", cursive' }}>{photo.caption}</span>
                </div>
              ) : (
                <img
                  src={getPhotoUrl(photo.filename)}
                  alt={photo.caption}
                  onError={() => handleError(photo.id)}
                  style={{
                    width: '100%',
                    aspectRatio: '1',
                    objectFit: 'cover',
                    borderRadius: '2px',
                    display: 'block',
                  }}
                />
              )}
              <p
                style={{
                  position: 'absolute',
                  bottom: '8px',
                  left: 0,
                  right: 0,
                  textAlign: 'center',
                  fontFamily: '"Dancing Script", cursive',
                  color: '#54218F',
                  fontSize: '0.85rem',
                  padding: '0 8px',
                }}
              >
                {photo.caption}
              </p>
            </motion.div>
          )
        })}
      </div>

      {/* Continue button */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onComplete}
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
            boxShadow: '0 4px 20px rgba(84, 33, 143, 0.4)',
          }}
        >
          Continue →
        </motion.button>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(53, 16, 95, 0.95)',
              zIndex: 500,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                backgroundColor: 'rgba(255,255,255,0.15)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                cursor: 'pointer',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={20} />
            </button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                style={{ maxWidth: '90vw', maxHeight: '70vh', textAlign: 'center' }}
              >
                {errorIds.has(photos[lightboxIndex].id) ? (
                  <div
                    style={{
                      width: '300px',
                      height: '300px',
                      backgroundColor: '#54218F',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '8px',
                      color: '#EDE4FA',
                      fontSize: '1rem',
                      fontFamily: '"Dancing Script", cursive',
                    }}
                  >
                    {photos[lightboxIndex].caption}
                  </div>
                ) : (
                  <img
                    src={getPhotoUrl(photos[lightboxIndex].filename)}
                    alt={photos[lightboxIndex].caption}
                    onError={() => handleError(photos[lightboxIndex].id)}
                    style={{
                      maxWidth: '90vw',
                      maxHeight: '70vh',
                      objectFit: 'contain',
                      borderRadius: '8px',
                      boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
                    }}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <p
              style={{
                marginTop: '16px',
                fontFamily: '"Dancing Script", cursive',
                color: '#EDE4FA',
                fontSize: '1.2rem',
              }}
            >
              {photos[lightboxIndex].caption}
            </p>

            {/* Nav */}
            <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
              <button
                onClick={prevPhoto}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '44px',
                  height: '44px',
                  cursor: 'pointer',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={nextPhoto}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '44px',
                  height: '44px',
                  cursor: 'pointer',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.4)', marginTop: '8px', fontSize: '0.85rem' }}>
              {lightboxIndex + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
