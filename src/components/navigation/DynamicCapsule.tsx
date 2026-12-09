import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CapsuleItem } from './CapsuleItem'
import { useNavigation } from '@contexts/NavigationContext'
import { transitions } from '@components/animations/MotionPresets'

/**
 * Floating Dynamic Capsule — primary navigation.
 * Desktop: labels + icons. Mobile: icon-forward compact mode with horizontal scroll.
 */
export function DynamicCapsule() {
  const { enabledItems } = useNavigation()
  const [isCompact, setIsCompact] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const update = () => setIsCompact(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={transitions.slower}
      className="pointer-events-none fixed bottom-0 left-0 right-0 z-[var(--z-sticky)] flex justify-center px-3 pb-[max(0.75rem,var(--safe-bottom))] pt-2"
      aria-label="Main navigation"
    >
      <div
        className="hide-scrollbar pointer-events-auto glass-strong flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full px-1.5 py-1"
        style={{
          boxShadow: 'var(--shadow-lg), var(--shadow-glow-soft)',
          borderColor: 'var(--color-border-soft)',
        }}
        role="list"
      >
        {enabledItems.map((item) => (
          <div key={item.id} role="listitem">
            <CapsuleItem item={item} compact={isCompact} />
          </div>
        ))}
      </div>
    </motion.nav>
  )
}

export default DynamicCapsule
