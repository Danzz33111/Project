import type { ComponentType } from 'react'
import { useNavigation } from '@contexts/NavigationContext'
import { PageTransition } from '@components/animations/PageTransition'
import { Home } from '@modules/home/Home'
import { Memories } from '@modules/memories/Memories'
import { Letters } from '@modules/letters/Letters'
import { Notes } from '@modules/notes/Notes'
import { Soundtrack } from '@modules/soundtrack/Soundtrack'
import { Timeline } from '@modules/timeline/Timeline'
import { Quiz } from '@modules/quiz/Quiz'
import { Countdown } from '@modules/countdown/Countdown'
import { Surprise } from '@modules/surprise/Surprise'
import { Constellation } from '@modules/constellation/Constellation'
import { Garden } from '@modules/garden/Garden'
import { PhotoBooth } from '@modules/photobooth/PhotoBooth'
import { FinalMessage } from '@modules/final-message/FinalMessage'
import type { ModuleId } from '@data/navigation'

const moduleMap: Partial<Record<ModuleId, ComponentType>> = {
  home: Home,
  memories: Memories,
  letters: Letters,
  notes: Notes,
  soundtrack: Soundtrack,
  timeline: Timeline,
  quiz: Quiz,
  countdown: Countdown,
  surprise: Surprise,
  constellation: Constellation,
  garden: Garden,
  photobooth: PhotoBooth,
  'final-message': FinalMessage,
}

export function ModuleRouter() {
  const { activeModule } = useNavigation()
  const ActiveModule = moduleMap[activeModule] ?? Home

  return (
    <PageTransition moduleKey={activeModule}>
      <ActiveModule />
    </PageTransition>
  )
}

export default ModuleRouter
