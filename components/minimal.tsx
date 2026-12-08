'use client'

/**
 * Minimal layout (5 oct 2026). Open space, near-white paper, small thin
 * grotesk + mono for labels and numbers. References from Arnau:
 *   Menu       — Fuge: name, grey title, links; active link underlined.
 *   Hero       — Kseniia Fesan frame 1: centered title, scattered mono text.
 *   Work       — Rick Rubin quote: centered list, corner labels, no mockups.
 *   Popup      — Studio Unravel: small grey label/value block.
 *   Milestones — Aera: one horizontal row of dates.
 * Copy stays in copy.ts.
 */

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import {
  CASES,
  PROJECT_COLORS,
  type CaseStudy,
} from './copy'
import { PLATES, type Plate } from './design'
import { FLOWS, Showcase } from './showcase'

const CV = '/Arnau-Lopez-Selles-CV.pdf'

const LINKS = [
  { id: 'profile', label: 'Profile' },
  { id: 'work', label: 'Work' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'contact', label: 'Contact' },
]

const ext = (href: string) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}

/* ── Menu ─────────────────────────────────────────────────────────────── */

export function Menu() {
  const [active, setActive] = useState<string>('')
  // Transparent over the cover, so its blur is never cut by a white band; paper once you scroll
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.6)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled ? 'bg-paper/85 backdrop-blur-[2px]' : 'bg-transparent'}`}>
      <div className="frame grid grid-cols-3 py-5 text-[12px] leading-[1.45] md:grid-cols-6">
        <a href="#top" className="flex items-center gap-2 pl-2 text-ink">
          <Image src="/logo.png" alt="" width={16} height={16} className="h-4 w-4" />
          Arnau Lopez.
        </a>
        <p className="hidden pl-2 text-fg-faint md:block">
          Product Designer
          <br />
          I design and build AI products
        </p>
        <nav className="col-span-2 flex justify-end gap-4 pr-2 sm:gap-5 md:col-span-4">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`transition-colors hover:text-ink ${l.id === 'milestones' || l.id === 'about' ? 'hidden sm:inline' : ''} ${active === l.id ? 'text-ink underline decoration-1 underline-offset-[6px]' : 'text-fg-muted'}`}
            >
              {l.label}
            </a>
          ))}
          <a href={CV} className="text-fg-muted transition-colors hover:text-ink">
            CV
          </a>
        </nav>
      </div>
    </header>
  )
}

/* ── Hero ─────────────────────────────────────────────────────────────── */
/* WAVE record sleeve: letters spread over the grid, rows stepping like A A A A / B B B B.
   Each row sits at its own depth; the plane tilts a little with the mouse, so the type
   reads as a 3D space. No motion when the user asks for reduced motion. */

/* ── Portrait ─────────────────────────────────────────────────────────── */

/* ── Quote ────────────────────────────────────────────────────────────── */
/* From his Y Combinator co-founder matching profile (10 nov 2026). Between the work and the timeline. */

/* ── Work ─────────────────────────────────────────────────────────────── */
/* List: Vincent S portfolio. [ 0n ] label | content | [ meta ] columns on light paper,
   a small picture top-right that follows the project under the cursor.
   Card: design (mockups), engineering and data together, in the same columns. */

/** Spreads the letters of a text over the full width of its box. */
const platesOf = (c: CaseStudy) => PLATES.filter((p) => p.project === c.name)
const n2 = (i: number) => String(i + 1).padStart(2, '0')

export type CardNav = { pos: number; total: number; year?: string; prev?: { slug: string; name: string }; next?: { slug: string; name: string } }

/**
 * A project's card (redesign 5 dec 2026): a full-screen sheet in the same system as the index. Mono caps rows at the
 * top and bottom (like every frame), the name big on its highlighter band, the tagline in serif italic, a grey facts
 * box like the index's summary, the pictures, then numbered sections in readable type. Previous / next at the foot.
 */
export function ProjectCard({ caso, onClose, nav, onGo }: { caso: CaseStudy; onClose: () => void; nav?: CardNav; onGo?: (slug: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  /** The mockup shown large in the centre; Escape closes it first, then the card. */
  const [zoom, setZoom] = useState<Plate | null>(null)

  useEffect(() => {
    ref.current?.focus()
    ref.current?.scrollTo(0, 0)
  }, [caso.slug])

  // The page under the sheet doesn't scroll while it's open
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoom) setZoom(null)
        else onClose()
      }
      if (zoom || !onGo) return
      if (e.key === 'ArrowRight' && nav?.next) onGo(nav.next.slug)
      if (e.key === 'ArrowLeft' && nav?.prev) onGo(nav.prev.slug)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onGo, nav, zoom])

  const plates = platesOf(caso)
  const color = PROJECT_COLORS[caso.slug]
  const blocks: { label: string; body: React.ReactNode }[] = [
    { label: 'What', body: <p>{caso.blurb}</p> },
    { label: 'Why', body: <p>{caso.why}</p> },
    ...(caso.team ? [{ label: 'Team', body: <p>{caso.team}</p> }] : []),
    ...(caso.usedBy ? [{ label: 'Used by', body: <p>{caso.usedBy}</p> }] : []),
    {
      label: 'Engineering',
      body: (
        <>
          <p>{caso.built}</p>
          <ol className="pcard-decisions">
            {caso.decisions.slice(0, 3).map((d) => (
              <li key={d.title}>
                <b>{d.title.replace(/\.$/, '')}.</b> {d.detail}
              </li>
            ))}
          </ol>
        </>
      ),
    },
    ...(caso.data?.length
      ? [
          {
            label: 'Data',
            body: (
              <ul className="pcard-data">
                {caso.data.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
  ]

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={caso.name}
      tabIndex={-1}
      className="pcard"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}>
      <div className="pcard-sheet frame">
        <div className="paths-top pcard-top">
          <p>
            INDEX <span className="pcard-dim">/ {caso.index}</span>
          </p>
          <button type="button" onClick={onClose} className="pcard-close">
            CLOSE <span className="pcard-dim">· ESC</span>
          </button>
        </div>

        <header className="pcard-head">
          <div>
            <h2 className="pindex-name pcard-name" style={color ? ({ '--dot': color.band } as React.CSSProperties) : undefined}>
              {caso.name.toUpperCase()}
            </h2>
            <p className="pcard-tagline">{caso.tagline}</p>
            {caso.link && (
              <a href={caso.link} {...ext(caso.link)} className="pcard-link">
                {(caso.linkLabel ?? 'Open').toUpperCase()} ↗
              </a>
            )}
          </div>
          <dl className="pindex-box pcard-facts">
            <div>
              <dt>Role</dt>
              <dd>{caso.role}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{caso.status.text}</dd>
            </div>
            {nav?.year && (
              <div>
                <dt>Year</dt>
                <dd>{nav.year}</dd>
              </div>
            )}
            <div>
              <dt>Stack</dt>
              <dd className="pcard-stack">
                {caso.stack.slice(0, 6).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </dd>
            </div>
          </dl>
        </header>

        <div className="pcard-media">
          {FLOWS[caso.slug] ? null : caso.image ? (
            <Image src={caso.image.src} alt={caso.image.alt} width={caso.image.w} height={caso.image.h} sizes="(min-width: 1200px) 1100px, 92vw" className="h-auto w-full" />
          ) : null}
          <Showcase slug={caso.slug} name={caso.name} plates={plates} onZoom={setZoom} />
          {caso.video && (
            <div className="mt-8 aspect-video w-full bg-card">
              <iframe src={caso.video} title={`${caso.name} demo video`} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen className="h-full w-full border-0" />
            </div>
          )}
        </div>

        <div className="pcard-blocks">
          {blocks.map((b, i) => (
            <section key={b.label} className="pcard-block">
              <h3>
                <span>{n2(i)}</span> {b.label.toUpperCase()}
              </h3>
              <div className="pcard-body">{b.body}</div>
            </section>
          ))}
        </div>

        <div className="paths-foot pcard-foot">
          {nav?.prev && onGo ? (
            <button type="button" onClick={() => onGo(nav.prev!.slug)}>
              ← {nav.prev.name.toUpperCase()}
            </button>
          ) : (
            <span />
          )}
          <p>
            <b>PROJECT</b> {nav ? `${String(nav.pos).padStart(2, '0')}/${String(nav.total).padStart(2, '0')}` : caso.index}
          </p>
          {nav?.next && onGo ? (
            <button type="button" onClick={() => onGo(nav.next!.slug)}>
              {nav.next.name.toUpperCase()} →
            </button>
          ) : (
            <span />
          )}
        </div>
      </div>

      {zoom && (
        <div
          className="fixed inset-0 z-[60] flex cursor-zoom-out flex-col items-center justify-center gap-3 bg-paper/95 p-6"
          onClick={(e) => {
            e.stopPropagation()
            setZoom(null)
          }}>
          <Image src={zoom.src} alt={`${caso.name}: ${zoom.caption}`} width={zoom.w} height={zoom.h} sizes="90vw" className="h-auto max-h-[82vh] w-auto max-w-[min(1400px,92vw)]" />
          <p className="paths-foot w-full max-w-[min(1400px,92vw)]">
            <span>
              {caso.name.toUpperCase()} · {zoom.caption.toUpperCase()}
            </span>
            <span>CLOSE</span>
          </p>
        </div>
      )}
    </div>
  )
}

/* ── Milestones ───────────────────────────────────────────────────────── */

/* ── About: skills, education, credentials ────────────────────────────── */

/* ── Contact ──────────────────────────────────────────────────────────── */
