export type { PersonalConfig } from '../data/config'
export type { ModuleId, NavItem } from '../data/navigation'

export interface MemoryItem {
  id: string
  title: string
  description: string
  date: string
  image?: string
  video?: string
  location?: string
  category?: string
  featured?: boolean
  favorite?: boolean
}

export interface LetterItem {
  id: string
  title: string
  category: string
  subtitle?: string
  message: string
  image?: string
  audio?: string
  theme?: string
  unlockCondition?: string
  isDraft?: boolean
}

export interface PlaylistTrack {
  id: string
  title: string
  artist: string
  cover?: string
  audioSrc: string
  duration?: number
  category?: string
  description?: string
}

export interface TimelineEvent {
  id: string
  date: string
  title: string
  description: string
  image?: string
  video?: string
  category?: string
  featured?: boolean
}

export interface QuizQuestion {
  id: string
  type: 'multiple-choice' | 'true-false' | 'image'
  question: string
  options?: string[]
  correctIndex: number
  explanation?: string
  image?: string
}

export interface SurpriseConfig {
  id: string
  title: string
  lockedMessage: string
  unlockType: 'passcode' | 'riddle' | 'birthday' | 'always'
  passcode?: string
  riddle?: string
  riddleAnswer?: string
  message: string
  images?: string[]
}

export interface LoveNote {
  id: string
  message: string
  category?: string
}
