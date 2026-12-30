// Builds the home page (template + the brand sections of /brands, so they live in one place only)
// and the long page of each project (/work/<name>/) from src/content/works/*.md.
// node scripts/make-home.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const at = (p) => new URL('../' + p, import.meta.url), brands = readFileSync(at('public/brands/index.html'), 'utf8')
const HOME = '/'
const FACTS = {
  staky: ['Founder: brand, 3D, web, video', 'OpenSCAD, three.js, Next.js, Supabase', 'Prototype, waitlist open'],
  stackd: ['Founder, design engineer', 'React, TypeScript, Tailwind, Figma plugins, MCP', 'Live'],
  hilo: ['Design and development', 'Expo, React Native, TypeScript, Supabase, Claude API', 'Live on the App Store'],
  mundi: ['Game design, 3D, code', 'three.js, JavaScript, Swift, Blender', 'In TestFlight'],
}
const facts = (id) => `<dl class="facts"><div><dt>My part</dt><dd>${FACTS[id][0]}</dd></div><div><dt>Built with</dt><dd>${FACTS[id][1]}</dd></div><div><dt>Status</dt><dd>${FACTS[id][2]}</dd></div></dl>\n    <a class="story" href="/work/${id}/">Read the full story</a>`
let html = readFileSync(at('scripts/home.template.html'), 'utf8')
for (const id of ['staky', 'stackd', 'mundi']) {
  const m = brands.match(new RegExp(`<section class="brand ${id}"[\\s\\S]*?\\n</section>`)); if (!m) throw new Error('No section ' + id)
  html = html.replace(`<!-- @${id} -->`, () => m[0])
}
for (const id in FACTS) {   // the facts go right under each brand's introduction
  const from = html.indexOf(`<section class="brand ${id}"`), say = html.indexOf('<div class="say">', from), end = html.indexOf('</p></div>', say) + 10
  if (from < 0 || say < 0 || end < 10) throw new Error('No introduction ' + id)
  html = html.slice(0, end) + '\n    ' + facts(id) + html.slice(end)
}
writeFileSync(at('index.html'), html); console.log('index.html', html.length)

/* ── long project pages ── */
const ORDER = ['staky', 'stackd', 'hilo', 'mundi', 'f1', 'casa', 'aithority', 'ukraine'], esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const film = (src, cls = '') => { const jpg = src.replace(/\.mp4$/, '.jpg'); return `<video${cls && ` class="${cls}"`} src="${src}"${existsSync(at('public' + jpg)) ? ` poster="${jpg}"` : ''} muted loop playsinline preload="none"></video>` }
const docs = Object.fromEntries(ORDER.map((id) => { const [, head, body] = readFileSync(at(`src/content/works/${id}.md`), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/); return [id, { ...Object.fromEntries(head.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()])), body: body.trim() }] }))
const blocks = (t) => t.trim().split(/\n\s*\n|\n(?=### )/).map((b) => { b = b.trim(); if (b.startsWith('<')) return b.replace(/<video src="([^"]+)"><\/video>/g, (_, s) => film(s)); if (b.startsWith('### ')) { const [h, ...p] = b.slice(4).split('\n'); return `<h3>${esc(h)}</h3>` + (p.length ? `<p>${esc(p.join(' '))}</p>` : '') } return `<p>${esc(b.replace(/\n/g, ' '))}</p>` }).join('\n')
ORDER.forEach((id, i) => {
  const d = docs[id], next = ORDER[(i + 1) % ORDER.length], [intro, ...parts] = d.body.split(/^## /m), first = intro.trim()
  const cover = d.video ? `<video class="cover" src="${d.video}" poster="${d.poster}" controls playsinline preload="none"></video>` : d.banner.endsWith('.mp4') ? film(d.banner, 'cover') : `<img class="cover${id === 'mundi' ? ' whole' : ''}" src="${d.banner}" alt="${esc(d.title)}">`
  const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.title)} · Arnau Lopez</title>
<meta name="description" content="${esc(d.tagline)}">
<link rel="icon" href="/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/brands/style.css"><link rel="stylesheet" href="/home/home.css">
</head>
<body class="case">
<header class="top up"><a href="${HOME}">Arnau Lopez</a><nav><a href="${HOME}#work">Work</a><a href="/ugc/">Videos</a><a href="/cv.pdf">CV</a><a href="${HOME}#contact">Contact</a></nav></header>
<main>
<h1>${esc(d.title)}</h1>
<p class="lead">${esc(d.tagline)}</p>
<dl class="facts"><div><dt>My part</dt><dd>${esc(d.role)}</dd></div><div><dt>Built with</dt><dd>${esc(d.stack.replace(/^\[|\]$/g, ''))}</dd></div><div><dt>Status</dt><dd>${esc(d.status)}</dd></div></dl>
${cover}
<section><h2>In short</h2><div class="text">${blocks(first)}${d.link ? `\n<a class="go" href="${d.link}">${esc(d.linkLabel)}</a>` : ''}</div></section>
${parts.map((p) => { const n = p.indexOf('\n'); return `<section><h2>${esc(p.slice(0, n).trim())}</h2><div class="text">${blocks(p.slice(n))}</div></section>` }).join('\n')}
</main>
<a class="next" href="/work/${next}/"><b>${esc(docs[next].title)}</b><span>Next project</span></a>
<script>
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: .25 })
document.querySelectorAll('video[loop]').forEach((v) => { if (still) v.controls = true; else io.observe(v) })
</script>
</body>
</html>
`
  mkdirSync(at(`public/work/${id}/`), { recursive: true }); writeFileSync(at(`public/work/${id}/index.html`), page)
})
console.log('public/work/', ORDER.length, 'pages')
