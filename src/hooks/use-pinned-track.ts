import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface PinnedTrackOptions {
  trackRef: RefObject<HTMLElement | null>
  pinRef: RefObject<HTMLElement | null>
  counterRef: RefObject<HTMLElement | null>
  enabled: boolean
}

/**
 * The engagement track: a horizontal run of cards that is pinned for the
 * length of its scroll distance and translated sideways. The counter tracks
 * the visible position.
 *
 * The pinned scrub is the one piece of the page that depends on GSAP, so the
 * track has to stack instead when motion is off: a horizontal track inside an
 * `overflow: hidden` pin leaves the cards past the first three stranded.
 */
export function usePinnedTrack({
  trackRef,
  pinRef,
  counterRef,
  enabled,
}: PinnedTrackOptions) {
  useEffect(() => {
    if (!enabled) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()

    media.add('(min-width:761px)', () => {
      const track = trackRef.current
      const pin = pinRef.current
      if (!track || !pin) return

      const cards = track.querySelectorAll('.card').length
      const distance = () => track.scrollWidth - window.innerWidth

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const counter = counterRef.current
            if (!counter) return
            counter.textContent = String(
              Math.min(cards, 1 + Math.floor(self.progress * cards)),
            ).padStart(2, '0')
          },
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })

    return () => media.revert()
  }, [trackRef, pinRef, counterRef, enabled])
}
