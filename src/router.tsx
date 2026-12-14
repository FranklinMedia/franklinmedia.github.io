import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  notFound,
} from '@tanstack/react-router'

import { isLocale } from '@/i18n/config'
import { LocaleLayout } from '@/components/layout/LocaleLayout'
import { DanielFranklinPage } from '@/pages/daniel-franklin'
import { FranklinMediaPage } from '@/pages/franklin-media'

const rootRoute = createRootRoute({
  component: () => <Outlet />,
})

const localeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/$locale',
  beforeLoad: ({ params }) => {
    if (!isLocale(params.locale)) throw notFound()
  },
  component: LocaleLayout,
})

const franklinMediaRoute = createRoute({
  getParentRoute: () => localeRoute,
  path: '/',
  component: FranklinMediaPage,
})

const danielFranklinRoute = createRoute({
  getParentRoute: () => localeRoute,
  path: '/daniel-franklin',
  component: DanielFranklinPage,
})

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/$',
  component: () => null,
})

export const routeTree = rootRoute.addChildren([
  localeRoute.addChildren([franklinMediaRoute, danielFranklinRoute]),
  notFoundRoute,
])

export function createAppRouter(options?: { url?: string }) {
  const router = createRouter({
    routeTree,
    trailingSlash: 'always',
    defaultPreload: false,
    defaultPreloadDelay: 0,
    scrollRestoration: false,
    ...(options?.url ? { history: createMemoryHistory({ initialEntries: [options.url] }) } : {}),
  })

  // The router wraps its matches in a Suspense boundary in the browser but
  // not on the server, so the browser would hydrate a different tree than the
  // one the prerender wrote. Marking the router as hydrated makes the client
  // render the same structure the server did.
  if (!options?.url) router.ssr = { manifest: undefined }

  return router
}
