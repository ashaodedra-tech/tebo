import { Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { QueryClientProvider } from '@tanstack/react-query'

// ** API Imports
import { queryClient } from 'src/api/queryClient'

// ** Context Imports
import { SettingsProvider, SettingsConsumer } from 'src/@core/context/settingsContext'

// ** Component Imports
import UserLayout from 'src/layouts/UserLayout'
import ThemeComponent from 'src/@core/theme/ThemeComponent'

export const Route = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <SettingsProvider>
        <SettingsConsumer>
          {({ settings }) => {
            return (
              <ThemeComponent settings={settings}>
                <UserLayout>
                  <Outlet />
                </UserLayout>
                <TanStackRouterDevtools position="bottom-right" />
              </ThemeComponent>
            )
          }}
        </SettingsConsumer>
      </SettingsProvider>
    </QueryClientProvider>
  ),
})


