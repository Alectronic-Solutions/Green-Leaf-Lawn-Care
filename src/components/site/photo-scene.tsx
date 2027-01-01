'use client'

import { getImageProps } from 'next/image'
import { useEffect, useImperativeHandle, useRef, type Ref } from 'react'
import { photoStage, type PhotoStage, type Path, type Turn } from '@/lib/photo-gl'
import { site } from '@/config/site'

const asset = (path: string) => `${site.basePath}${path}`

export type PhotoHandle = { to: (n: number, p?: number, jump?: boolean) => void }

type Props = {
  /** Folder under /public/photos: 0.avif, 0-p.avif for upright screens, and a depth map for each (0.d.avif). */
  dir: string
  count?: number
  /** The photo shown before anything runs. */
  first?: number
  width?: number
  height?: number
  /** Which part stays in view when the box crops the photo, as shares of its width and height. */
  at?: [number, number]
  turn?: Turn
  /** The camera's way through the photos. Define it outside the component. */
  path?: Path
  phone?: string
  lazy?: boolean
  className?: string
  handle: Ref<PhotoHandle>
}

function picture(src: string) {
  const im = new Image()
  im.decoding = 'async'
  im.src = src
  return im.decode().then(() => im)
}

/** Real photographs with real depth. The first is a plain picture; the canvas over it takes over once the page has loaded. */
export function PhotoScene({ dir, count = 1, first = 0, width = 1920, height = 1200, at = [0.5, 0.5], turn, path, phone = '(max-aspect-ratio: 4/5)', lazy, className = '', handle }: Props) {
  const box = useRef<HTMLSpanElement>(null)
  const stage = useRef<PhotoStage | null>(null)
  const last = useRef<[number, number]>([first, 0])
  const [ax, ay] = at

  useImperativeHandle(handle, () => ({
    to(n, p = 0, jump) {
      last.current = [n, p]
      stage.current?.to(n, p, jump)
    },
  }), [])

  useEffect(() => {
    const small = window.matchMedia(phone)
    let seen: IntersectionObserver | undefined
    let wait = 0
    const start = () => {
      stage.current?.stop()
      stage.current = null
      if (!box.current) return
      const set = small.matches ? '-p' : ''
      // A canvas that gave up its graphics context can't get a new one, so each run gets a fresh canvas.
      const fresh = document.createElement('canvas')
      box.current.replaceChildren(fresh)
      stage.current = photoStage(fresh, async (n) => {
        const [img, depth] = await Promise.all([picture(asset(`/photos/${dir}/${n}${set}.avif`)), picture(asset(`/photos/${dir}/${n}${set}.d.avif`))])
        return { img, depth }
      }, count, { turn, path, at: [ax, ay] })
      stage.current?.to(...last.current, true)
    }
    const near = () => {
      seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen?.disconnect(); start() } }, { rootMargin: '300px' })
      if (box.current?.parentElement) seen.observe(box.current.parentElement)
    }
    const begin = () => { wait = window.setTimeout(near, 200) }
    if (document.readyState === 'complete') begin()
    else window.addEventListener('load', begin, { once: true })
    const change = () => { if (stage.current) start() }
    small.addEventListener('change', change)
    return () => { clearTimeout(wait); seen?.disconnect(); window.removeEventListener('load', begin); small.removeEventListener('change', change); stage.current?.stop(); stage.current = null }
  }, [dir, count, turn, path, phone, ax, ay])

  const { props } = getImageProps({ src: asset(`/photos/${dir}/${first}.avif`), width, height, alt: '', unoptimized: true, ...(lazy ? { loading: 'lazy' as const } : { fetchPriority: 'high' as const, loading: 'eager' as const }) })
  const style = { objectPosition: `${ax * 100}% ${ay * 100}%` }
  return (
    <div className={`photo-scene ${className}`} aria-hidden="true">
      <picture>
        <source media={phone} srcSet={asset(`/photos/${dir}/${first}-p.avif`)} />
        <img {...props} style={style} alt="" />
      </picture>
      <span ref={box} />
    </div>
  )
}
