import { motion } from 'framer-motion'
import { Play, Pause } from 'lucide-react'
import { useAudio } from '@contexts/AudioContext'
import { fadeUp, staggerContainer, transitions } from '@components/animations/MotionPresets'

export function Soundtrack() {
  const { playlist, track, playing, playTrack, toggle } = useAudio()

  return (
    <div className="mx-auto max-w-lg px-4 pb-8 pt-20 safe-top sm:px-6">
      <motion.header className="mb-10 text-center" variants={staggerContainer} initial="hidden" animate="visible">
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-caption mb-3" style={{ color: 'var(--color-accent-soft-blush)' }}>
          Atmosphere
        </motion.p>
        <motion.h1 variants={fadeUp} transition={transitions.slower} className="text-heading-1 mb-3" style={{ color: 'var(--color-text-primary)' }}>
          Our Soundtrack
        </motion.h1>
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-body" style={{ color: 'var(--color-text-secondary)' }}>
          Music that stays with you while you wander this universe.
        </motion.p>
      </motion.header>

      <div className="space-y-2">
        {playlist.map((t, i) => {
          const active = track?.id === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => (active ? toggle() : playTrack(i))}
              className="glass flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left transition-transform hover:scale-[1.01]"
              style={{
                borderColor: active ? 'var(--color-border-medium)' : undefined,
                boxShadow: active ? 'var(--shadow-glow-soft)' : undefined,
              }}
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: active ? 'var(--color-accent-dusty-rose)' : 'var(--color-bg-charcoal)',
                  color: active ? 'var(--color-text-inverse)' : 'var(--color-text-secondary)',
                }}
              >
                {active && playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium" style={{ color: 'var(--color-text-primary)' }}>
                  {t.title}
                </p>
                <p className="truncate text-body-sm" style={{ color: 'var(--color-text-muted)' }}>
                  {t.artist}
                  {t.description ? ` · ${t.description}` : ''}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {playlist.length === 0 && (
        <p className="py-12 text-center text-body" style={{ color: 'var(--color-text-muted)' }}>
          Add tracks in src/data/playlist.ts and files under public/music/playlist/
        </p>
      )}

      <p className="mt-8 text-center text-caption" style={{ color: 'var(--color-text-muted)' }}>
        Playback continues as you explore other modules. Add real MP3 files to hear audio.
      </p>
    </div>
  )
}

export default Soundtrack
