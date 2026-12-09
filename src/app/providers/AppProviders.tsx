import type { ReactNode } from 'react'
import { ErrorBoundary } from '@components/global/ErrorBoundary'
import { NavigationProvider } from '@contexts/NavigationContext'
import { AudioProvider } from '@contexts/AudioContext'

interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ErrorBoundary>
      <NavigationProvider>
        <AudioProvider>{children}</AudioProvider>
      </NavigationProvider>
    </ErrorBoundary>
  )
}

export default AppProviders
