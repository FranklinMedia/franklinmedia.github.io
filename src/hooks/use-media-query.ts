import { useCallback, useSyncExternalStore } from 'react'

/** Tracks a media query, so the layout can branch on it in React rather than
 *  through a class the script sets on <html>.
 *
 *  The server snapshot is always false, so the prerendered markup and the
 *  first client render agree and the hydration stays clean. The real value
 *  arrives on the first commit after hydration. */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query])

  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
