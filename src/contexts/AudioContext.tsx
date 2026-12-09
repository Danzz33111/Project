import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { AudioManager } from '@services/audio/AudioManager'
import { playlistData } from '@data/playlist'
import { loadState, saveState } from '@services/storage/localStore'
import type { PlaylistTrack } from '../types'

interface AudioContextValue {
  track: PlaylistTrack | null
  playing: boolean
  volume: number
  muted: boolean
  playlist: PlaylistTrack[]
  play: () => void
  pause: () => void
  toggle: () => void
  next: () => void
  prev: () => void
  playTrack: (index: number) => void
  setVolume: (v: number) => void
  setMuted: (m: boolean) => void
}

const AudioContext = createContext<AudioContextValue | null>(null)

export function AudioProvider({ children }: { children: ReactNode }) {
  const [, setTick] = useState(0)
  const force = useCallback(() => setTick((t) => t + 1), [])

  useEffect(() => {
    AudioManager.setPlaylist(playlistData)
    const saved = loadState()
    AudioManager.setVolume(saved.volume)
    AudioManager.setMuted(saved.muted)
    return AudioManager.subscribe(force)
  }, [force])

  const snap = AudioManager.getSnapshot()

  const setVolume = useCallback((v: number) => {
    AudioManager.setVolume(v)
    saveState({ volume: v })
  }, [])

  const setMuted = useCallback((m: boolean) => {
    AudioManager.setMuted(m)
    saveState({ muted: m })
  }, [])

  const value = useMemo<AudioContextValue>(
    () => ({
      track: snap.track,
      playing: snap.playing,
      volume: snap.volume,
      muted: snap.muted,
      playlist: snap.playlist,
      play: () => AudioManager.play(),
      pause: () => AudioManager.pause(),
      toggle: () => AudioManager.toggle(),
      next: () => AudioManager.next(),
      prev: () => AudioManager.prev(),
      playTrack: (i) => AudioManager.playTrack(i),
      setVolume,
      setMuted,
    }),
    [snap.track, snap.playing, snap.volume, snap.muted, snap.playlist, setVolume, setMuted],
  )

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext)
  if (!ctx) throw new Error('useAudio must be used within AudioProvider')
  return ctx
}
