import { motion } from 'framer-motion'
import type { NavItem } from '@data/navigation'
import { getNavIcon } from '@utils/icons'
import { useNavigation } from '@contexts/NavigationContext'
import { transitions } from '@components/animations/MotionPresets'

interface CapsuleItemProps {
  item: NavItem
  compact?: boolean
}

export function CapsuleItem({ item, compact = false }: CapsuleItemProps) {
  const { isActive, setActiveModule } = useNavigation()
  const active = isActive(item.id)
  const Icon = getNavIcon(item.icon)
  const label = compact ? (item.shortLabel ?? item.label) : item.label

  return (
    <button
      type="button"
      onClick={() => setActiveModule(item.id)}
      className="relative z-10 flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2.5 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-dusty-rose)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-midnight)]"
      style={{
        color: active ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
        minHeight: 44,
        minWidth: compact ? 44 : undefined,
      }}
      aria-label={item.label}
      aria-current={active ? 'page' : undefined}
    >
      {active && (
        <motion.span
          layoutId="capsule-active-indicator"
          className="absolute inset-0 rounded-full"
          style={{
            backgroundColor: 'rgba(201, 135, 152, 0.18)',
            boxShadow: '0 0 20px rgba(201, 135, 152, 0.12)',
          }}
          transition={transitions.spring}
        />
      )}

      <motion.span
        className="relative z-10 flex items-center gap-2"
        animate={{ scale: active ? 1 : 0.96 }}
        transition={transitions.fast}
      >
        <Icon
          size={compact ? 18 : 17}
          strokeWidth={active ? 2.1 : 1.7}
          className="shrink-0"
          aria-hidden
        />
        {!compact && (
          <span
            className="whitespace-nowrap text-[13px] font-medium tracking-wide"
            style={{
              opacity: active ? 1 : 0.85,
            }}
          >
            {label}
          </span>
        )}
      </motion.span>

      {item.notification && (
        <span
          className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: 'var(--color-accent-dusty-rose)' }}
          aria-hidden
        />
      )}
    </button>
  )
}

export default CapsuleItem
