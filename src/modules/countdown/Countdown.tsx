import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { personalConfig } from '@data/config'
import { fadeUp, staggerContainer, transitions } from '@components/animations/MotionPresets'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
  total: number
}

function getTargetDate(): Date {
  // Birthday at start of day in configured timezone approximation
  const [y, m, d] = personalConfig.birthday.split('-').map(Number)
  return new Date(Date.UTC(y!, (m ?? 1) - 1, d ?? 1, 0, 0, 0))
}

function calcTimeLeft(target: Date): TimeLeft {
  const now = Date.now()
  const total = target.getTime() - now
  if (total <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 }
  }
  const days = Math.floor(total / (1000 * 60 * 60 * 24))
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((total / (1000 * 60)) % 60)
  const seconds = Math.floor((total / 1000) % 60)
  return { days, hours, minutes, seconds, total }
}

function Digit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="glass flex h-16 w-16 items-center justify-center rounded-2xl sm:h-20 sm:w-20"
        style={{ boxShadow: 'var(--shadow-glow-soft)' }}
      >
        <span className="font-display text-2xl tabular-nums sm:text-3xl" style={{ color: 'var(--color-text-primary)' }}>
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-caption mt-2" style={{ color: 'var(--color-text-muted)' }}>
        {label}
      </span>
    </div>
  )
}

export function Countdown() {
  const target = useMemo(() => getTargetDate(), [])
  const [time, setTime] = useState(() => calcTimeLeft(target))

  useEffect(() => {
    const id = window.setInterval(() => setTime(calcTimeLeft(target)), 1000)
    return () => window.clearInterval(id)
  }, [target])

  const isBirthday = time.total <= 0

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5.5rem)] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center safe-top">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex w-full flex-col items-center">
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-caption mb-4" style={{ color: 'var(--color-accent-soft-blush)' }}>
          {isBirthday ? 'The day is here' : 'Until your day'}
        </motion.p>
        <motion.h1 variants={fadeUp} transition={transitions.slower} className="text-heading-1 mb-8" style={{ color: 'var(--color-text-primary)' }}>
          {isBirthday ? 'Happy Birthday' : 'Countdown'}
        </motion.h1>

        {!isBirthday ? (
          <motion.div variants={fadeUp} transition={transitions.slow} className="mb-10 flex flex-wrap justify-center gap-3 sm:gap-4">
            <Digit value={time.days} label="Days" />
            <Digit value={time.hours} label="Hours" />
            <Digit value={time.minutes} label="Minutes" />
            <Digit value={time.seconds} label="Seconds" />
          </motion.div>
        ) : (
          <motion.div variants={fadeUp} transition={transitions.slow} className="glass mb-10 max-w-md rounded-3xl px-8 py-8" style={{ boxShadow: 'var(--shadow-glow-rose)' }}>
            <p className="text-body-lg" style={{ color: 'var(--color-text-primary)' }}>
              Today this little universe celebrates you.
            </p>
          </motion.div>
        )}

        <motion.p variants={fadeUp} transition={transitions.slow} className="text-body max-w-sm" style={{ color: 'var(--color-text-secondary)' }}>
          {isBirthday
            ? `Dear ${personalConfig.partnerName}, may this year be soft and full of light.`
            : `Counting down to ${personalConfig.birthday} for ${personalConfig.partnerName}.`}
        </motion.p>
      </motion.div>
    </div>
  )
}

export default Countdown
