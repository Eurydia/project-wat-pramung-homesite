import { createRootRoute, Navigate } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { AppThemeProvider } from '#/theme/provider'
import { TempleHeader } from '#/components/home/TempleHeader'
import Box from '@mui/material/Box'
import { Auth$getUser } from '#/api/auth'

export const Route = createRootRoute({
  shellComponent: RootDocument,
  notFoundComponent: () => <Navigate to="/" replace />,
  loader: async () => {
    const profile = await Auth$getUser().catch(() => null)
    return { canManageEvents: profile !== null }
  },
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const { canManageEvents } = Route.useLoaderData()
  return (
    <>
      <AppThemeProvider>
        <Box
          sx={(theme) => ({
            bgcolor: theme.palette.background.default,
            color: theme.palette.text.primary,
            fontSynthesis: 'none',
            overflowX: 'clip',
          })}
        >
          <TempleHeader canManageEvents={canManageEvents} />
          {children}
        </Box>
      </AppThemeProvider>
      {import.meta.env.DEV && (
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
      )}
    </>
  )
}
