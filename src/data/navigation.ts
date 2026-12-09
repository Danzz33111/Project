/**
 * Centralized navigation — enable/disable modules here only.
 */

export type ModuleId =
  | 'home'
  | 'memories'
  | 'letters'
  | 'soundtrack'
  | 'timeline'
  | 'quiz'
  | 'countdown'
  | 'surprise'
  | 'constellation'
  | 'garden'
  | 'photobooth'
  | 'final-message'
  | 'notes'

export interface NavItem {
  id: ModuleId
  label: string
  shortLabel?: string
  icon: string
  enabled: boolean
  order: number
  notification?: boolean
}

export const navigationItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'Home', enabled: true, order: 0 },
  { id: 'memories', label: 'Our Memories', shortLabel: 'Memories', icon: 'Images', enabled: true, order: 1 },
  { id: 'letters', label: 'Open When', shortLabel: 'Letters', icon: 'Mail', enabled: true, order: 2 },
  { id: 'notes', label: 'Love Notes', shortLabel: 'Notes', icon: 'Heart', enabled: true, order: 3 },
  { id: 'soundtrack', label: 'Our Soundtrack', shortLabel: 'Music', icon: 'Music', enabled: true, order: 4 },
  { id: 'timeline', label: 'Our Story', shortLabel: 'Story', icon: 'GitBranch', enabled: true, order: 5 },
  { id: 'quiz', label: 'Little Quiz', shortLabel: 'Quiz', icon: 'Sparkles', enabled: true, order: 6 },
  { id: 'countdown', label: 'Countdown', icon: 'Timer', enabled: true, order: 7 },
  { id: 'surprise', label: 'Secret Surprise', shortLabel: 'Surprise', icon: 'Gift', enabled: true, order: 8 },
  { id: 'constellation', label: 'Constellation', shortLabel: 'Stars', icon: 'Stars', enabled: true, order: 9 },
  { id: 'garden', label: 'Digital Garden', shortLabel: 'Garden', icon: 'Flower2', enabled: true, order: 10 },
  { id: 'photobooth', label: 'Photo Booth', shortLabel: 'Booth', icon: 'Camera', enabled: true, order: 11 },
  { id: 'final-message', label: 'Final Message', shortLabel: 'Finale', icon: 'Heart', enabled: true, order: 12 },
]

export const enabledNavItems = navigationItems
  .filter((item) => item.enabled)
  .sort((a, b) => a.order - b.order)

export default navigationItems
