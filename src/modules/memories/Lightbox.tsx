import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { MemoryItem } from '../../types'
import { transitions } from '@components/animations/MotionPresets'

interface LightboxProps {
  items: MemoryItem[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const item = items[index]

  const goPrev = useCallback(() => {
    onNavigate((index - 1 + items.length) % items.length)
  }, [index, items.length, onNavigate])

  const goNext = useCallback(() => {
    onNavigate((index + 1) % items.length)
  }, [index, items.length, onNavigate])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, goPrev, goNext])

  if (!item) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={transitions.fast}
      >
        <button
          type="button"
          className="absolute inset-0 cursor-default"
          style={{ backgroundColor: 'rgba(9, 9, 13, 0.88)' }}
          onClick={onClose}
          aria-label="Close lightbox"
        />

        <motion.div
          className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl"
          style={{ backgroundColor: 'var(--color-bg-elevated)' }}
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={transitions.normal}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <div
            className="relative flex aspect-[4/3] items-center justify-center"
            style={{ backgroundColor: 'var(--color-bg-charcoal)' }}
          >
            {item.image ? (
              <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-center">
                <span className="text-4xl opacity-40">✧</span>
                <p className="text-body-sm" style={{ color: 'var(--color-text-muted)' }}>
                  Add an image to public/images/memories/
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2 p-5">
            <p className="text-caption" style={{ color: 'var(--color-accent-soft-blush)' }}>
              {item.date}
              {item.location ? ` · ${item.location}` : ''}
            </p>
            <h2 className="text-heading-3" style={{ color: 'var(--color-text-primary)' }}>
              {item.title}
            </h2>
            <p className="text-body-sm" style={{ color: 'var(--color-text-secondary)' }}>
              {item.description}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 rounded-full p-2"
            style={{ backgroundColor: 'rgba(0,0,0,0.45)', color: 'var(--color-text-primary)' }}
            aria-label="Close"
          >
            <X size={18} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-2 top-1/3 -translate-y-1/2 rounded-full p-2"
                style={{ backgroundColor: 'rgba(0,0,0,0.4)', color: 'var(--color-text-primary)' }}
                aria-label="Previous"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="absolute right-2 top-1/3 -translate-y-1/2 rounded-full p-2"
                style={{ backgroundColor: 'rgba(0,0,0,0.4)', color: 'var(--color-text-primary)' }}
                aria-label="Next"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default Lightbox
