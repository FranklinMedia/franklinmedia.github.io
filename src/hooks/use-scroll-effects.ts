import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import { usePrefersReducedMotion } from '@/hooks/use-media-query'

/**
 * Scroll orchestration for the page: Lenis owns the scroll position,
 * ScrollTrigger reads Lenis rather than the native scroll event, and the
 * reveal, the statement and the counters run off the same timeline.
 *
 * Without motion, every reveal is forced visible and the statement is lit.
 */
export function useScrollEffects() {
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    const revealAll = () => {
      document.querySelectorAll<HTMLElement>('.rv').forEach((element) => {
        element.style.opacity = '1'
        element.style.transform = 'none'
        element.style.visibility = 'visible'
      })
      document.querySelectorAll<HTMLElement>('#say [data-lit]').forEach((word) => {
        word.setAttribute('data-lit', word.dataset.accent ? 'acid' : 'bone')
      })
    }

    if (reduce) {
      revealAll()
      return
    }

    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis({ lerp: 0.09 })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    // The mobile menu stops Lenis, so the page behind the overlay cannot move.
    ;(window as Window & { __lenis?: Lenis }).__lenis = lenis

    const navHeight = () => (document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 66)

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      )
      if (!anchor) return
      if (anchor.classList.contains('skip')) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (anchor.target === '_blank') return
      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#' || hash === '#top') return
      const target = document.querySelector(hash)
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target, { offset: -navHeight() - 14, duration: 1.2 })
      history.replaceState(null, '', hash)
    }

    document.addEventListener('click', onClick)

    gsap.to('.hero .rv', {
      opacity: 1,
      y: 0,
      visibility: 'visible',
      duration: 1.2,
      stagger: 0.08,
      ease: 'expo.out',
      delay: 0.3,
    })

    ScrollTrigger.batch('.rv:not(.hero .rv)', {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          visibility: 'visible',
          duration: 1,
          stagger: 0.08,
          ease: 'expo.out',
        }),
    })

    // Backstop: an element already scrolled past can never re-cross its
    // trigger, so it must never stay invisible. Read phase first, then write.
    let revealQueued = false
    const revealPassed = () => {
      revealQueued = false
      const targets: HTMLElement[] = []
      document.querySelectorAll<HTMLElement>('.rv:not(.hero .rv)').forEach((element) => {
        if (
          getComputedStyle(element).opacity === '0' &&
          element.getBoundingClientRect().bottom < 0
        ) {
          targets.push(element)
        }
      })
      if (targets.length) gsap.set(targets, { opacity: 1, y: 0, visibility: 'visible' })
    }
    const queueReveal = () => {
      if (revealQueued) return
      revealQueued = true
      requestAnimationFrame(revealPassed)
    }
    window.addEventListener('scroll', queueReveal, { passive: true })
    window.addEventListener('load', queueReveal)
    queueReveal()

    const words = gsap.utils.toArray<HTMLElement>('#say [data-lit]')
    ScrollTrigger.create({
      trigger: '#say',
      start: 'top 80%',
      end: 'bottom 40%',
      scrub: true,
      onUpdate: (self) => {
        const lit = Math.round(self.progress * words.length)
        words.forEach((word, index) => {
          const accent = word.dataset.accent ? 'acid' : 'bone'
          word.setAttribute('data-lit', index < lit ? accent : 'off')
        })
      },
    })

    document.querySelectorAll<HTMLElement>('[data-n]').forEach((element) => {
      const target = Number(element.dataset.n)
      const counter = { value: 0 }
      ScrollTrigger.create({
        trigger: element,
        start: 'top 92%',
        once: true,
        onEnter: () =>
          gsap.to(counter, {
            value: target,
            duration: 1.6,
            ease: 'power3.out',
            onUpdate: () => {
              element.textContent = String(Math.round(counter.value))
            },
          }),
      })
    })

    gsap.from('.contact .ln', {
      yPercent: 110,
      opacity: 0,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: '.contact h2', start: 'top 88%' },
    })

    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('scroll', queueReveal)
      window.removeEventListener('load', queueReveal)
      gsap.ticker.remove(raf)
      lenis.destroy()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [reduce])
}
