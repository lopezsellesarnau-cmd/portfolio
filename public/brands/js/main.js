import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { THREE, MM, CENTER, loadMesh, makeRenderer, stone, makeFace, insides } from './staky.js'

const $ = (id) => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)').matches
const el = (tag, props = {}, parent) => { const e = Object.assign(document.createElement(tag), props); parent?.append(e); return e }
const press = (box, b) => box.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b))

/* ── one scene per canvas: built when it gets close, drawn only while it is on screen ── */
const mouse = { x: innerWidth / 2, y: innerHeight * .4 }
addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY }, { passive: true })
function scene3d(canvas, setup) {
  if (!canvas) return   // the home page has its own hero
  let api, building, raf = 0, last = 0, seen = false
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!api || !w) return; api.renderer.setSize(w, h, false); api.camera.aspect = w / h; api.fit?.(w / h); api.camera.updateProjectionMatrix() }
  const frame = (t) => {
    raf = seen ? requestAnimationFrame(frame) : 0
    const dt = Math.min((t - last) / 1000, .05), r = canvas.getBoundingClientRect(); last = t
    api.tick(dt, t / 1000, Math.max(-1, Math.min(1, (mouse.x - r.left - r.width / 2) / (innerWidth / 2))), Math.max(-1, Math.min(1, -(mouse.y - r.top - r.height * .45) / (innerHeight / 2))))
    api.renderer.render(api.scene, api.camera)
  }
  const go = () => { if (api && seen && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }
  new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting || building) return
    building = true
    try { api = await setup(canvas); size(); new ResizeObserver(size).observe(canvas); go() } catch (err) { console.warn('3D not available', canvas.id, err); canvas.style.display = 'none' }
  }, { rootMargin: '70% 0px' }).observe(canvas)
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; go() }).observe(canvas)
}
const ease = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt))
const blinker = () => { let next = 2, t = 0; return (dt) => { next -= dt; if (next < 0) { t = .16; next = 2.4 + Math.random() * 3 } t = Math.max(0, t - dt); return t ? .1 + .9 * Math.abs(t / .16 - .5) * 2 : 1 } }

/* ── hero: me ── */
scene3d($('me'), async (canvas) => {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(23, 1, .1, 50), g = new THREE.Group(); scene.add(g)
  const { scene: man } = await new GLTFLoader().loadAsync('/models/me.glb'); g.add(man)
  const box = new THREE.Box3().setFromObject(man), h = box.max.y - box.min.y, w = box.max.x - box.min.x, tan = Math.tan(THREE.MathUtils.degToRad(11.5)); let ry = 0, rx = 0
  return { renderer, scene, camera,
    fit(a) { const vh = Math.max(h * 1.1, w * 1.02 / a); camera.position.set((box.min.x + box.max.x) / 2, box.min.y + h * .075 + vh / 2, vh / 2 / tan + box.max.z) },   // the shoulders end exactly at the bottom of the section
    tick(dt, t, x, y) { ry = ease(ry, x * .42, 5, dt); rx = ease(rx, -y * .1, 5, dt); man.rotation.set(rx, ry, 0) } }
})

/* ── Staky ── */
const FACES = [['brushed-turquoise', 'Brushed turquoise', '#141414'], ['mountain-brown', 'Snow peaks', '#d2c9ad'], ['checker', 'Melted check', '#f4efe6'], ['sunset', 'Sunset rib', '#f7f3ea'], ['knit3d-olive', 'Olive knit'], ['spray-cable', 'Spray cable', '#141414'], ['brioche', 'Brioche rib'], ['ombre-berry', 'Berry ombre'], ['drip-brown', 'Brown drip'], ['wave-navy', 'Navy wave'], ['aura', 'Aura'], ['butter-white', 'Butter cable', '#fbf6ea'], ['mohair-dye', 'Dyed mohair'], ['jupiter', 'Jupiter'], ['fur-camel', 'Camel shag', 'own'], ['frost', 'Frosted shag'], ['airbrush', 'Airbrush'], ['stripe-brown', 'Brown stripe'], ['puffer-green', 'Green puffer'], ['thermal', 'Thermal', '#ffd3e4'], ['dice', 'Dice'], ['leopard', 'Leopard', '#141210'], ['rib-navy', 'Navy rib'], ['cricket-black', 'Cricket', '#141414'], ['ombre-stripe', 'Ombre stripes', '#fbf6ea'], ['boucle-squiggle', 'Boucle squiggle'], ['glow', 'Glow stripes', '#fbf4ea'], ['blotch', 'Blotch mohair', '#141414'], ['mohair-star', 'Brushed star'], ['puffer-check', 'Check puffer'], ['swirl-red', 'Red swirl'], ['shag-staky', 'Staky shag']].map(([f, n, e = '#f5f1e8']) => [f, n, e])
let look = FACES[13], finish = 'black'; const wearers = []
const wear = (f) => { look = f; wearers.forEach((w) => w.wear(f[0], f[2])) }
FACES.forEach((f) => { const b = el('button', { title: f[1], ariaLabel: f[1] }, $('faces')); b.style.setProperty('--e', f[2] === 'own' ? 'transparent' : f[2]); b.dataset.src = `/brands/fabric/${f[0]}.webp`; b.setAttribute('aria-pressed', f === look)
  b.onclick = () => { press($('faces'), b); wear(f); toast(`Staky is wearing ${f[1].toLowerCase()}`, () => $('staky').scrollIntoView()) } })
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); $('faces').querySelectorAll('button').forEach((b) => { b.style.backgroundImage = `url(${b.dataset.src})` }) } }, { rootMargin: '400px' }).observe($('faces'))

scene3d($('staky3d'), async (canvas) => {
  const [shell, lid] = await Promise.all([loadMesh('shell'), loadMesh('lid')]), { renderer, scene } = makeRenderer(canvas)
  const camera = new THREE.PerspectiveCamera(26, 1, .05, 100), mat = stone(finish), face = makeFace(), inner = new THREE.Group(), turn = new THREE.Group(), lidOf = blinker()
  inner.add(new THREE.Mesh(shell, mat), new THREE.Mesh(lid, mat), ...insides(face)); inner.position.copy(CENTER).negate(); turn.add(inner); turn.scale.setScalar(MM); scene.add(turn)
  face.wear(look[0], look[2]); wearers.push(face); let ry = -.4, rx = .06, spin = 0
  $('finish').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; press($('finish'), b); finish = b.dataset.f; mat.setFinish(finish); spin = still ? 0 : Math.PI * 2 }
  canvas.onclick = () => { const i = (FACES.indexOf(look) + 1) % FACES.length; press($('faces'), $('faces').children[i]); wear(FACES[i]) }
  return { renderer, scene, camera,
    fit(a) { const vh = Math.max(3 / .74, 1.72 / (a * .78)); camera.position.set(0, -.3 * vh / 4, vh / 2 / Math.tan(THREE.MathUtils.degToRad(13)) + .4) },
    tick(dt, t, x, y) { ry = ease(ry, -.28 + x * .6, 4, dt); rx = ease(rx, .06 - y * .22, 4, dt); spin = ease(spin, 0, 3.4, dt); turn.rotation.set(rx, Math.PI + ry + spin, .06, 'YXZ'); if (!still) turn.position.y = Math.sin(t * .9) * .04; face.look(x, y, lidOf(dt)) } }
})

/* ── process ── */
const STEPS = [
  { name: 'Pill', mesh: 'pill', text: 'It starts with the parts I have to fit: a 46 mm round screen, its board and a small battery. The first case is just the simplest shape that holds them.',
    code: `GLASS_D   = 46.00;   // glass diameter\nACTIVE_D  = 36.75;   // lit area\nSTACK     = 6.20;    // glass front -> back of the PCB\nCOMP      = 4.00;    // components behind the PCB\n\n// Two printed parts, both rigid:\n//   shell : the pill\n//   back  : flat lid, M2 screws` },
  { name: 'Oval', mesh: 'oval', text: 'Smaller and softer, with a hole to hang it from. The screws are gone: the lid clicks shut. It works, but it still looks like a gadget.',
    code: `SHAPE = "oval";      // [oval, triangle]\nHANG  = "hole";      // [none, hole, loop]\nCLOSE = "snap";      // [snap, screws]\n                     // snap = the lid clicks in,\n                     //        no screws` },
  { name: 'Stone', mesh: 'shell', lid: true, text: 'The outside becomes a broken block of marble from a small rock generator I wrote. I went through eight versions and kept stone number 4242.',
    code: `SEED = 4242;\nROCK = str("stl/rock/rock-", SEED, ".stl");\n\nmodule shell() difference() {\n  union() {\n    intersection() { rock(); front_of(Z_LID); }\n    ring();\n  }\n  cylinder(d = WIN_D, h = FRONT + 2);   // window\n  cylinder(r = SEAT_R, h = Z_LID);      // board, battery\n  usb_cut();\n  hole();                               // carabiner\n}` },
  { name: 'Inside', mesh: 'shell', lid: true, inside: true, text: 'Five layers and no screws: case, screen, board, battery and lid. The same model is ready to print, runs on the website and stars in the reels.',
    code: `else if (part == "exploded") {\n  color(STONE) shell();\n  dummies();            // screen, board, battery\n  color(STONE) translate([0, 0, 30]) lid();\n}` },
]
let step = 2, mode = 'wire', showStep = () => {}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/(\/\/.*)/g, '<b>$1</b>')
STEPS.forEach((s, i) => { el('button', { textContent: s.name }, $('steps')).onclick = () => setStep(i) })
function setStep(i) { step = i; const s = STEPS[i]; press($('steps'), $('steps').children[i]); $('stepText').textContent = s.text; $('stepCode').innerHTML = esc(s.code); document.querySelector('.open').hidden = !s.inside; if (s.inside && mode === 'wire') setMode('stone'); else showStep() }
function setMode(m) { mode = m; press($('mode'), $('mode').querySelector(`[data-m=${m}]`)); showStep() }
$('mode').onclick = (e) => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m) }
setStep(2)

scene3d($('process'), async (canvas) => {
  const { renderer, scene } = makeRenderer(canvas), camera = new THREE.PerspectiveCamera(26, 1, .05, 100), turn = new THREE.Group(); turn.scale.setScalar(MM); scene.add(turn)
  const mats = { wire: new THREE.MeshBasicMaterial({ color: 0x9db8dc, wireframe: true, transparent: true, opacity: .32 }), solid: new THREE.MeshStandardMaterial({ color: 0x5f86ad, roughness: .75, envMapIntensity: .5 }), stone: stone('white') }
  let layers = [], token = 0, open = 0, sway = 0, ry = -.6, rx = .12, drag = null
  const OFF = [-34, 2, 26, 46, 74]
  showStep = async () => {
    const id = ++token, s = STEPS[step], geos = await Promise.all([loadMesh(s.mesh), s.lid && loadMesh('lid')]); if (id !== token) return
    turn.clear(); const inner = new THREE.Group(), body = geos.map((g) => g && new THREE.Mesh(g, mats[mode]))
    if (s.inside) { const f = makeFace(); f.wear(look[0], look[2]); layers = [body[0], ...insides(f), body[1]]; layers.forEach((l) => { l.userData.z = l.position.z }) } else { layers = []; open = 0 }
    inner.add(...(s.inside ? layers : body.filter(Boolean)))
    if (s.lid) inner.position.copy(CENTER).negate(); else { geos[0].computeBoundingBox(); geos[0].boundingBox.getCenter(inner.position).negate() }
    if (s.inside !== turn.userData.inside) { ry = s.inside ? -1.05 : -.6; rx = .12; turn.userData.inside = s.inside }
    turn.userData.inner = inner; turn.userData.z = inner.position.z; turn.add(inner)
  }
  await showStep()
  canvas.onpointerdown = (e) => { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId) }
  canvas.onpointermove = (e) => { if (!drag) return; ry += (e.clientX - drag[0]) * .009; rx = Math.max(-.9, Math.min(.9, rx + (e.clientY - drag[1]) * .006)); drag = [e.clientX, e.clientY] }
  canvas.onpointerup = canvas.onpointercancel = () => { drag = null }
  return { renderer, scene, camera,
    fit(a) { const vh = Math.max(3 / .66, (a < 1 ? 3.75 : 3.1) / a); camera.position.set(0, a < 1 ? -.55 : -.12, vh / 2 / Math.tan(THREE.MathUtils.degToRad(13)) + .4) },
    tick(dt) {
      if (!drag && !still) ry += dt * (layers.length ? Math.cos(sway += dt * .5) * .12 : .22)
      if (layers.length) { open = ease(open, $('open').value / 100, 5, dt); layers.forEach((l, i) => { l.position.z = l.userData.z + OFF[i] * open }); turn.userData.inner.position.z = turn.userData.z - 20 * open }
      turn.rotation.set(rx, Math.PI + ry, 0)
    } }
})

/* ── StackD: the Bot from the kit, without React ── */
const FUR = [['#A9AEB6', 'Cat grey'], ['#04CA73', 'Green'], ['#1183FF', 'Blue'], ['#FE9903', 'Orange'], ['#01BCA7', 'Teal'], ['#FF329E', 'Pink']]; let fur = '#FF329E', shape = 'sphere', bot
FUR.forEach(([c, n]) => { const b = el('button', { title: n, ariaLabel: n }, $('furs')); b.style.setProperty('--c', c); b.setAttribute('aria-pressed', c === fur); b.onclick = () => { fur = c; press($('furs'), b); bot?.set({ color: c }); toast(`The Bot has ${n.toLowerCase()} fur now`, () => $('stackd').scrollIntoView()) } });
[['sphere', 'Ball'], ['pill', 'Pill'], ['drop', 'Drop'], ['clover', 'Clover'], ['dodeca', 'Rock']].forEach(([s, n]) => { const b = el('button', { textContent: n }, $('shape')); b.setAttribute('aria-pressed', s === shape); b.onclick = () => { shape = s; press($('shape'), b); bot?.set({ shape: s }) } })
{ const c = $('bot'); let started = false
  new IntersectionObserver(([e]) => { if (!e.isIntersecting || started) return; started = true
    const s = el('script', { src: '/brands/js/bots.js' }); s.onload = () => { try {
      bot = window.Bots.createBotFury(c, { shape, color: fur }); const fit = () => bot.resize(c.clientWidth, c.clientHeight, Math.min(devicePixelRatio, 1.5)); fit(); new ResizeObserver(fit).observe(c)
      addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) bot.look(e.clientX - r.left, e.clientY - r.top) }, { passive: true })
      c.onclick = (e) => { const r = c.getBoundingClientRect(); if (bot.hit(e.clientX - r.left, e.clientY - r.top)) bot.hop() }
      new IntersectionObserver(([v]) => bot.pause(!v.isIntersecting)).observe(c)
    } catch (err) { console.warn('Bot not available', err); c.style.display = 'none' } }; document.head.append(s) }, { rootMargin: '70% 0px' }).observe(c) }

/* ── Mundi: colours sampled from each planet's own portrait ── */
const WORLDS = [['Meadow', 'Train the bot to see', '#0d3224 #194e28 #559c34 #85be3b #b9df57'], ['Pond', 'Keep it learning through the night, on wind', '#0c3022 #27692d #529636 #83bb3e #b9de59'], ['Peak', 'Keep the servers cool with outside air', '#2f4a2a #6a831f #73725d #bda17b #974e3e'], ['Autumn', 'Find the break in the cable', '#4f160e #8b2005 #d1640a #6c5419 #ac957b'], ['Snow', 'Serve everyone, share the load', '#1a2520 #645d51 #89929f #c4d0de #e9e9dc'], ['Provence', 'Link the planets by laser', '#1e3024 #484e5e #745934 #ab8b3e #c4a350'], ['Costa Blanca', 'Power the next planet with sun', '#0e3225 #2d5e31 #2d6891 #90938f #d3d5c1'], ['Tuscany', 'Shrink a model until it fits the farm', '#1a2b1c #723e25 #a18a67 #baa273 #d7be85'], ['The valley', 'Remember answers with a cache', '#060a20 #1c254e #0d4822 #297025 #9f5623'], ['Iceland', 'Reuse the heat from the servers', '#223221 #47532e #596749 #51697b #acb8ad']]
WORLDS.forEach(([n], i) => { const b = el('button', { ariaLabel: n, title: n }, $('worlds')); el('img', { src: `/brands/img/world-${i + 1}.webp`, alt: '', loading: 'lazy', width: 520, height: 520 }, b); b.onclick = () => world(i) })
function world(i, first) {
  const [n, job, pal] = WORLDS[i], img = $('planet'), c = pal.split(' '); press($('worlds'), $('worlds').children[i]); $('pname').textContent = n; $('pjob').textContent = job
  document.querySelector('.mundi .stage').style.setProperty('--glow', c[2]); $('mundiPal').innerHTML = ''; c.forEach((h) => swatch(el('button', {}, $('mundiPal')), h))
  if (!first) { img.classList.add('out'); setTimeout(() => { img.src = `/brands/img/world-${i + 1}.webp`; img.alt = `Planet ${i + 1}, ${n}`; img.decode().catch(() => {}).then(() => img.classList.remove('out')) }, 230) }
}

/* ── swatches, reels, toast ── */
function swatch(b, h) { const [r, g, l] = [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)); b.style.setProperty('--c', h); b.style.setProperty('--t', r * .3 + g * .59 + l * .11 > 128 ? '#0b0b0a' : '#fff'); b.dataset.hex = h.toUpperCase(); b.ariaLabel = `Copy ${h}`; b.onclick = () => navigator.clipboard?.writeText(h.toUpperCase()).then(() => toast(`Copied ${h.toUpperCase()}`), () => {}) }
document.querySelectorAll('.swatches[data-copy] button').forEach((b) => swatch(b, b.style.getPropertyValue('--c').trim()))
world(0, true)
let hide; function toast(text, go) { const t = $('toast'); t.textContent = text + ' '; if (go) { const b = el('button', { textContent: 'See it' }, t); b.style.textDecoration = 'underline'; b.onclick = go } t.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => t.classList.remove('on'), 3200) }
const play = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => isIntersecting && !still ? v.play().catch(() => {}) : v.pause()), { threshold: .25 })
document.querySelectorAll('.reels').forEach((box) => box.dataset.reels.split(';').forEach((r) => { const [f, n, fit] = r.split('|'), fig = el('figure', {}, box), v = el('video', { src: `/ugc/videos/${f}.mp4`, poster: `/ugc/videos/${f}.jpg`, muted: true, loop: true, playsInline: true, preload: 'none', controls: still, className: fit || '' }, fig); v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); el('figcaption', { textContent: n }, fig); play.observe(v) }))
