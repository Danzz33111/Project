import type { ReactNode } from 'react'
import { AmbientBackground } from '@components/global/AmbientBackground'
import { DynamicCapsule } from '@components/navigation/DynamicCapsule'
import { MusicController } from '@components/global/MusicController'

interface MainLayoutProps {
  children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative min-h-screen min-h-dvh">
      <AmbientBackground />
      <MusicController />
      <main className="relative z-10 pb-28 pt-14">{children}</main>
      <DynamicCapsule />
    </div>
  )
}

export default MainLayout
