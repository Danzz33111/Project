import { motion } from 'framer-motion'
import { personalConfig } from '@data/config'
import { fadeUp, staggerContainer, transitions } from '@components/animations/MotionPresets'

export function FinalMessage() {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5.5rem)] max-w-xl flex-col items-center justify-center px-6 py-20 text-center safe-top">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col items-center">
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-caption mb-6" style={{ color: 'var(--color-accent-soft-blush)' }}>
          Until next time
        </motion.p>
        <motion.h1 variants={fadeUp} transition={transitions.slower} className="text-heading-1 mb-6" style={{ color: 'var(--color-text-primary)' }}>
          This little universe stays open for you
        </motion.h1>
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-body-lg mb-10 max-w-md" style={{ color: 'var(--color-text-secondary)' }}>
          Whenever you need a soft place to land — a memory, a letter, a quiet song — it will be here.
        </motion.p>
        <motion.div variants={fadeUp} transition={transitions.slow} className="glass rounded-3xl px-8 py-6">
          <p className="text-body italic" style={{ color: 'var(--color-text-primary)' }}>
            “{personalConfig.personalQuote}”
          </p>
          <p className="text-caption mt-4" style={{ color: 'var(--color-text-muted)' }}>
            {personalConfig.signature}
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default FinalMessage
