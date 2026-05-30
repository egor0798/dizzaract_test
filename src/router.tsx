import { createRootRoute, createRoute, createRouter, redirect } from '@tanstack/react-router'
import { RootLayout } from './layout/RootLayout'
import { ApiKeysPage } from './pages/api-keys/ApiKeysPage'
import { ChatPage } from './pages/chat/ChatPage'

const rootRoute = createRootRoute({
  component: RootLayout,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: '/api-keys' })
  },
})

const apiKeysRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/api-keys',
  component: ApiKeysPage,
})

// Placeholder routes so sidebar links don't 404
function Placeholder({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] text-[#A3A3A3] text-sm">
      {name} — coming soon
    </div>
  )
}

const placeholders = ['/models', '/usage', '/billing', '/playground', '/node-rewards', '/settings', '/docs', '/account'].map(
  (path) =>
    createRoute({
      getParentRoute: () => rootRoute,
      path,
      component: () => <Placeholder name={path.slice(1).replace('-', ' ')} />,
    })
)

const chatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/chat',
  component: ChatPage,
})

const routeTree = rootRoute.addChildren([indexRoute, apiKeysRoute, chatRoute, ...placeholders])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
