import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ModuleId } from '@data/navigation'
import { enabledNavItems } from '@data/navigation'

interface NavigationContextValue {
  activeModule: ModuleId
  setActiveModule: (id: ModuleId) => void
  isActive: (id: ModuleId) => boolean
  enabledItems: typeof enabledNavItems
}

const NavigationContext = createContext<NavigationContextValue | null>(null)

interface NavigationProviderProps {
  children: ReactNode
  initialModule?: ModuleId
}

export function NavigationProvider({
  children,
  initialModule = 'home',
}: NavigationProviderProps) {
  const [activeModule, setActiveModuleState] = useState<ModuleId>(initialModule)

  const setActiveModule = useCallback((id: ModuleId) => {
    setActiveModuleState(id)
    // Soft scroll to top on module change
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const isActive = useCallback(
    (id: ModuleId) => activeModule === id,
    [activeModule],
  )

  const value = useMemo(
    () => ({
      activeModule,
      setActiveModule,
      isActive,
      enabledItems: enabledNavItems,
    }),
    [activeModule, setActiveModule, isActive],
  )

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation(): NavigationContextValue {
  const ctx = useContext(NavigationContext)
  if (!ctx) {
    throw new Error('useNavigation must be used within NavigationProvider')
  }
  return ctx
}

export default NavigationContext
