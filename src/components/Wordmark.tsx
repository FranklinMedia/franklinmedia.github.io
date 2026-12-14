import { useRef } from 'react'

import { useDotMatrix } from '@/hooks/use-dot-matrix'
import { cn } from '@/lib/utils'

/**
 * The dot-matrix rendering of the FRANKLIN MEDIA wordmark. It is the brand
 * statement on both pages, so it is one component: the canvas, the sampling
 * of the logo and the pointer push all live in the hook.
 */
export function Wordmark({
  src = '/logo.svg',
  className,
}: {
  src?: string
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useDotMatrix(canvasRef, src)

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn('absolute inset-0 z-[1] block h-full w-full', className)}
    />
  )
}
