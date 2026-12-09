import { motion, AnimatePresence } from 'framer-motion'
import type { ReactNode } from 'react'
import { pageTransition, transitions } from './MotionPresets'

interface PageTransitionProps {
  children: ReactNode
  moduleKey: string
}

export function PageTransition({ children, moduleKey }: PageTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={moduleKey}
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={transitions.normal}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

export default PageTransition
