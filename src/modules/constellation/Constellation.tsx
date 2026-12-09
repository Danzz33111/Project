import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { messagesData } from '@data/messages'
import { transitions } from '@components/animations/MotionPresets'

interface Star {
  id: string
  x: number
  y: number
  size: number
  message: string
}

function buildStars(): Star[] {
  const notes = messagesData.length ? messagesData : [{ id: 's0', message: 'You are the brightest star here.' }]
  return notes.slice(0, 12).map((n, i) => {
    const angle = (i / notes.length) * Math.PI * 2
    const radius = 28 + (i % 4) * 12
    const cx = 50 + Math.cos(angle) * radius * 0.7
    const cy = 48 + Math.sin(angle) * radius * 0.55
    return {
      id: n.id,
      x: Math.min(92, Math.max(8, cx)),
      y: Math.min(88, Math.max(12, cy)),
      size: 4 + (i % 3) * 2,
      message: n.message,
    }
  })
}

export function Constellation() {
  const stars = useMemo(() => buildStars(), [])
  const [active, setActive] = useState<Star | null>(null)

  return (
    <div className="relative mx-auto min-h-[calc(100dvh-5.5rem)] max-w-3xl px-4 pb-8 pt-20 safe-top">
      <header className="mb-6 text-center">
        <p className="text-caption mb-2" style={{ color: 'var(--color-accent-soft-blush)' }}>
          Night sky
        </p>
        <h1 className="text-heading-1 mb-2" style={{ color: 'var(--color-text-primary)' }}>
          Constellation
        </h1>
        <p className="text-body-sm" style={{ color: 'var(--color-text-secondary)' }}>
          Tap a star to reveal a hidden message.
        </p>
      </header>

      <div
        className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, #14141c 0%, #09090D 70%)',
          border: '1px solid var(--color-border-subtle)',
        }}
      >
        {/* faint connection lines */}
        <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden>
          {stars.slice(0, -1).map((s, i) => {
            const n = stars[i + 1]!
            return (
              <line
                key={`l-${s.id}`}
                x1={`${s.x}%`}
                y1={`${s.y}%`}
                x2={`${n.x}%`}
                y2={`${n.y}%`}
                stroke="rgba(201,135,152,0.35)"
                strokeWidth="1"
              />
            )
          })}
        </svg>

        {stars.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(s)}
            className="absolute rounded-full transition-transform hover:scale-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent-dusty-rose)]"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size * 2,
              height: s.size * 2,
              transform: 'translate(-50%, -50%)',
              background: 'radial-gradient(circle, #F5F0EE 0%, rgba(201,135,152,0.8) 40%, transparent 70%)',
              boxShadow: '0 0 12px rgba(232,185,196,0.5)',
            }}
            aria-label="Star message"
          />
        ))}

        {/* ambient twinkle orbs */}
        <div className="pointer-events-none absolute left-[20%] top-[30%] h-1 w-1 rounded-full bg-white/40 animate-pulse" />
        <div className="pointer-events-none absolute right-[25%] top-[55%] h-1 w-1 rounded-full bg-white/30 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button type="button" className="absolute inset-0" style={{ backgroundColor: 'rgba(9,9,13,0.8)' }} onClick={() => setActive(null)} aria-label="Close" />
            <motion.div
              className="relative z-10 max-w-sm rounded-2xl px-6 py-6 text-center"
              style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-soft)' }}
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={transitions.normal}
              role="dialog"
              aria-modal="true"
            >
              <p className="text-caption mb-3" style={{ color: 'var(--color-accent-soft-blush)' }}>
                From a star
              </p>
              <p className="text-body" style={{ color: 'var(--color-text-primary)' }}>
                {active.message}
              </p>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="mt-6 rounded-full px-6 py-2 text-sm font-medium"
                style={{ backgroundColor: 'var(--color-accent-dusty-rose)', color: 'var(--color-text-inverse)' }}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Constellation
