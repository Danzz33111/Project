import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { memoriesData } from '@data/memories'
import { Lightbox } from './Lightbox'
import { StoryMode } from './StoryMode'
import { fadeUp, staggerContainer, transitions } from '@components/animations/MotionPresets'

export function Memories() {
  const [filter, setFilter] = useState<string>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [storyOpen, setStoryOpen] = useState(false)

  const categories = useMemo(() => {
    const set = new Set(memoriesData.map((m) => m.category).filter(Boolean) as string[])
    return ['all', ...Array.from(set)]
  }, [])

  const filtered = useMemo(() => {
    if (filter === 'all') return memoriesData
    return memoriesData.filter((m) => m.category === filter)
  }, [filter])

  return (
    <div className="mx-auto max-w-5xl px-4 pb-8 pt-20 safe-top sm:px-6">
      <motion.header className="mb-8 text-center" variants={staggerContainer} initial="hidden" animate="visible">
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-caption mb-3" style={{ color: 'var(--color-accent-soft-blush)' }}>
          Digital scrapbook
        </motion.p>
        <motion.h1 variants={fadeUp} transition={transitions.slower} className="text-heading-1 mb-3" style={{ color: 'var(--color-text-primary)' }}>
          Our Memories
        </motion.h1>
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-body mx-auto mb-6 max-w-md" style={{ color: 'var(--color-text-secondary)' }}>
          A curated collection of moments, held gently in this little universe.
        </motion.p>
        <motion.button
          variants={fadeUp}
          transition={transitions.slow}
          type="button"
          onClick={() => setStoryOpen(true)}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
          style={{ backgroundColor: 'var(--color-accent-dusty-rose)', color: 'var(--color-text-inverse)' }}
        >
          <Play size={16} fill="currentColor" /> Story mode
        </motion.button>
      </motion.header>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className="rounded-full px-4 py-1.5 text-sm capitalize transition-colors"
            style={{
              backgroundColor: filter === cat ? 'rgba(201,135,152,0.22)' : 'transparent',
              color: filter === cat ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
              border: `1px solid ${filter === cat ? 'var(--color-border-medium)' : 'var(--color-border-subtle)'}`,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div className="columns-1 gap-4 sm:columns-2 lg:columns-3" variants={staggerContainer} initial="hidden" animate="visible">
        {filtered.map((mem, i) => (
          <motion.button
            key={mem.id}
            type="button"
            variants={fadeUp}
            transition={transitions.normal}
            onClick={() => setLightboxIndex(i)}
            className="mb-4 w-full break-inside-avoid overflow-hidden rounded-2xl text-left transition-transform hover:scale-[1.01] active:scale-[0.99]"
            style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-subtle)' }}
          >
            <div className="flex aspect-[4/3] items-center justify-center" style={{ backgroundColor: 'var(--color-bg-charcoal)' }}>
              {mem.image ? (
                <img src={mem.image} alt={mem.title} className="h-full w-full object-cover" loading="lazy" />
              ) : (
                <span className="text-2xl opacity-30">✧</span>
              )}
            </div>
            <div className="space-y-1 p-4">
              <p className="text-caption" style={{ color: 'var(--color-text-muted)' }}>{mem.date}</p>
              <h3 className="text-heading-4" style={{ color: 'var(--color-text-primary)' }}>{mem.title}</h3>
              <p className="text-body-sm line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>{mem.description}</p>
            </div>
          </motion.button>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-body" style={{ color: 'var(--color-text-muted)' }}>
          No memories in this category yet.
        </p>
      )}

      {lightboxIndex !== null && (
        <Lightbox items={filtered} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNavigate={setLightboxIndex} />
      )}

      {storyOpen && <StoryMode items={filtered.length ? filtered : memoriesData} onClose={() => setStoryOpen(false)} />}
    </div>
  )
}

export default Memories
