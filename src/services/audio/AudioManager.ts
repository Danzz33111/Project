import { Howl } from 'howler'
import type { PlaylistTrack } from '../../types'

type Listener = () => void

/**
 * Global singleton audio engine.
 * Survives module changes. Handles missing files gracefully.
 */
class AudioManagerClass {
  private current: Howl | null = null
  private track: PlaylistTrack | null = null
  private index = 0
  private playlist: PlaylistTrack[] = []
  private volume = 0.7
  private muted = false
  private playing = false
  private listeners = new Set<Listener>()

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn)
    return () => this.listeners.delete(fn)
  }

  private emit() {
    this.listeners.forEach((fn) => fn())
  }

  setPlaylist(tracks: PlaylistTrack[]) {
    this.playlist = tracks
  }

  getSnapshot() {
    return {
      track: this.track,
      index: this.index,
      playing: this.playing,
      volume: this.volume,
      muted: this.muted,
      playlist: this.playlist,
      duration: this.current?.duration() ?? this.track?.duration ?? 0,
      seek: this.current?.seek() as number | undefined,
    }
  }

  setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v))
    if (this.current) this.current.volume(this.muted ? 0 : this.volume)
    this.emit()
  }

  setMuted(m: boolean) {
    this.muted = m
    if (this.current) this.current.volume(m ? 0 : this.volume)
    this.emit()
  }

  playTrack(index: number) {
    if (!this.playlist.length) return
    const i = ((index % this.playlist.length) + this.playlist.length) % this.playlist.length
    const next = this.playlist[i]
    if (!next) return

    this.stop()
    this.index = i
    this.track = next

    try {
      this.current = new Howl({
        src: [next.audioSrc],
        html5: true,
        volume: this.muted ? 0 : this.volume,
        onplay: () => {
          this.playing = true
          this.emit()
        },
        onpause: () => {
          this.playing = false
          this.emit()
        },
        onend: () => {
          this.playing = false
          this.emit()
          this.next()
        },
        onloaderror: () => {
          this.playing = false
          this.emit()
        },
        onplayerror: () => {
          this.playing = false
          this.emit()
        },
      })
      this.current.play()
    } catch {
      this.playing = false
      this.emit()
    }
  }

  play() {
    if (this.current) {
      this.current.play()
    } else if (this.playlist.length) {
      this.playTrack(this.index)
    }
  }

  pause() {
    this.current?.pause()
  }

  toggle() {
    if (this.playing) this.pause()
    else this.play()
  }

  next() {
    this.playTrack(this.index + 1)
  }

  prev() {
    this.playTrack(this.index - 1)
  }

  stop() {
    if (this.current) {
      this.current.stop()
      this.current.unload()
      this.current = null
    }
    this.playing = false
  }

  seek(seconds: number) {
    if (this.current) {
      this.current.seek(seconds)
      this.emit()
    }
  }
}

export const AudioManager = new AudioManagerClass()
