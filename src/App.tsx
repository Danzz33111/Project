import { AppProviders } from '@app/providers/AppProviders'
import { MainLayout } from '@app/layouts/MainLayout'
import { ModuleRouter } from '@app/ModuleRouter'

function App() {
  return (
    <AppProviders>
      <MainLayout>
        <ModuleRouter />
      </MainLayout>
    </AppProviders>
  )
}

export default App
