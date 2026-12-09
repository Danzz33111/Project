import type { Transition, Variants } from 'framer-motion'

export const transitions = {
  instant: { duration: 0.08, ease: [0.16, 1, 0.3, 1] } as Transition,
  fast: { duration: 0.15, ease: [0.16, 1, 0.3, 1] } as Transition,
  normal: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } as Transition,
  slow: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } as Transition,
  slower: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } as Transition,
  cinematic: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } as Transition,
  spring: { type: 'spring', stiffness: 380, damping: 28 } as Transition,
  softSpring: { type: 'spring', stiffness: 220, damping: 24 } as Transition,
} as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
}

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}
