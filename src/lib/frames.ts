/*
  Plays a rendered 3D scene by position instead of by time. The pictures were made in Blender, one per step.
  `to(0..count-1)` glides to a picture (any number when it wraps around, like a turning thing). In-between positions mix the two nearest, so movement stays smooth,
  and once the page holds still it settles on one whole picture, so nothing is ever left doubled.
  The first picture is an ordinary <img> under the canvas, so the page looks right before this runs.
  The rest load after the page has finished, coarse steps first. Reduced motion and data saver only fetch
  the pictures that are asked for.
*/
export type FramePlayer = { to: (n: number, jump?: boolean) => void; swap: (n: number) => void; want: (from: number, to: number) => void; stop: () => void }

export function framePlayer(canvas: HTMLCanvasElement, url: (n: number) => string, count: number, glide = 0.2, range: [number, number] = [0, count - 1], wrap = false): FramePlayer {
  /** In a loop, any whole number is a picture. */
  const id = (n: number) => (wrap ? ((n % count) + count) % count : n)
  const ctx = canvas.getContext('2d')
  const got: (HTMLImageElement | undefined)[] = []
  const asked = new Set<number>()
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lean = still || !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  let at = -1
  let goal = 0
  let raf = 0
  let rest = 0
  let ease = glide
  let drawn = ''
  let last = 0
  let dead = false
  let began = false
  /** A dissolve from one picture straight to another one, for a different set of pictures. */
  let mix: { from: number; at: number } | null = null

  function load(i: number) {
    const n = id(i)
    if (n < 0 || n >= count || asked.has(n)) return Promise.resolve()
    asked.add(n)
    const im = new Image()
    im.decoding = 'async'
    im.src = url(n)
    return im.decode().then(() => { got[n] = im; wake() }, () => { asked.delete(n) })
  }
  function near(n: number) {
    for (let d = 0; d < count; d++) {
      if (got[id(n - d)]) return n - d
      if (got[id(n + d)]) return n + d
    }
    return -1
  }
  function paint(a: number, b: number, t: number) {
    const key = `${a} ${b} ${t.toFixed(2)}`
    if (key === drawn || !ctx) return
    const A = got[id(a)]!
    if (canvas.width !== A.naturalWidth) { canvas.width = A.naturalWidth; canvas.height = A.naturalHeight }
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.globalAlpha = 1 - t
    ctx.drawImage(A, 0, 0)
    if (t > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = t; ctx.drawImage(got[id(b)]!, 0, 0) }
    drawn = key
    last = t < 0.5 ? a : b
    canvas.dataset.on = 'true'
  }
  function draw() {
    raf = 0
    if (dead || !ctx) return
    if (mix && got[Math.round(goal)] && got[mix.from]) {
      if (!mix.at) mix.at = performance.now()
      const k = still ? 1 : Math.min(1, (performance.now() - mix.at) / 320)
      const from = mix.from
      if (k >= 1) mix = null
      paint(from, Math.round(goal), k * k * (3 - 2 * k))
      at = goal
      wake()
      return
    }
    if (mix && got[Math.round(goal)]) mix = null
    if (mix) return
    const d = goal - at
    at = still || (at < 0 && !wrap) || Math.abs(d) < 0.02 ? goal : at + d * ease
    let a = Math.floor(at)
    let b = Math.ceil(at)
    /** Mostly one picture or the other, with a short mix between them. */
    let t = Math.max(0, Math.min(1, (at - a - 0.25) * 2))
    if (!got[id(a)] || !got[id(b)]) { a = b = near(Math.round(at)); t = 0 }
    if (a >= 0) paint(a, b, t)
    if (at !== goal) wake()
  }
  function wake() { if (!raf && !dead) raf = requestAnimationFrame(draw) }

  async function loadAll(from: number, to: number) {
    const order: number[] = []
    for (const step of [8, 4, 2, 1]) for (let n = from; n <= to; n += step) if (!order.includes(n)) order.push(n)
    while (order.length && !dead) await Promise.all(order.splice(0, 4).map(load))
  }
  const begin = () => { began = true; if (!lean && !dead) loadAll(range[0], range[1]) }
  if (document.readyState === 'complete') setTimeout(begin, 150)
  else window.addEventListener('load', begin, { once: true })

  return {
    to(n, jump) {
      clearTimeout(rest)
      ease = glide
      goal = still ? Math.round(n) : n
      if (!wrap) goal = Math.max(0, Math.min(count - 1, goal))
      if (jump || !drawn) at = goal
      if (lean) { load(Math.floor(goal)); load(Math.ceil(goal)) }
      if (jump) { cancelAnimationFrame(raf); draw() } else wake()
      rest = window.setTimeout(() => { goal = Math.round(goal); ease = Math.max(glide, 0.35); wake() }, 90)
    },
    swap(n) {
      clearTimeout(rest)
      goal = Math.max(0, Math.min(count - 1, Math.round(n)))
      if (last !== goal) mix = { from: last, at: 0 }
      load(goal)
      wake()
    },
    want(from, to) {
      range = [from, to]
      if (began && !lean) loadAll(from, to)
    },
    stop() { dead = true; clearTimeout(rest); cancelAnimationFrame(raf); window.removeEventListener('load', begin) },
  }
}
