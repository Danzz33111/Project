import { useState } from 'react'
import { motion } from 'framer-motion'
import { memoriesData } from '@data/memories'
import { fadeUp, staggerContainer, transitions } from '@components/animations/MotionPresets'

type Layout = 'polaroid' | 'strip' | 'stack'

export function PhotoBooth() {
  const [layout, setLayout] = useState<Layout>('polaroid')
  const photos = memoriesData.slice(0, 6)

  return (
    <div className="mx-auto max-w-4xl px-4 pb-8 pt-20 safe-top sm:px-6">
      <motion.header className="mb-8 text-center" variants={staggerContainer} initial="hidden" animate="visible">
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-caption mb-2" style={{ color: 'var(--color-accent-soft-blush)' }}>
          Frames
        </motion.p>
        <motion.h1 variants={fadeUp} transition={transitions.slower} className="text-heading-1 mb-3" style={{ color: 'var(--color-text-primary)' }}>
          Photo Booth
        </motion.h1>
        <motion.p variants={fadeUp} transition={transitions.slow} className="text-body-sm mb-6" style={{ color: 'var(--color-text-secondary)' }}>
          The same memories, dressed in different frames.
        </motion.p>
        <div className="flex flex-wrap justify-center gap-2">
          {([
            ['polaroid', 'Polaroid'],
            ['strip', 'Film strip'],
            ['stack', 'Stack'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setLayout(id)}
              className="rounded-full px-4 py-1.5 text-sm"
              style={{
                backgroundColor: layout === id ? 'rgba(201,135,152,0.22)' : 'transparent',
                color: layout === id ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                border: `1px solid ${layout === id ? 'var(--color-border-medium)' : 'var(--color-border-subtle)'}`,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </motion.header>

      {layout === 'polaroid' && (
        <div className="flex flex-wrap justify-center gap-6">
          {photos.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 16, rotate: i % 2 === 0 ? -3 : 3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transitions.slow, delay: i * 0.05 }}
              className="w-40 bg-[#F5F0EE] p-2 pb-8 shadow-lg sm:w-48"
              style={{ transform: `rotate(${i % 2 === 0 ? -2 : 2.5}deg)` }}
            >
              <div className="flex aspect-square items-center justify-center" style={{ backgroundColor: '#1a1a22' }}>
                {p.image ? (
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                ) : (
                  <span className="text-xl opacity-40">✧</span>
                )}
              </div>
              <p className="mt-2 text-center text-xs font-medium text-[#333]">{p.title}</p>
            </motion.div>
          ))}
        </div>
      )}

      {layout === 'strip' && (
        <div className="mx-auto flex max-w-xs flex-col gap-1 rounded-sm bg-[#111] p-3 shadow-xl">
          {photos.slice(0, 4).map((p) => (
            <div key={p.id} className="relative aspect-[4/3] overflow-hidden bg-[#1a1a22]">
              {p.image ? (
                <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  {p.title}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {layout === 'stack' && (
        <div className="relative mx-auto h-72 w-56 sm:h-80 sm:w-64">
          {photos.slice(0, 4).map((p, i) => (
            <motion.div
              key={p.id}
              className="absolute inset-0 overflow-hidden rounded-xl border"
              style={{
                backgroundColor: 'var(--color-bg-elevated)',
                borderColor: 'var(--color-border-soft)',
                zIndex: photos.length - i,
                transform: `rotate(${(i - 1.5) * 4}deg) translateY(${i * 6}px)`,
              }}
              whileHover={{ y: -8, rotate: 0 }}
            >
              <div className="flex h-full flex-col">
                <div className="flex flex-1 items-center justify-center" style={{ backgroundColor: 'var(--color-bg-charcoal)' }}>
                  {p.image ? <img src={p.image} alt="" className="h-full w-full object-cover" /> : <span className="opacity-30">✧</span>}
                </div>
                <p className="p-3 text-center text-sm" style={{ color: 'var(--color-text-primary)' }}>
                  {p.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <p className="mt-10 text-center text-caption" style={{ color: 'var(--color-text-muted)' }}>
        Add images to memories data to fill these frames.
      </p>
    </div>
  )
}

export default PhotoBooth
