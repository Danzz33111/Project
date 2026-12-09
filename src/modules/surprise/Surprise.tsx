import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Lock, Unlock } from 'lucide-react'
import { surpriseConfig } from '@data/surprise'
import { loadState, saveState } from '@services/storage/localStore'
import { transitions } from '@components/animations/MotionPresets'

export function Surprise() {
  const [unlocked, setUnlocked] = useState(() => loadState().unlockedSurprise)
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [revealing, setRevealing] = useState(false)

  const tryUnlock = () => {
    const answer = input.trim().toLowerCase()
    const expected =
      surpriseConfig.unlockType === 'riddle'
        ? (surpriseConfig.riddleAnswer ?? '').toLowerCase()
        : (surpriseConfig.passcode ?? '').toLowerCase()

    if (answer && answer === expected) {
      setError('')
      setRevealing(true)
      window.setTimeout(() => {
        setUnlocked(true)
        setRevealing(false)
        saveState({ unlockedSurprise: true })
      }, 900)
    } else {
      setError('Not quite. Try again gently.')
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5.5rem)] max-w-md flex-col items-center justify-center px-4 py-20 text-center safe-top">
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={transitions.slow}
            className="w-full"
          >
            <div
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full"
              style={{ backgroundColor: 'rgba(201,135,152,0.15)', boxShadow: 'var(--shadow-glow-rose)' }}
            >
              {revealing ? <Unlock size={32} style={{ color: 'var(--color-accent-dusty-rose)' }} /> : <Lock size={32} style={{ color: 'var(--color-accent-dusty-rose)' }} />}
            </div>
            <h1 className="text-heading-2 mb-3" style={{ color: 'var(--color-text-primary)' }}>
              {surpriseConfig.title}
            </h1>
            <p className="text-body mb-8" style={{ color: 'var(--color-text-secondary)' }}>
              {surpriseConfig.lockedMessage}
            </p>

            {surpriseConfig.unlockType === 'riddle' && surpriseConfig.riddle && (
              <p className="text-body-sm mb-4 italic" style={{ color: 'var(--color-text-muted)' }}>
                {surpriseConfig.riddle}
              </p>
            )}

            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                setError('')
              }}
              onKeyDown={(e) => e.key === 'Enter' && tryUnlock()}
              placeholder={surpriseConfig.unlockType === 'riddle' ? 'Your answer' : 'Passcode'}
              className="mb-3 w-full rounded-full border px-5 py-3 text-center text-sm outline-none"
              style={{
                backgroundColor: 'var(--color-bg-elevated)',
                borderColor: 'var(--color-border-soft)',
                color: 'var(--color-text-primary)',
              }}
              autoComplete="off"
            />
            {error && (
              <p className="mb-3 text-body-sm" style={{ color: 'var(--color-error)' }}>
                {error}
              </p>
            )}
            <button
              type="button"
              onClick={tryUnlock}
              disabled={revealing}
              className="w-full rounded-full py-3.5 text-sm font-medium"
              style={{ backgroundColor: 'var(--color-accent-dusty-rose)', color: 'var(--color-text-inverse)' }}
            >
              {revealing ? 'Opening…' : 'Unlock'}
            </button>
            <p className="mt-4 text-caption" style={{ color: 'var(--color-text-muted)' }}>
              Hint for demo: try “universe”
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={transitions.slow}
            className="w-full"
          >
            <div
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full"
              style={{ backgroundColor: 'rgba(201,135,152,0.2)', boxShadow: 'var(--shadow-glow-rose)' }}
            >
              <Gift size={32} style={{ color: 'var(--color-accent-dusty-rose)' }} />
            </div>
            <h1 className="text-heading-2 mb-4" style={{ color: 'var(--color-text-primary)' }}>
              Opened for you
            </h1>
            <div className="glass rounded-2xl px-6 py-6 text-left">
              <p className="text-body whitespace-pre-line leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {surpriseConfig.message}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Surprise
