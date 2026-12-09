import { motion } from 'framer-motion'
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'
import { useAudio } from '@contexts/AudioContext'
import { transitions } from '@components/animations/MotionPresets'

export function MusicController() {
  const { track, playing, muted, volume, toggle, next, prev, setMuted, setVolume } = useAudio()

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={transitions.slow}
      className="glass fixed left-1/2 top-3 z-[var(--z-sticky)] flex -translate-x-1/2 items-center gap-2 rounded-full px-3 py-2 safe-top"
      style={{ boxShadow: 'var(--shadow-md)' }}
      role="region"
      aria-label="Music controls"
    >
      <button
        type="button"
        onClick={prev}
        className="rounded-full p-1.5 transition-opacity hover:opacity-80"
        style={{ color: 'var(--color-text-secondary)' }}
        aria-label="Previous track"
      >
        <SkipBack size={16} />
      </button>

      <button
        type="button"
        onClick={toggle}
        className="flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95"
        style={{
          backgroundColor: 'var(--color-accent-dusty-rose)',
          color: 'var(--color-text-inverse)',
        }}
        aria-label={playing ? 'Pause' : 'Play'}
      >
        {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
      </button>

      <button
        type="button"
        onClick={next}
        className="rounded-full p-1.5 transition-opacity hover:opacity-80"
        style={{ color: 'var(--color-text-secondary)' }}
        aria-label="Next track"
      >
        <SkipForward size={16} />
      </button>

      <div className="mx-1 hidden h-4 w-px sm:block" style={{ backgroundColor: 'var(--color-border-soft)' }} />

      <div className="hidden max-w-[140px] flex-col sm:flex">
        <span className="truncate text-[11px] font-medium" style={{ color: 'var(--color-text-primary)' }}>
          {track?.title ?? 'No track'}
        </span>
        <span className="truncate text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
          {track?.artist ?? 'Add music files'}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setMuted(!muted)}
        className="rounded-full p-1.5 transition-opacity hover:opacity-80"
        style={{ color: 'var(--color-text-secondary)' }}
        aria-label={muted ? 'Unmute' : 'Mute'}
      >
        {muted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>

      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={muted ? 0 : volume}
        onChange={(e) => {
          const v = Number(e.target.value)
          setMuted(false)
          setVolume(v)
        }}
        className="hidden w-16 accent-[var(--color-accent-dusty-rose)] sm:block"
        aria-label="Volume"
      />
    </motion.div>
  )
}

export default MusicController
