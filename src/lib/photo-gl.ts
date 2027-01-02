/*
  Moves a camera through real photographs. Each photo comes with a small gray depth map (bright is near), and a
  shader redraws the photo from a slightly different spot, so near things pass faster than far ones.
  Nothing is drawn unless the view changes. If WebGL is missing, the plain <img> underneath simply stays.
*/
/** x and y slide the camera, z moves it forward, zoom enlarges without depth. Keep x and y under about half of zoom minus one. */
export type View = { x?: number; y?: number; z?: number; zoom?: number }
/** Where the camera is for photo `i` when the page is `p` of the way through. */
export type Path = (i: number, p: number) => View
/** How one photo turns into the next: a dissolve, rising from the ground, left to right, or cut in mower passes. */
export type Turn = 'fade' | 'rise' | 'across' | 'mow'
export type Shot = { img: HTMLImageElement; depth: HTMLImageElement }

const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision highp float;varying vec2 v;uniform sampler2D A,B,DA,DB;uniform vec2 box,sa,sb,at;uniform vec4 ea,eb;uniform float t;uniform int turn;
vec2 find(sampler2D D,vec2 s,vec4 e){float k=max(box.x/s.x,box.y/s.y);vec2 c=box/(s*k);vec2 o=(v-.5)/e.w;vec2 mid=mix(c*.5,1.-c*.5,at);vec2 u=o;
for(int i=0;i<7;i++){float q=texture2D(D,mid+u*c).r;u=(o-e.xy*q)/(1.+e.z*q);}return mid+u*c;}
void main(){vec2 a=find(DA,sa,ea);vec3 c=texture2D(A,a).rgb;if(t>0.){vec2 b=find(DB,sb,eb);float m=t;
if(turn==1)m=smoothstep(0.,.05,t*1.1-(1.-a.y)+.02);
if(turn==2)m=smoothstep(0.,.06,t*1.12-a.x);
if(turn==3){float g=a.x+a.y*.35;float r=floor(g*9.)/12.15;float e=mod(floor(g*9.),2.)<1.?a.y:1.-a.y;m=smoothstep(0.,.1,t*2.1-r-e);}
c=mix(c,texture2D(B,b).rgb,m);}gl_FragColor=vec4(c,1.);}`

export type PhotoStage = {
  /** Show photo `n`; 1.4 is 40% of the way from photo 1 to photo 2. `p` is how far along the page is, for the camera. */
  to: (n: number, p?: number, jump?: boolean) => void
  stop: () => void
}

export function photoStage(canvas: HTMLCanvasElement, shot: (n: number) => Promise<Shot>, count: number, opts: { turn?: Turn; path?: Path; at?: [number, number]; ease?: number } = {}): PhotoStage | null {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' })
  if (!gl) return null
  const make = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s }
  const pr = gl.createProgram()!
  gl.attachShader(pr, make(gl.VERTEX_SHADER, VERT))
  gl.attachShader(pr, make(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(pr)
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null
  gl.useProgram(pr)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.bindAttribLocation(pr, 0, 'p')
  gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0)
  const U = (n: string) => gl.getUniformLocation(pr, n)
  const u = { box: U('box'), sa: U('sa'), sb: U('sb'), at: U('at'), ea: U('ea'), eb: U('eb'), t: U('t') }
  ;['A', 'B', 'DA', 'DB'].forEach((n, i) => gl.uniform1i(U(n), i))
  gl.uniform1i(U('turn'), ['fade', 'rise', 'across', 'mow'].indexOf(opts.turn ?? 'fade'))
  gl.uniform2f(u.at, ...(opts.at ?? [0.5, 0.5]))

  type Ready = { color: WebGLTexture; depth: WebGLTexture; w: number; h: number }
  const ready: (Ready | undefined)[] = []
  const asked = new Set<number>()
  const path: Path = opts.path ?? ((_, p) => ({ z: p * 0.4 }))
  const now = { n: 0, p: 0 }
  const goal = { ...now }
  const ease = opts.ease ?? 0.16
  let raf = 0
  let dead = false
  let begun = false

  function upload(im: HTMLImageElement) {
    const tx = gl!.createTexture()!
    gl!.bindTexture(gl!.TEXTURE_2D, tx)
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB, gl!.RGB, gl!.UNSIGNED_BYTE, im)
    for (const [k, val] of [[gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE], [gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE], [gl!.TEXTURE_MIN_FILTER, gl!.LINEAR], [gl!.TEXTURE_MAG_FILTER, gl!.LINEAR]] as const) gl!.texParameteri(gl!.TEXTURE_2D, k, val)
    return tx
  }
  function load(n: number) {
    if (n < 0 || n >= count || asked.has(n)) return
    asked.add(n)
    shot(n).then(({ img, depth }) => {
      if (dead) return
      ready[n] = { color: upload(img), depth: upload(depth), w: img.naturalWidth, h: img.naturalHeight }
      wake()
    }, () => asked.delete(n))
  }
  function draw() {
    raf = 0
    if (dead) return
    let moving = false
    for (const k of ['n', 'p'] as const) {
      const d = goal[k] - now[k]
      if (Math.abs(d) < 0.0004) now[k] = goal[k]
      else { now[k] += d * ease; moving = true }
    }
    let a = Math.floor(now.n)
    let t = now.n - a
    load(a); load(a + 1)
    if (t < 0.02) load(a - 1)
    const A = ready[a] ?? ready[a + 1]
    if (!A) return
    const B = ready[a + 1]
    if (!ready[a]) { a += 1; t = 0 }
    if (!B) t = 0
    const r = Math.min(window.devicePixelRatio || 1, 1.5)
    const w = Math.round(canvas.clientWidth * r)
    const h = Math.round(canvas.clientHeight * r)
    if (!w || !h) return
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    gl!.viewport(0, 0, w, h)
    const bind = (i: number, tx: WebGLTexture) => { gl!.activeTexture(gl!.TEXTURE0 + i); gl!.bindTexture(gl!.TEXTURE_2D, tx) }
    const two = B ?? A
    bind(0, A.color); bind(1, two.color); bind(2, A.depth); bind(3, two.depth)
    gl!.uniform2f(u.box, w, h)
    gl!.uniform2f(u.sa, A.w, A.h)
    gl!.uniform2f(u.sb, two.w, two.h)
    const eye = (where: WebGLUniformLocation | null, i: number) => { const e = path(i, now.p); gl!.uniform4f(where, e.x ?? 0, e.y ?? 0, e.z ?? 0, e.zoom ?? 1) }
    eye(u.ea, a)
    eye(u.eb, a + 1)
    gl!.uniform1f(u.t, t)
    gl!.drawArrays(gl!.TRIANGLES, 0, 3)
    canvas.dataset.on = 'true'
    if (moving) wake()
  }
  function wake() { if (!raf && !dead) raf = requestAnimationFrame(draw) }
  const size = new ResizeObserver(wake)
  size.observe(canvas)
  const lost = (e: Event) => { e.preventDefault(); dead = true; delete canvas.dataset.on }
  canvas.addEventListener('webglcontextlost', lost)

  return {
    to(n, p = 0, jump) {
      Object.assign(goal, { n: Math.max(0, Math.min(count - 1, n)), p })
      if (jump || !begun) { begun = true; Object.assign(now, goal) }
      wake()
    },
    stop() { dead = true; cancelAnimationFrame(raf); size.disconnect(); canvas.removeEventListener('webglcontextlost', lost); gl.getExtension('WEBGL_lose_context')?.loseContext() },
  }
}
