import { useMemo } from 'react'
import { personalConfig } from '@data/config'
import { memoriesData } from '@data/memories'
import { motion } from 'framer-motion'
import { transitions, fadeUp, staggerContainer } from '@components/animations/MotionPresets'
import { useNavigation } from '@contexts/NavigationContext'

function pickDailyMemory() {
  if (!memoriesData.length) return null
  const day = new Date().toISOString().slice(0, 10)
  let hash = 0
  for (let i = 0; i < day.length; i++) hash = (hash * 31 + day.charCodeAt(i)) >>> 0
  return memoriesData[hash % memoriesData.length] ?? memoriesData[0]!
}

export function Home() {
  const { setActiveModule } = useNavigation()
  const daily = useMemo(() => pickDailyMemory(), [])

  return (
    <div className="relative flex min-h-[calc(100dvh-5.5rem)] flex-col items-center justify-center px-6 py-24 safe-top">
      <motion.div
        className="mx-auto flex w-full max-w-2xl flex-col items-center text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-caption mb-6" style={{ color: 'var(--color-accent-soft-blush)' }}>
          A Little Universe For You
        </motion.p>

        <motion.h1 variants={fadeUp} transition={transitions.slower} className="text-hero mb-6 max-w-xl" style={{ color: 'var(--color-text-primary)' }}>
          {personalConfig.mainHeadline}
        </motion.h1>

        <motion.p variants={fadeUp} transition={transitions.slow} className="text-body-lg mb-10 max-w-md" style={{ color: 'var(--color-text-secondary)' }}>
          {personalConfig.openingSentence}
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={transitions.slow}
          className="glass mb-8 w-full max-w-sm rounded-3xl px-8 py-7 text-left"
          style={{ boxShadow: 'var(--shadow-glow-soft)' }}
        >
          <p className="text-caption mb-3" style={{ color: 'var(--color-text-muted)' }}>
            For
          </p>
          <p className="text-heading-3 mb-1" style={{ color: 'var(--color-text-primary)' }}>
            {personalConfig.partnerName}
          </p>
          <p className="text-body-sm" style={{ color: 'var(--color-text-secondary)' }}>
            {personalConfig.welcomeMessage}
          </p>
        </motion.div>

        {daily && (
          <motion.button
            type="button"
            variants={fadeUp}
            transition={transitions.slow}
            onClick={() => setActiveModule('memories')}
            className="glass mb-10 w-full max-w-sm rounded-2xl px-5 py-4 text-left transition-transform hover:scale-[1.01]"
          >
            <p className="text-caption mb-1" style={{ color: 'var(--color-accent-soft-blush)' }}>
              A little memory · {daily.date}
            </p>
            <p className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
              {daily.title}
            </p>
            <p className="text-body-sm line-clamp-2 mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              {daily.description}
            </p>
          </motion.button>
        )}

        <motion.button
          variants={fadeUp}
          transition={transitions.slow}
          type="button"
          onClick={() => setActiveModule('memories')}
          className="rounded-full px-8 py-4 text-sm font-medium transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
          style={{
            backgroundColor: 'var(--color-accent-dusty-rose)',
            color: 'var(--color-text-inverse)',
            boxShadow: 'var(--shadow-glow-rose)',
          }}
        >
          Start Our Little Journey
        </motion.button>

        <motion.p variants={fadeUp} transition={transitions.slow} className="mt-12 max-w-sm text-body-sm italic" style={{ color: 'var(--color-text-muted)' }}>
          “{personalConfig.personalQuote}”
        </motion.p>
      </motion.div>
    </div>
  )
}

export default Home
