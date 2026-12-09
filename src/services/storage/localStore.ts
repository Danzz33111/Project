const PREFIX = 'alu:'
const VERSION = 1

export interface PersistedState {
  version: number
  volume: number
  muted: boolean
  lastModule?: string
  favorites: string[]
  readLetters: string[]
  unlockedSurprise: boolean
  quizBestScore?: number
  hasEntered: boolean
}

const defaults: PersistedState = {
  version: VERSION,
  volume: 0.7,
  muted: false,
  favorites: [],
  readLetters: [],
  unlockedSurprise: false,
  hasEntered: false,
}

function safeParse(raw: string | null): PersistedState {
  if (!raw) return { ...defaults }
  try {
    const data = JSON.parse(raw) as Partial<PersistedState>
    if (data.version !== VERSION) return { ...defaults }
    return { ...defaults, ...data, version: VERSION }
  } catch {
    return { ...defaults }
  }
}

export function loadState(): PersistedState {
  try {
    return safeParse(localStorage.getItem(PREFIX + 'state'))
  } catch {
    return { ...defaults }
  }
}

export function saveState(partial: Partial<PersistedState>): PersistedState {
  const current = loadState()
  const next = { ...current, ...partial, version: VERSION }
  try {
    localStorage.setItem(PREFIX + 'state', JSON.stringify(next))
  } catch {
    // ignore quota / private mode
  }
  return next
}

export function resetState(): void {
  try {
    localStorage.removeItem(PREFIX + 'state')
  } catch {
    // ignore
  }
}
