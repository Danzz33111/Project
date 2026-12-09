import {
  Home,
  Images,
  Mail,
  Music,
  GitBranch,
  Sparkles,
  Timer,
  Gift,
  Stars,
  Flower2,
  Camera,
  Heart,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Home,
  Images,
  Mail,
  Music,
  GitBranch,
  Sparkles,
  Timer,
  Gift,
  Stars,
  Flower2,
  Camera,
  Heart,
}

export function getNavIcon(name: string): LucideIcon {
  return iconMap[name] ?? Home
}
