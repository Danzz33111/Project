import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import type { MemoryItem } from '../../types'
import { transitions } from '@components/animations/MotionPresets'

interface StoryModeProps {
  items: MemoryItem[]
  onClose: () => void
}

export function StoryMode({ items, onClose }: StoryModeProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const item = items[index]
  const duration = 5000

  const next = useCallback(() => {
    setIndex((i) => {
      if (i + 1 >= items.length) {
        onClose()
        return i
      }
      return i + 1
    })
  }, [items.length, onClose])

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1))
  }, [])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (paused || items.length === 0) return
    const id = window.setTimeout(next, duration)
    return () => window.clearTimeout(id)
  }, [index, paused, next, items.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === ' ') {
        e.preventDefault()
        setPaused((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, next, prev])

  if (!item) return null

  return (
    <div className="fixed inset-0 z-[var(--z-modal)] flex flex-col" style={{ backgroundColor: '#09090D' }}>
      {/* progress bars */}
      <div className="flex gap-1 px-3 pt-[max(0.75rem,var(--safe-top))]">
        {items.map((_, i) => (
          <div key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/20">
            <motion.div
              className="h-full bg-white/90"
              initial={false}
              animate={{
                width: i < index ? '100%' : i === index ? (paused ? undefined : '100%') : '0%',
              }}
              transition={
                i === index && !paused
                  ? { duration: duration / 1000, ease: 'linear' }
                  : { duration: 0.15 }
              }
              key={`${index}-${i}-${paused}`}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-caption text-white/70">
          {index + 1} / {items.length}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => setPaused((p) => !p)} className="rounded-full p-2 text-white/80" aria-label={paused ? 'Play' : 'Pause'}>
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-white/80" aria-label="Close story">
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-8">
        <button type="button" className="absolute left-0 top-0 h-full w-1/3" onClick={prev} aria-label="Previous" />
        <button type="button" className="absolute right-0 top-0 h-full w-1/3" onClick={next} aria-label="Next" />

        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            className="relative z-10 w-full max-w-lg text-center"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={transitions.normal}
          >
            <div
              className="mx-auto mb-6 flex aspect-[4/3] max-h-[45vh] items-center justify-center overflow-hidden rounded-2xl"
              style={{ backgroundColor: 'var(--color-bg-elevated)' }}
            >
              {item.image ? (
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
              ) : (
                <span className="text-4xl opacity-30">✧</span>
              )}
            </div>
            <p className="text-caption mb-2 text-white/60">{item.date}</p>
            <h2 className="text-heading-2 mb-3 text-white">{item.title}</h2>
            <p className="text-body text-white/75">{item.description}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-6 pb-[max(1rem,var(--safe-bottom))]">
        <button type="button" onClick={prev} className="rounded-full p-3 text-white/70" aria-label="Previous">
          <ChevronLeft size={22} />
        </button>
        <button type="button" onClick={next} className="rounded-full p-3 text-white/70" aria-label="Next">
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  )
}

export default StoryMode
