import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

/**
 * The custom cursor: an acid dot that follows the pointer, and expands over
 * the elements that carry `data-cursor-label`. It only runs on a device with a
 * hover-capable pointer, and never when reduced motion is requested.
 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState('')

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const hover = matchMedia('(hover: hover)').matches
    if (reduce || !hover) return

    const element = ref.current
    if (!element) return

    let cx = 0
    let cy = 0
    let tx = 0
    let ty = 0
    let raf = 0

    const onMove = (event: PointerEvent) => {
      tx = event.clientX
      ty = event.clientY
      setVisible(true)
    }

    const onOver = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor-label]')
      if (!target) return
      setLabel(target.dataset.cursorLabel ?? '')
    }

    const onOut = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor-label]')
      if (!target) return
      // Moving between the children of the card also fires an out event, so
      // the label only goes when the pointer leaves the card itself.
      const related = (event.relatedTarget as HTMLElement | null)?.closest?.<HTMLElement>(
        '[data-cursor-label]',
      )
      if (related === target) return
      setLabel('')
    }

    const loop = () => {
      cx += (tx - cx) * 0.18
      cy += (ty - cy) * 0.18
      element.style.transform = `translate(${cx - 6}px, ${cy - 6}px)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('pointerout', onOut, { passive: true })
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed left-0 top-0 z-[60] grid h-3 w-3 place-items-center rounded-full bg-acid text-[13px] font-medium text-bg transition-[width,height,background-color,color,opacity] duration-300 ease-[var(--ease-site)] [@media(hover:none)]:hidden',
        visible && 'opacity-100',
        label && 'h-[88px] w-[88px] bg-bg text-acid',
      )}
    >
      {label}
    </div>
  )
}
