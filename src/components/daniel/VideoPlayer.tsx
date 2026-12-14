import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { usePrefersReducedMotion } from '@/hooks/use-media-query'

/** The numeric ratio for an aspect string, `16:9` or a plain number. */
export function aspectRatio(aspect?: string) {
  if (!aspect) return 1.7778
  const parts = aspect.split(':')
  if (parts.length === 2) {
    const width = Number(parts[0])
    const height = Number(parts[1])
    if (width && height) return width / height
  }
  const value = Number(aspect.trim())
  return value || 1.7778
}

interface VideoPlayerProps {
  src: string
  poster?: string
  mode?: 'click' | 'autoplay' | 'hover'
  aspect?: string
  captions?: string
  label?: string
  className?: string
}

/**
 * One component covers every player: click to play, autoplay and play on
 * hover. Video.js draws the player when the library loads; without it the
 * plain element takes the same behaviour, so the page still plays the clip.
 *
 * Reduced motion turns the modes that move on their own into click to play.
 */
export function VideoPlayer({
  src,
  poster,
  mode = 'click',
  aspect = '16:9',
  captions,
  label,
  className,
}: VideoPlayerProps) {
  const { t } = useTranslation()
  const figureRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduce = usePrefersReducedMotion()
  const requested = mode
  const effective = reduce && requested !== 'click' ? 'click' : requested
  const muted = requested === 'autoplay' || requested === 'hover'
  const loop = muted
  const ratio = aspectRatio(aspect)

  useEffect(() => {
    const video = videoRef.current
    const figure = figureRef.current
    if (!video || !figure) return

    let player: { play: () => Promise<void> | void; pause: () => void; dispose: () => void } | null = null
    let disposed = false

    const setup = async () => {
      const module = await import('video.js')
      await import('video.js/dist/video-js.css')
      if (disposed) return
      const videojs = module.default
      player = videojs(video, {
        fluid: true,
        aspectRatio: aspect,
        controls: true,
        autoplay: false,
        muted,
        loop,
        preload: 'metadata',
      }) as never
      // Video.js draws its own control bar; the native one would show through.
      video.removeAttribute('controls')
    }
    setup().catch(() => {
      // The library failed to load: the native element keeps the controls.
    })

    const play = () => {
      const target = player ? player.play() : video.play()
      if (target && typeof (target as Promise<void>).catch === 'function') {
        ;(target as Promise<void>).catch(() => undefined)
      }
    }
    const pause = () => {
      if (player) player.pause()
      else video.pause()
    }

    if (effective === 'autoplay') {
      video.muted = true
      play()
    }

    if (effective === 'hover') {
      figure.addEventListener('mouseenter', play)
      figure.addEventListener('mouseleave', pause)
      figure.addEventListener('focusin', play)
      figure.addEventListener('focusout', pause)
    }

    return () => {
      disposed = true
      figure.removeEventListener('mouseenter', play)
      figure.removeEventListener('mouseleave', pause)
      figure.removeEventListener('focusin', play)
      figure.removeEventListener('focusout', pause)
      player?.dispose()
    }
  }, [aspect, effective, muted, loop])

  return (
    <figure
      ref={figureRef}
      className={`vp vp--${effective} ${className ?? ''}`}
      style={{ '--vp-ratio': ratio } as React.CSSProperties}
      data-video
      data-video-mode={effective}
      data-video-muted={String(muted)}
      data-video-loop={String(loop)}
      data-video-aspect={aspect}
      data-video-ratio={String(ratio)}
    >
      <video
        ref={videoRef}
        className="video-js vjs-big-play-centered"
        preload="metadata"
        playsInline
        poster={poster}
        controls
        aria-label={label ?? t('video.label')}
      >
        <source src={src} type="video/mp4" />
        {captions && (
          <track kind="captions" src={captions} srcLang="en" label={t('video.captions')} default />
        )}
        <p className="vp-note">
          {t('video.fallback')}{' '}
          <a href={src}>{t('video.download')}</a>.
        </p>
      </video>
    </figure>
  )
}
