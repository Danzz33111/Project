import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, transitions } from '@components/animations/MotionPresets'

interface ModuleShellProps {
  title: string
  eyebrow?: string
  description?: string
  children?: ReactNode
}

/**
 * Elegant placeholder / foundation shell for modules under construction.
 * Keeps visual consistency while features are built in later sprints.
 */
export function ModuleShell({
  title,
  eyebrow = 'Coming into focus',
  description = 'This part of the universe is still being carefully prepared.',
  children,
}: ModuleShellProps) {
  return (
    <div className="relative flex min-h-[calc(100dvh-5.5rem)] flex-col items-center justify-center px-6 py-20 safe-top">
      <motion.div
        className="mx-auto flex w-full max-w-lg flex-col items-center text-center"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.05 },
          },
        }}
      >
        <motion.p
          variants={fadeUp}
          transition={transitions.slow}
          className="text-caption mb-5"
          style={{ color: 'var(--color-accent-soft-blush)' }}
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          transition={transitions.slower}
          className="text-heading-1 mb-5"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {title}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={transitions.slow}
          className="text-body mb-10 max-w-sm"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {description}
        </motion.p>

        {children && (
          <motion.div variants={fadeUp} transition={transitions.slow} className="w-full">
            {children}
          </motion.div>
        )}

        <motion.div
          variants={fadeUp}
          transition={transitions.slow}
          className="glass mt-4 rounded-2xl px-6 py-4"
          style={{ boxShadow: 'var(--shadow-glow-soft)' }}
        >
          <p className="text-body-sm" style={{ color: 'var(--color-text-muted)' }}>
            Content will appear here in the next sprints.
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default ModuleShell
