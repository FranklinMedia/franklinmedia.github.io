import { useEffect } from 'react'
import { useRouter } from '@tanstack/react-router'

/**
 * The site root sends the visitor to the language their browser asked for.
 *
 * In production the root holds a static chooser that redirects before the app
 * loads. This route is the fallback for anything that reaches the app at the
 * root, and it is what makes the dev server serve the site at its root
 * instead of a blank page.
 */
export function RootRedirect() {
  const router = useRouter()

  useEffect(() => {
    const requested = navigator.languages?.length
      ? navigator.languages
      : [navigator.language ?? '']
    const wanted = requested.map((entry) => entry.slice(0, 2).toLowerCase())
    void router.navigate({ to: wanted.includes('th') ? '/th/' : '/en/', replace: true })
  }, [router])

  return null
}
