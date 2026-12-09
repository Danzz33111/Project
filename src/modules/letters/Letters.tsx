import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { lettersData, letterCategories } from '@data/letters'
import { loadState, saveState } from '@services/storage/localStore'
import { fadeUp, staggerContainer, transitions } from '@components/animations/MotionPresets'

export function Letters() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [openLetterId, setOpenLetterId] = useState<string | null>(null)
  const [readIds, setReadIds] = useState<string[]>(() => loadState().readLetters)

  const lettersInCategory = useMemo(() => {
    if (!activeCategory) return []
    return lettersData.filter((l) => l.category === activeCategory && !l.isDraft)
  }, [activeCategory])

  const openLetter = lettersData.find((l) => l.id === openLetterId) ?? null

  const markRead = (id: string) => {
    if (readIds.includes(id)) return
    const next = [...readIds, id]
    setReadIds(next)
    saveState({ readLetters: next })
  }

  const handleOpenLetter = (id: string) => {
    setOpenLetterId(id)
    markRead(id)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-8 pt-20 safe-top sm:px-6">
      <motion.header className="mb-10 text-center" variants={staggerContainer} initial="hidden" animate="visible">
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-caption mb-3" style={{ color: 'var(--color-accent-soft-blush)' }}>
          For every kind of day
        </motion.p>
        <motion.h1 variants={fadeUp} transition={transitions.slower} className="text-heading-1 mb-3" style={{ color: 'var(--color-text-primary)' }}>
          Open When
        </motion.h1>
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-body mx-auto max-w-md" style={{ color: 'var(--color-text-secondary)' }}>
          Choose a feeling. Open a letter written for that exact moment.
        </motion.p>
      </motion.header>

      {!activeCategory && (
        <motion.div className="grid gap-3 sm:grid-cols-2" variants={staggerContainer} initial="hidden" animate="visible">
          {letterCategories.map((cat) => {
            const count = lettersData.filter((l) => l.category === cat.id && !l.isDraft).length
            return (
              <motion.button
                key={cat.id}
                type="button"
                variants={fadeUp}
                transition={transitions.normal}
                onClick={() => setActiveCategory(cat.id)}
                className="glass flex items-center gap-4 rounded-2xl px-5 py-4 text-left transition-transform hover:scale-[1.01] active:scale-[0.99]"
              >
                <span className="text-2xl" aria-hidden>
                  {cat.emoji}
                </span>
                <div>
                  <p className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                    {cat.label}
                  </p>
                  <p className="text-body-sm" style={{ color: 'var(--color-text-muted)' }}>
                    {count} letter{count !== 1 ? 's' : ''}
                  </p>
                </div>
              </motion.button>
            )
          })}
        </motion.div>
      )}

      {activeCategory && !openLetter && (
        <div>
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className="mb-6 text-sm"
            style={{ color: 'var(--color-accent-soft-blush)' }}
          >
            ← All categories
          </button>
          <div className="space-y-3">
            {lettersInCategory.map((letter) => (
              <button
                key={letter.id}
                type="button"
                onClick={() => handleOpenLetter(letter.id)}
                className="glass w-full rounded-2xl px-5 py-4 text-left transition-transform hover:scale-[1.01]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                      {letter.title}
                    </p>
                    {letter.subtitle && (
                      <p className="text-body-sm" style={{ color: 'var(--color-text-muted)' }}>
                        {letter.subtitle}
                      </p>
                    )}
                  </div>
                  {readIds.includes(letter.id) && (
                    <span className="text-caption shrink-0" style={{ color: 'var(--color-accent-muted-pink)' }}>
                      Read
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {openLetter && (
          <motion.div
            className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0"
              style={{ backgroundColor: 'rgba(9,9,13,0.85)' }}
              onClick={() => setOpenLetterId(null)}
              aria-label="Close letter"
            />
            <motion.div
              className="relative z-10 max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-2xl p-6 sm:p-8"
              style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-soft)' }}
              initial={{ y: 24, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={transitions.normal}
              role="dialog"
              aria-modal="true"
            >
              <button
                type="button"
                onClick={() => setOpenLetterId(null)}
                className="absolute right-3 top-3 rounded-full p-2"
                style={{ color: 'var(--color-text-muted)' }}
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <p className="text-caption mb-2" style={{ color: 'var(--color-accent-soft-blush)' }}>
                {openLetter.subtitle ?? 'A letter for you'}
              </p>
              <h2 className="text-heading-3 mb-5" style={{ color: 'var(--color-text-primary)' }}>
                {openLetter.title}
              </h2>
              <p className="text-body whitespace-pre-line leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {openLetter.message}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Letters
