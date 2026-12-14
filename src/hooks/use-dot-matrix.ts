import { useEffect, type RefObject } from 'react'

import { setNavSolidAt } from '@/lib/nav-state'

const FONT = '"Big Shoulders Display", Impact, sans-serif'

/**
 * The dot-matrix hero. The wordmark is the brand logo, not type: the SVG is
 * fetched, its ™ path is dropped (an 8px dot grid cannot resolve a mark that
 * small, it samples as scattered specks) and the rest is rasterised and
 * sampled on a grid to produce the dot positions.
 *
 * The topmost ink row is published so the nav can release its difference
 * blend before those dots scroll up behind the logo.
 */
export function useDotMatrix(canvasRef: RefObject<HTMLCanvasElement | null>, logoSrc: string) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let dots: { hx: number; hy: number; x: number; y: number; vx: number; vy: number; delay: number; r: number }[] = []
    let pointerX = -9999
    let pointerY = -9999
    let start = performance.now()
    let lastWidth = 0
    let raf = 0
    let visible = true
    let logoImage: HTMLImageElement | null = null

    const logoReady = logoSrc
      ? fetch(logoSrc)
          .then((response) => response.text())
          .then((text) => {
            const doc = new DOMParser().parseFromString(text, 'image/svg+xml')
            const trademark = doc.querySelector('path[aria-label="TM"]')
            if (trademark) trademark.remove()
            return new Promise<HTMLImageElement>((resolve, reject) => {
              const url = URL.createObjectURL(
                new Blob([doc.documentElement.outerHTML], { type: 'image/svg+xml' }),
              )
              const image = new Image()
              image.onload = () => {
                URL.revokeObjectURL(url)
                logoImage = image
                resolve(image)
              }
              image.onerror = () => {
                URL.revokeObjectURL(url)
                reject(new Error('logo decode failed'))
              }
              image.src = url
            })
          })
          .catch(() => undefined)
      : Promise.resolve()

    function paintWordmark(target: CanvasRenderingContext2D, w: number, h: number, mobile: boolean) {
      if (logoImage && logoImage.complete && logoImage.naturalWidth) {
        const ratio = logoImage.naturalWidth / logoImage.naturalHeight
        const logoWidth = mobile ? w - 40 : w - 96
        const logoX = mobile ? 20 : 48
        const logoY = mobile ? h * 0.3 : h * 0.1
        const logoHeight = logoWidth / ratio

        const sample = document.createElement('canvas')
        sample.width = logoWidth
        sample.height = logoHeight
        const sampleCtx = sample.getContext('2d')
        if (!sampleCtx) return false
        sampleCtx.drawImage(logoImage, 0, 0, logoWidth, logoHeight)
        const pixels = sampleCtx.getImageData(0, 0, logoWidth, logoHeight).data
        const rowHasInk = (y: number) => {
          for (let x = 0; x < logoWidth; x++) {
            if (pixels[(y * logoWidth + x) * 4 + 3] > 128) return true
          }
          return false
        }

        // The artwork's own lockup leaves a wide band between the two rows. The
        // band is measured on the raster, and the lower word is blitted up over
        // half of it.
        let gapStart = -1
        let gapEnd = -1
        let widest = 0
        let runStart = -1
        for (let y = 0; y < logoHeight; y++) {
          if (!rowHasInk(y)) {
            if (runStart < 0) runStart = y
          } else if (runStart >= 0) {
            if (runStart > 0 && y - runStart > widest) {
              widest = y - runStart
              gapStart = runStart
              gapEnd = y - 1
            }
            runStart = -1
          }
        }

        if (widest > 0) {
          const shift = Math.floor(widest / 2)
          target.drawImage(sample, 0, 0, logoWidth, gapStart, logoX, logoY, logoWidth, gapStart)
          target.drawImage(
            sample,
            0,
            gapEnd + 1,
            logoWidth,
            logoHeight - gapEnd - 1,
            logoX,
            logoY + gapEnd + 1 - shift,
            logoWidth,
            logoHeight - gapEnd - 1,
          )
        } else {
          target.drawImage(sample, logoX, logoY)
        }
        return true
      }

      // Fallback: the name set as type, for when the logo cannot be fetched.
      target.fillStyle = '#fff'
      target.textBaseline = 'alphabetic'
      const lines = ['DANIEL', 'FRANKLIN']
      let fontSize = mobile ? w * 0.4 : h * 0.44
      target.font = `900 ${fontSize}px ${FONT}`
      const widest = Math.max(...lines.map((line) => target.measureText(line).width))
      fontSize *= (mobile ? w - 40 : w * 0.62) / widest
      target.font = `900 ${fontSize}px ${FONT}`
      const lineHeight = fontSize * 0.86
      const top = mobile ? h * 0.34 : h * 0.1
      lines.forEach((line, index) => {
        target.fillText(line, mobile ? 20 : 48, top + lineHeight * index + fontSize * 0.82)
      })
      return false
    }

    const build = (settled: boolean) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const mobile = width < 760
      const gap = mobile ? 5 : 8
      const offscreen = document.createElement('canvas')
      offscreen.width = width
      offscreen.height = height
      const offscreenCtx = offscreen.getContext('2d')
      if (!offscreenCtx) return
      paintWordmark(offscreenCtx, width, height, mobile)
      const pixels = offscreenCtx.getImageData(0, 0, width, height).data
      dots = []
      let inkTop = Infinity
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          if (pixels[(y * width + x) * 4 + 3] > 128) {
            const still = reduce || settled
            dots.push({
              hx: x,
              hy: y,
              x: still ? x : x + (Math.random() - 0.5) * width * 0.6,
              y: still ? y : height + Math.random() * height * 0.5,
              vx: 0,
              vy: 0,
              delay: (x / width) * 0.9 + Math.random() * 0.25,
              r: mobile ? 1.5 : 2.2,
            })
            if (y < inkTop) inkTop = y
          }
        }
      }

      // The nav has to drop its difference blend before the matrix reaches it.
      const logo = document.querySelector<HTMLElement>('[data-nav-logo]')
      const logoBottom = logo?.getBoundingClientRect().bottom ?? 66
      setNavSolidAt(Math.max(0, Math.min(40, inkTop - logoBottom - 8)))

      lastWidth = width
      start = settled ? performance.now() - 10000 : performance.now()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const elapsed = (performance.now() - start) / 1000
      for (const dot of dots) {
        if (!reduce) {
          // The pull towards home stays on for good: it is what makes a dot
          // the pointer pushed aside spring back once the pointer moves on.
          const pull = elapsed > dot.delay + 0.4 ? 0.06 : 0
          let ax = (dot.hx - dot.x) * pull
          let ay = (dot.hy - dot.y) * pull
          const dx = dot.x - pointerX
          const dy = dot.y - pointerY
          const distance = dx * dx + dy * dy
          const radius = width < 760 ? 60 : 130
          if (distance < radius * radius) {
            const force = (1 - Math.sqrt(distance) / radius) * 7
            const angle = Math.atan2(dy, dx)
            ax += Math.cos(angle) * force
            ay += Math.sin(angle) * force
          }
          dot.vx = (dot.vx + ax) * 0.82
          dot.vy = (dot.vy + ay) * 0.82
          dot.x += dot.vx
          dot.y += dot.vy
        }
        const offset = Math.hypot(dot.x - dot.hx, dot.y - dot.hy)
        ctx.fillStyle = offset > 6 ? '#D4FF3F' : '#ECEAE4'
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.r, 0, 6.283)
        ctx.fill()
      }
      raf = !reduce && visible ? requestAnimationFrame(draw) : 0
    }

    const go = () => {
      build(false)
      draw()
    }

    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting
      if (visible && !raf && !reduce && dots.length) raf = requestAnimationFrame(draw)
    })
    observer.observe(canvas)

    const fontsReady = document.fonts?.load
      ? document.fonts.load('900 100px "Big Shoulders Display"')
      : Promise.resolve()
    Promise.all([fontsReady, logoReady]).then(go, go)

    let timer = 0
    const onResize = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (canvas.clientWidth === lastWidth) return
        build(canvas.clientWidth === lastWidth)
        draw()
      }, 200)
    }
    window.addEventListener('resize', onResize)

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointerX = event.clientX - rect.left
      pointerY = event.clientY - rect.top
    }
    const onPointerLeave = () => {
      pointerX = -9999
      pointerY = -9999
    }
    canvas.parentElement?.addEventListener('pointermove', onPointerMove)
    canvas.parentElement?.addEventListener('pointerleave', onPointerLeave)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', onResize)
      canvas.parentElement?.removeEventListener('pointermove', onPointerMove)
      canvas.parentElement?.removeEventListener('pointerleave', onPointerLeave)
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [canvasRef, logoSrc])
}
