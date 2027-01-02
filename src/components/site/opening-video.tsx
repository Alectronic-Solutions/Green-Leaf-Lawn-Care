'use client'

import { getImageProps } from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { assetPath } from '@/lib/asset-path'
import './opening.css'

const UPRIGHT = '(max-aspect-ratio: 4/5)'

/**
 * The film behind the page opening. The first frame is a plain picture, so the page is complete without it.
 * The video loads after everything else, in a small upright cut on phones, and never with reduced motion or data saver on.
 */
export function OpeningVideo() {
  const film = useRef<HTMLVideoElement>(null)
  const held = useRef(false)
  const [src, setSrc] = useState('')
  const [shown, setShown] = useState(false)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || net?.saveData || /2g/.test(net?.effectiveType ?? '')) return
    let wait = 0
    let blob = ''
    const stop = new AbortController()
    // iPhones only play a file from a server that can send it in pieces, and this host sends it whole. So it is fetched first, then played from memory.
    const load = async () => {
      const file = assetPath(window.matchMedia(UPRIGHT).matches ? '/video/opening-p.mp4' : '/video/opening.mp4')
      try {
        const answer = await fetch(file, { signal: stop.signal })
        if (!answer.ok) throw new Error(String(answer.status))
        const film = new Blob([await answer.arrayBuffer()], { type: 'video/mp4' })
        if (stop.signal.aborted) return
        blob = URL.createObjectURL(film)
        setSrc(blob)
      } catch {
        if (!stop.signal.aborted) setSrc(file)
      }
    }
    const go = () => { wait = window.setTimeout(load, 250) }
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
    return () => { stop.abort(); clearTimeout(wait); window.removeEventListener('load', go); if (blob) URL.revokeObjectURL(blob) }
  }, [])

  // Plays only while it is on screen, and stays stopped once someone has paused it.
  useEffect(() => {
    const v = film.current
    if (!v || !src) return
    v.muted = true
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !held.current) v.play().catch(() => setPlaying(false))
      else v.pause()
    })
    seen.observe(v)
    return () => seen.disconnect()
  }, [src])

  function toggle() {
    const v = film.current
    if (!v) return
    held.current = playing
    setPlaying(!playing)
    if (playing) v.pause()
    else v.play().catch(() => setPlaying(false))
  }

  const { props } = getImageProps({ src: assetPath('/video/opening.avif'), width: 1280, height: 720, alt: '', unoptimized: true, fetchPriority: 'high', loading: 'eager' })
  return (
    <>
      <div className="opening-film" aria-hidden="true">
        <picture>
          <source media={UPRIGHT} srcSet={assetPath('/video/opening-p.avif')} />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img {...props} alt="" />
        </picture>
        {src && <video ref={film} src={src} muted loop playsInline preload="auto" tabIndex={-1} data-on={shown || undefined} onPlaying={() => { setShown(true); setPlaying(true) }} />}
      </div>
      {shown && (
        <button type="button" className="opening-pause" onClick={toggle} aria-label={playing ? 'Pause the video' : 'Play the video'}>
          <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" /> : <path d="M5.5 3v14l11-7z" />}
          </svg>
        </button>
      )}
    </>
  )
}
