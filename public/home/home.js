import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { THREE } from '/brands/js/staky.js'

const $ = (id) => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), smooth = (t) => t * t * (3 - 2 * t), ease = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt))
const mouse = { x: innerWidth / 2, y: innerHeight * .4 }
addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY }, { passive: true })

/* ── hero: the head, then the camera saved in the model flies from sticker to sticker while you scroll ── */
async function tour() {
  const canvas = $('face'), word = document.querySelector('.tour .word'), row = document.querySelector('.tour .hero-row'), stops = [...document.querySelectorAll('.stops article')]
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(23, 1, .05, 50), { scene: man, animations, cameras } = await new GLTFLoader().loadAsync('/models/me.glb')
  const root = new THREE.Group(); root.add(man); scene.add(root)
  const box = new THREE.Box3(); man.traverse((o) => { if (o.isMesh) box.expandByObject(o) })
  const eye = cameras[0], mixer = new THREE.AnimationMixer(man), clip = animations.find((c) => c.name === 'CameraAction'), action = mixer.clipAction(clip); action.play(); action.paused = true
  const focus = stops.map((_, i) => man.getObjectByName('focus-' + (i + 1)).getWorldPosition(new THREE.Vector3()))
  const h = box.max.y - box.min.y, w = box.max.x - box.min.x, home = new THREE.Vector3(), flat = new THREE.Quaternion(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), F = new THREE.Vector3(), N = new THREE.Vector3(), E = new THREE.Euler(), O = new THREE.Quaternion()
  let tops = [], vh = 1, narrow = false, at = 0, mx = 0, my = 0, raf = 0, last = 0, seen = true
  const size = () => {
    const cw = canvas.clientWidth, ch = canvas.clientHeight; renderer.setSize(cw, ch, false); camera.aspect = cw / ch; camera.updateProjectionMatrix(); vh = innerHeight; narrow = cw < 760
    const view = Math.max(h * 1.1, w * 1.02 / camera.aspect); home.set((box.min.x + box.max.x) / 2, box.min.y + h * .075 + view / 2, view / 2 / Math.tan(THREE.MathUtils.degToRad(11.5)) + box.max.z)   // the shoulders end at the bottom of the screen
    tops = stops.map((s) => s.getBoundingClientRect().top + scrollY + s.offsetHeight / 2 - vh / 2)
  }
  // scroll → 0 (hero) … 5 (last sticker). The camera rests while you read and moves in between
  const where = () => { const y = scrollY; let i = tops.findIndex((t) => y < t); if (i < 0) return stops.length; const a = i ? tops[i - 1] : 0, t = (y - a) / (tops[i] - a), rest = i ? .3 : .04; return i + smooth(clamp((t - rest) / (1 - rest - .3))) }
  const frame = (t) => {
    raf = seen ? requestAnimationFrame(frame) : 0
    const dt = Math.min((t - last) / 1000, .05); last = t; at = still ? Math.round(where()) : ease(at, where(), 9, dt)
    mx = ease(mx, clamp(mouse.x / innerWidth * 2 - 1, -1, 1), 5, dt); my = ease(my, clamp(1 - mouse.y / innerHeight * 2, -1, 1), 5, dt)
    const k = clamp(at)
    action.time = Math.min(Math.max(at, 1) * 50 / 24, clip.duration - .001); mixer.update(0); eye.updateWorldMatrix(true, false); eye.matrixWorld.decompose(P, Q, S)
    const i = clamp(Math.floor(at) - 1, 0, stops.length - 1); F.lerpVectors(focus[i], focus[Math.min(i + 1, stops.length - 1)], clamp(at - 1 - i))
    // a little parallax around the sticker, so it stays in place
    O.setFromEuler(E.set(-my * .05, -mx * .07, 0)); P.sub(F).applyQuaternion(O); if (narrow) P.multiplyScalar(1.5); P.add(F); Q.premultiply(O)
    camera.position.lerpVectors(home, P, k); camera.quaternion.slerpQuaternions(flat, Q, k)
    // slide the picture so the sticker sits in the space the card leaves free: left on desktop, top on phones
    camera.clearViewOffset(); camera.updateMatrixWorld(); const cw = canvas.clientWidth, ch = canvas.clientHeight, n = N.copy(F).project(camera)
    if (k > 0) camera.setViewOffset(cw, ch, (n.x - (narrow ? 0 : -.3)) * cw / 2 * k, -(n.y - (narrow ? .36 : 0)) * ch / 2 * k, cw, ch)
    root.rotation.set(-my * .1 * (1 - k), mx * .42 * (1 - k), 0)
    word.style.opacity = row.style.opacity = clamp(1 - k * 2.2); word.style.transform = `translateX(-50%) translateY(${-k * 14}%)`
    renderer.render(scene, camera)
  }
  size(); addEventListener('resize', size); document.fonts?.ready.then(size)
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }).observe(canvas)
}
tour().catch((err) => { console.warn('3D not available', err); $('face').style.display = 'none' })

/* ── Hilo: five characters hanging from one thread ── */
{ const svg = $('thread'), NS = svg.namespaceURI, make = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p?.append(e); return e }
  const HEX = 'M85.9 70.4L70.4 85.9Q61.9 94.4 50.3 91.3L29.1 85.6Q17.5 82.5 14.4 70.9L8.7 49.7Q5.6 38.1 14.1 29.6L29.6 14.1Q38.1 5.6 49.7 8.7L70.9 14.4Q82.5 17.5 85.6 29.1L91.3 50.3Q94.4 61.9 85.9 70.4Z'
  // shape, top of the shape, centre of the eyes, place on the thread, size, length of its string
  const B = [['M50 6c22 0 40 18 40 40v40c0 5.5-4.5 10-10 10H20c-5.5 0-10-4.5-10-10V46C10 24 28 6 50 6Z', 6, 48, .12, .8, .1], ['M6 58a24 24 0 1 0 48 0a24 24 0 1 0-48 0ZM24 40a28 28 0 1 0 56 0a28 28 0 1 0-56 0ZM52 56a22 22 0 1 0 44 0a22 22 0 1 0-44 0ZM24 70a22 22 0 1 0 44 0a22 22 0 1 0-44 0ZM52 72a18 18 0 1 0 36 0a18 18 0 1 0-36 0Z', 12, 57, .3, 1.05, .2], [HEX, 9, 49, .52, 1.5, .1], ['M44 8c3-4 9-4 12 0C66 20 86 42 86 62a36 36 0 0 1-72 0C14 42 34 20 44 8Z', 6, 58, .72, 1, .22], ['M36 4h28c18 0 32 14 32 32v28c0 18-14 32-32 32H36C18 96 4 82 4 64V36C4 18 18 4 36 4Z', 4, 50, .89, .72, .08]]
  const line = make('path', { fill: 'none', stroke: '#0b0a09', 'stroke-width': 2 }, svg)
  const bots = B.map(([d, top, ey, u, size, len], i) => { const g = make('g', { class: 'b' }, svg), str = make('line', { stroke: '#0b0a09', 'stroke-width': 2 }, g), body = make('g', {}, g); make('path', { d }, body).setAttribute('fill', '#0b0a09'); const eyes = [-1, 1].map(() => make('rect', { width: 10, height: 22, rx: 5, fill: '#fff' }, body)); return { g, str, body, eyes, top, ey, u, size, len, a: 0, v: 0, lx: 0, ly: 0, blink: 1 + i * .9, held: false } })
  let W = 1, H = 1, raf = 0, last = 0, seen = false, prev = null, held = null
  const sag = (u) => H * (.17 + .15 * 4 * u * (1 - u)) + Math.sin(u * 9) * H * .012, fit = () => { W = svg.clientWidth; H = svg.clientHeight; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); let d = ''; for (let i = 0; i <= 40; i++) d += (i ? 'L' : 'M') + (i / 40 * W).toFixed(1) + ' ' + sag(i / 40).toFixed(1); line.setAttribute('d', d); draw(0) }
  function draw(dt) {
    const r = svg.getBoundingClientRect(), px = mouse.x - r.left, py = mouse.y - r.top, unit = Math.min(W * .16, H * .19) / 100
    for (const b of bots) {
      const phone = W < 760, i = bots.indexOf(b), s = (phone ? [.8, 1, 1.3, 1, .75][i] : b.size) * unit, ax = b.u * W, ay = sag(b.u), L = (phone ? [.12, .3, .05, .33, .1][i] : b.len) * H, arm = L + 45 * s
      if (held === b) { const want = clamp(Math.atan2(-(px - ax), Math.max(20, py - ay)), -1.1, 1.1); b.v = (want - b.a) / Math.max(dt, .008) * .4; b.a = want } else { b.v += (-b.a * 1500 / Math.max(90, arm) - b.v * .55) * dt; b.a += b.v * dt }
      const cx = ax - Math.sin(b.a) * arm, cy = ay + Math.cos(b.a) * arm, dx = px - cx, dy = py - cy, dist = Math.hypot(dx, dy) + 160
      b.lx = ease(b.lx, dx / dist * 17, 8, dt); b.ly = ease(b.ly, dy / dist * 14, 8, dt); b.blink -= dt; if (b.blink < -.16) b.blink = 2 + Math.random() * 4; const lid = b.blink < 0 ? .12 + .88 * Math.abs(b.blink / .16 + .5) * 2 : 1
      b.g.setAttribute('transform', `translate(${ax} ${ay}) rotate(${b.a * 57.3})`); b.str.setAttribute('y2', L + 2); b.body.setAttribute('transform', `translate(${-50 * s} ${L - b.top * s}) scale(${s})`)
      b.eyes.forEach((e, i) => { e.setAttribute('x', 45 + (i ? 11.5 : -11.5) + b.lx); e.setAttribute('y', b.ey - 11 + b.ly + 11 * (1 - lid)); e.setAttribute('height', 22 * lid) }); b.cx = cx; b.cy = cy; b.r = 48 * s
    }
  }
  const frame = (t) => { raf = seen ? requestAnimationFrame(frame) : 0; const dt = Math.min((t - last) / 1000, .04); last = t; draw(dt) }
  svg.addEventListener('pointermove', (e) => { const r = svg.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (prev && !held) for (const b of bots) if (Math.hypot(x - b.cx, y - b.cy) < b.r) b.v = clamp(b.v - (x - prev) * .035, -5, 5); prev = x })   // brushing past one pushes it
  bots.forEach((b) => b.g.addEventListener('pointerdown', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; held = b; svg.setPointerCapture(e.pointerId) })); svg.addEventListener('pointerup', () => { held = null }); svg.addEventListener('pointercancel', () => { held = null }); svg.addEventListener('pointerleave', () => { prev = null })
  fit(); new ResizeObserver(fit).observe(svg)
  let first = true; new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && first && !still) { first = false; bots.forEach((b, i) => { b.v = (i % 2 ? 1 : -1) * (.7 + i * .12) }) } if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }, { threshold: .15 }).observe(svg)
}
