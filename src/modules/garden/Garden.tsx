import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { messagesData } from '@data/messages'
import { transitions } from '@components/animations/MotionPresets'

const flowers = [
  { id: 'f1', emoji: '🌷', x: 18, y: 62, note: 0 },
  { id: 'f2', emoji: '🌸', x: 38, y: 70, note: 1 },
  { id: 'f3', emoji: '🌺', x: 55, y: 58, note: 2 },
  { id: 'f4', emoji: '🌼', x: 72, y: 68, note: 3 },
  { id: 'f5', emoji: '🌻', x: 28, y: 78, note: 4 },
  { id: 'f6', emoji: '🌹', x: 62, y: 80, note: 5 },
]

export function Garden() {
  const [bloomed, setBloomed] = useState<string[]>([])
  const [message, setMessage] = useState<string | null>(null)

  const collect = (id: string, noteIndex: number) => {
    if (!bloomed.includes(id)) {
      setBloomed((b) => [...b, id])
    }
    const note = messagesData[noteIndex % messagesData.length]
    setMessage(note?.message ?? 'Something gentle grows here.')
  }

  return (
    <div className="mx-auto min-h-[calc(100dvh-5.5rem)] max-w-2xl px-4 pb-8 pt-20 safe-top">
      <header className="mb-6 text-center">
        <p className="text-caption mb-2" style={{ color: 'var(--color-accent-soft-blush)' }}>
          Soft ground
        </p>
        <h1 className="text-heading-1 mb-2" style={{ color: 'var(--color-text-primary)' }}>
          Digital Garden
        </h1>
        <p className="text-body-sm" style={{ color: 'var(--color-text-secondary)' }}>
          Tap the flowers. Each one holds a small note. Collected: {bloomed.length}/{flowers.length}
        </p>
      </header>

      <div
        className="relative mx-auto aspect-[3/4] max-h-[60vh] w-full overflow-hidden rounded-3xl sm:aspect-[16/10] sm:max-h-none"
        style={{
          background: 'linear-gradient(180deg, #101018 0%, #1a1520 40%, #1e2a1c 100%)',
          border: '1px solid var(--color-border-subtle)',
        }}
      >
        {/* soft sky glow */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1/3"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(201,135,152,0.12), transparent 70%)' }}
        />

        {flowers.map((f) => {
          const found = bloomed.includes(f.id)
          return (
            <motion.button
              key={f.id}
              type="button"
              onClick={() => collect(f.id, f.note)}
              className="absolute text-3xl sm:text-4xl"
              style={{ left: `${f.x}%`, top: `${f.y}%`, transform: 'translate(-50%, -50%)' }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              animate={{ y: found ? [0, -4, 0] : 0 }}
              transition={{ duration: 2.5, repeat: found ? Infinity : 0, ease: 'easeInOut' }}
              aria-label={found ? 'Collected flower' : 'Pick flower'}
            >
              <span style={{ filter: found ? 'none' : 'grayscale(0.3) opacity(0.85)' }}>{f.emoji}</span>
            </motion.button>
          )
        })}

        <p className="absolute bottom-3 left-0 right-0 text-center text-caption" style={{ color: 'var(--color-text-muted)' }}>
          A quiet garden inside the universe
        </p>
      </div>

      <AnimatePresence>
        {message && (
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={transitions.fast}
          >
            <div className="glass rounded-2xl px-5 py-4 text-center">
              <p className="text-body-sm" style={{ color: 'var(--color-text-secondary)' }}>
                {message}
              </p>
              <button
                type="button"
                onClick={() => setMessage(null)}
                className="mt-3 text-caption"
                style={{ color: 'var(--color-accent-soft-blush)' }}
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Garden
