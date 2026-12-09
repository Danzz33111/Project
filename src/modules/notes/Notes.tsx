import { useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RefreshCw, Copy, Check, Heart } from 'lucide-react'
import { messagesData } from '@data/messages'
import { loadState, saveState } from '@services/storage/localStore'
import { transitions } from '@components/animations/MotionPresets'

function randomNote(excludeId?: string) {
  const pool = messagesData.filter((n) => n.id !== excludeId)
  const list = pool.length ? pool : messagesData
  return list[Math.floor(Math.random() * list.length)]!
}

export function Notes() {
  const [note, setNote] = useState(() => randomNote())
  const [favorites, setFavorites] = useState<string[]>(() => loadState().favorites)
  const [copied, setCopied] = useState(false)

  const shuffle = useCallback(() => {
    setNote((prev) => randomNote(prev.id))
    setCopied(false)
  }, [])

  const toggleFav = () => {
    const next = favorites.includes(note.id)
      ? favorites.filter((id) => id !== note.id)
      : [...favorites, note.id]
    setFavorites(next)
    saveState({ favorites: next })
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(note.message)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore
    }
  }

  const isFav = favorites.includes(note.id)

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5.5rem)] max-w-md flex-col items-center justify-center px-4 py-20 text-center safe-top">
      <p className="text-caption mb-3" style={{ color: 'var(--color-accent-soft-blush)' }}>
        Soft words
      </p>
      <h1 className="text-heading-1 mb-8" style={{ color: 'var(--color-text-primary)' }}>
        Love Notes
      </h1>

      <AnimatePresence mode="wait">
        <motion.div
          key={note.id}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={transitions.normal}
          className="glass mb-8 w-full rounded-3xl px-7 py-10"
          style={{ boxShadow: 'var(--shadow-glow-soft)' }}
        >
          <p className="text-body-lg leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>
            {note.message}
          </p>
          {note.category && (
            <p className="text-caption mt-6" style={{ color: 'var(--color-text-muted)' }}>
              {note.category}
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={shuffle}
          className="flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
          style={{ backgroundColor: 'var(--color-accent-dusty-rose)', color: 'var(--color-text-inverse)' }}
        >
          <RefreshCw size={16} /> Another note
        </button>
        <button
          type="button"
          onClick={toggleFav}
          className="glass flex items-center gap-2 rounded-full px-4 py-3 text-sm"
          style={{ color: isFav ? 'var(--color-accent-dusty-rose)' : 'var(--color-text-secondary)' }}
          aria-label={isFav ? 'Remove favorite' : 'Favorite'}
        >
          <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
        </button>
        <button
          type="button"
          onClick={copy}
          className="glass flex items-center gap-2 rounded-full px-4 py-3 text-sm"
          style={{ color: 'var(--color-text-secondary)' }}
          aria-label="Copy note"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      {favorites.length > 0 && (
        <div className="mt-12 w-full text-left">
          <p className="text-caption mb-3" style={{ color: 'var(--color-text-muted)' }}>
            Favorites ({favorites.length})
          </p>
          <ul className="space-y-2">
            {messagesData
              .filter((n) => favorites.includes(n.id))
              .map((n) => (
                <li key={n.id} className="glass rounded-xl px-4 py-3 text-body-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  {n.message}
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default Notes
