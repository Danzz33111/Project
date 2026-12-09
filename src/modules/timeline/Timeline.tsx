import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { timelineData } from '@data/timeline'
import { transitions } from '@components/animations/MotionPresets'

export function Timeline() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const sorted = [...timelineData].sort((a, b) => a.date.localeCompare(b.date))
  const selected = sorted.find((e) => e.id === selectedId)

  return (
    <div className="mx-auto max-w-2xl px-4 pb-8 pt-20 safe-top sm:px-6">
      <header className="mb-12 text-center">
        <p className="text-caption mb-3" style={{ color: 'var(--color-accent-soft-blush)' }}>
          Chapters of us
        </p>
        <h1 className="text-heading-1 mb-3" style={{ color: 'var(--color-text-primary)' }}>
          Our Story
        </h1>
        <p className="text-body mx-auto max-w-md" style={{ color: 'var(--color-text-secondary)' }}>
          A timeline of moments that shaped this little universe.
        </p>
      </header>

      <div className="relative">
        <div
          className="absolute bottom-0 left-[15px] top-0 w-px sm:left-1/2 sm:-translate-x-px"
          style={{ background: 'linear-gradient(to bottom, transparent, var(--color-accent-muted-pink), transparent)' }}
        />

        <ul className="space-y-8">
          {sorted.map((event, i) => {
            const isLeft = i % 2 === 0
            return (
              <motion.li
                key={event.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={transitions.normal}
                className={`relative flex ${isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'} items-start gap-4`}
              >
                <div className="absolute left-[11px] top-2 z-10 h-2.5 w-2.5 rounded-full sm:left-1/2 sm:-translate-x-1/2" style={{ backgroundColor: 'var(--color-accent-dusty-rose)', boxShadow: 'var(--shadow-glow-rose)' }} />

                <button
                  type="button"
                  onClick={() => setSelectedId(event.id)}
                  className={`glass ml-10 w-full rounded-2xl p-4 text-left transition-transform hover:scale-[1.01] sm:ml-0 sm:w-[calc(50%-2rem)] ${isLeft ? 'sm:mr-auto' : 'sm:ml-auto'}`}
                >
                  <p className="text-caption mb-1" style={{ color: 'var(--color-accent-soft-blush)' }}>
                    {event.date}
                  </p>
                  <h3 className="text-heading-4 mb-1" style={{ color: 'var(--color-text-primary)' }}>
                    {event.title}
                  </h3>
                  <p className="text-body-sm line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>
                    {event.description}
                  </p>
                </button>
              </motion.li>
            )
          })}
        </ul>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" className="absolute inset-0" style={{ backgroundColor: 'rgba(9,9,13,0.85)' }} onClick={() => setSelectedId(null)} aria-label="Close" />
            <motion.div
              className="relative z-10 w-full max-w-md rounded-2xl p-6"
              style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-soft)' }}
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={transitions.normal}
              role="dialog"
              aria-modal="true"
            >
              <p className="text-caption mb-2" style={{ color: 'var(--color-accent-soft-blush)' }}>{selected.date}</p>
              <h2 className="text-heading-3 mb-3" style={{ color: 'var(--color-text-primary)' }}>{selected.title}</h2>
              <p className="text-body" style={{ color: 'var(--color-text-secondary)' }}>{selected.description}</p>
              <button type="button" onClick={() => setSelectedId(null)} className="mt-6 w-full rounded-full py-2.5 text-sm font-medium" style={{ backgroundColor: 'var(--color-accent-dusty-rose)', color: 'var(--color-text-inverse)' }}>
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Timeline
