import { personalConfig } from '@data/config'
import { motion } from 'framer-motion'
import { transitions, fadeUp, staggerContainer } from '@components/animations/MotionPresets'

/**
 * Sprint 01 cinematic preview of the Home experience.
 * Full Home + Dynamic Capsule will arrive in Sprint 02.
 */
export function HomePreview() {
  return (
    <div className="relative flex min-h-screen min-h-dvh flex-col items-center justify-center px-6 py-16 safe-top safe-bottom">
      <motion.div
        className="mx-auto flex w-full max-w-2xl flex-col items-center text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp}
          transition={transitions.slow}
          className="text-caption mb-6"
          style={{ color: 'var(--color-accent-soft-blush)' }}
        >
          A Little Universe For You
        </motion.p>

        {/* Main headline */}
        <motion.h1
          variants={fadeUp}
          transition={transitions.slower}
          className="text-hero mb-6 max-w-xl"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {personalConfig.mainHeadline}
        </motion.h1>

        {/* Supporting text */}
        <motion.p
          variants={fadeUp}
          transition={transitions.slow}
          className="text-body-lg mb-10 max-w-md"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {personalConfig.openingSentence}
        </motion.p>

        {/* Glass card — identity preview */}
        <motion.div
          variants={fadeUp}
          transition={transitions.slow}
          className="glass mb-12 w-full max-w-sm rounded-3xl px-8 py-7 text-left"
          style={{ boxShadow: 'var(--shadow-glow-soft)' }}
        >
          <p
            className="text-caption mb-3"
            style={{ color: 'var(--color-text-muted)' }}
          >
            For
          </p>
          <p
            className="text-heading-3 mb-1"
            style={{ color: 'var(--color-text-primary)' }}
          >
            {personalConfig.partnerName}
          </p>
          <p
            className="text-body-sm"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {personalConfig.welcomeMessage}
          </p>
        </motion.div>

        {/* Primary CTA (non-functional placeholder for now) */}
        <motion.button
          variants={fadeUp}
          transition={transitions.slow}
          type="button"
          className="group relative overflow-hidden rounded-full px-8 py-4 text-sm font-medium transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
          style={{
            backgroundColor: 'var(--color-accent-dusty-rose)',
            color: 'var(--color-text-inverse)',
            boxShadow: 'var(--shadow-glow-rose)',
          }}
          aria-label="Enter the little universe (available in Sprint 02)"
        >
          <span className="relative z-10">Enter My Little Universe</span>
        </motion.button>

        {/* Quiet footer note */}
        <motion.p
          variants={fadeUp}
          transition={transitions.slow}
          className="mt-16 text-caption"
          style={{ color: 'var(--color-text-muted)' }}
        >
          Sprint 01 · Foundation Ready
        </motion.p>
      </motion.div>
    </div>
  )
}

export default HomePreview
