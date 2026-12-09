import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { quizData } from '@data/quiz'
import { personalConfig } from '@data/config'
import { loadState, saveState } from '@services/storage/localStore'
import { transitions } from '@components/animations/MotionPresets'

type Phase = 'welcome' | 'playing' | 'result'

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = a[i]!
    a[i] = a[j]!
    a[j] = tmp
  }
  return a
}

export function Quiz() {
  const questions = useMemo(() => shuffle(quizData).slice(0, Math.min(5, quizData.length)), [])
  const [phase, setPhase] = useState<Phase>('welcome')
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const current = questions[index]
  const progress = questions.length ? ((index + (showFeedback ? 1 : 0)) / questions.length) * 100 : 0

  const start = () => {
    setPhase('playing')
    setIndex(0)
    setScore(0)
    setSelected(null)
    setShowFeedback(false)
  }

  const choose = (optionIndex: number) => {
    if (showFeedback || !current) return
    setSelected(optionIndex)
    setShowFeedback(true)
    if (optionIndex === current.correctIndex) {
      setScore((s) => s + 1)
    }
  }

  const next = () => {
    if (index + 1 >= questions.length) {
      const finalScore = score
      const best = loadState().quizBestScore ?? 0
      saveState({ quizBestScore: Math.max(best, finalScore) })
      setPhase('result')
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
    setShowFeedback(false)
  }

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5.5rem)] max-w-lg flex-col px-4 pb-8 pt-20 safe-top sm:px-6">
      {phase === 'welcome' && (
        <motion.div className="flex flex-1 flex-col items-center justify-center text-center" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={transitions.slow}>
          <p className="text-caption mb-3" style={{ color: 'var(--color-accent-soft-blush)' }}>Little game</p>
          <h1 className="text-heading-1 mb-4" style={{ color: 'var(--color-text-primary)' }}>Little Quiz</h1>
          <p className="text-body mb-8 max-w-sm" style={{ color: 'var(--color-text-secondary)' }}>
            A few gentle questions drawn from our story. No pressure — just a smile.
          </p>
          <button type="button" onClick={start} className="rounded-full px-8 py-3.5 text-sm font-medium" style={{ backgroundColor: 'var(--color-accent-dusty-rose)', color: 'var(--color-text-inverse)' }}>
            Start quiz
          </button>
        </motion.div>
      )}

      {phase === 'playing' && current && (
        <div className="flex flex-1 flex-col">
          <div className="mb-6 h-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--color-border-subtle)' }}>
            <motion.div className="h-full rounded-full" style={{ backgroundColor: 'var(--color-accent-dusty-rose)', width: `${progress}%` }} layout transition={transitions.normal} />
          </div>
          <p className="text-caption mb-2" style={{ color: 'var(--color-text-muted)' }}>
            Question {index + 1} of {questions.length}
          </p>
          <h2 className="text-heading-3 mb-8" style={{ color: 'var(--color-text-primary)' }}>{current.question}</h2>
          <div className="space-y-3">
            {(current.options ?? []).map((opt, i) => {
              let bg = 'var(--color-bg-elevated)'
              let border = 'var(--color-border-subtle)'
              if (showFeedback) {
                if (i === current.correctIndex) {
                  bg = 'rgba(124, 184, 154, 0.2)'
                  border = 'var(--color-success)'
                } else if (i === selected) {
                  bg = 'rgba(201, 123, 123, 0.15)'
                  border = 'var(--color-error)'
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => choose(i)}
                  disabled={showFeedback}
                  className="w-full rounded-xl px-4 py-3.5 text-left text-sm transition-colors"
                  style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--color-text-primary)' }}
                >
                  {opt}
                </button>
              )
            })}
          </div>
          <AnimatePresence>
            {showFeedback && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                {current.explanation && (
                  <p className="text-body-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>{current.explanation}</p>
                )}
                <button type="button" onClick={next} className="w-full rounded-full py-3 text-sm font-medium" style={{ backgroundColor: 'var(--color-accent-dusty-rose)', color: 'var(--color-text-inverse)' }}>
                  {index + 1 >= questions.length ? 'See result' : 'Next'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {phase === 'result' && (
        <motion.div className="flex flex-1 flex-col items-center justify-center text-center" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={transitions.slow}>
          <p className="text-caption mb-3" style={{ color: 'var(--color-accent-soft-blush)' }}>You finished</p>
          <h1 className="text-heading-1 mb-2" style={{ color: 'var(--color-text-primary)' }}>
            {score} / {questions.length}
          </h1>
          <p className="text-body mb-8 max-w-sm" style={{ color: 'var(--color-text-secondary)' }}>
            {score >= Math.max(1, questions.length - 1)
              ? `Beautiful, ${personalConfig.nickname}. You know this story well.`
              : 'Every answer is part of our story. Thank you for playing.'}
          </p>
          <button type="button" onClick={start} className="rounded-full px-8 py-3.5 text-sm font-medium" style={{ backgroundColor: 'var(--color-accent-dusty-rose)', color: 'var(--color-text-inverse)' }}>
            Play again
          </button>
        </motion.div>
      )}
    </div>
  )
}

export default Quiz
