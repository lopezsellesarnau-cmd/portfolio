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

/** The small framed picture: first mockup of the project, or its name when there is none yet. */
function Thumb({ caso }: { caso: CaseStudy }) {
  const plate = platesOf(caso)[0]
  return (
    <div className="relative aspect-[1600/1142] w-[150px] overflow-hidden bg-card md:w-[200px]">
      {plate ? (
        <Image key={plate.src} src={plate.src} alt={`${caso.name}: ${plate.caption}`} fill sizes="200px" className="object-cover" />
      ) : (
        <span className="absolute inset-0 grid place-items-center text-fg-faint">
          [ {caso.index} ] {caso.name}
        </span>
      )}
    </div>
  )
}

function Block({ n, label, children, meta }: { n: number; label: string; children: React.ReactNode; meta?: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-x-4 md:grid-cols-[1fr_2fr_1fr]">
      <p className="text-ink">
        [ {n2(n)} ] {label}
      </p>
      <div className="max-w-[64ch] normal-case">{children}</div>
      {meta && <div className="col-start-2 mt-2 md:col-start-3 md:mt-0">{meta}</div>}
    </div>
  )
}

export function ProjectCard({ caso, onClose }: { caso: CaseStudy; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  /** The mockup shown large in the centre; Escape closes it first, then the card. */
  const [zoom, setZoom] = useState<Plate | null>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (zoom) setZoom(null)
      else onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, zoom])

  const plates = platesOf(caso)
  const blocks: { label: string; body: React.ReactNode; meta?: React.ReactNode }[] = [
    { label: 'What', body: caso.blurb, meta: `[ ${caso.status.text} ]` },
    { label: 'Why', body: caso.why },
    ...(caso.team ? [{ label: 'Team', body: caso.team }] : []),
    ...(caso.usedBy ? [{ label: 'Used by', body: caso.usedBy }] : []),
    {
      label: 'Engineering',
      body: (
        <div className="space-y-3">
          <p>{caso.built}</p>
          <ul className="space-y-3">
            {caso.decisions.slice(0, 3).map((d) => (
              <li key={d.title}>
                <span className="text-ink">{d.title.replace(/\.$/, '')}.</span>{' '}
                <span className="text-fg-muted">{d.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
      meta: (
        <ul className="uppercase">
          {caso.stack.slice(0, 6).map((s) => (
            <li key={s}>[ {s} ]</li>
          ))}
        </ul>
      ),
    },
    ...(caso.data?.length
      ? [
          {
            label: 'Data',
            body: (
              <ul className="space-y-3">
                {caso.data.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
    ...(caso.link
      ? [
          {
            label: 'Link',
            body: (
              <a href={caso.link} {...ext(caso.link)} className="underline decoration-fg-ghost underline-offset-2 hover:text-accent">
                ↗ {caso.linkLabel ?? 'Open'}
              </a>
            ),
          },
        ]
      : []),
  ]

  const big = caso.image?.size === 'large'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/10 px-4" onClick={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={caso.name}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[88vh] w-[min(1100px,100%)] overflow-y-auto bg-paper px-5 py-5 text-[11px] leading-[1.45] text-fg-muted shadow-[0_0_0_1px_rgba(20,19,16,0.08)] outline-none md:px-6"
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-ink">
              [ {caso.index} ] {caso.name}
            </p>
            <p>{caso.role}</p>
            <p className="mt-6 max-w-[32ch]">{caso.tagline}</p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <button type="button" onClick={onClose} aria-label="Close" className="text-fg-faint transition-colors hover:text-ink">
              [ Close ]
            </button>
            {FLOWS[caso.slug] ? null : caso.image ? (
              <Image
                src={caso.image.src}
                alt={caso.image.alt}
                width={caso.image.w}
                height={caso.image.h}
                sizes={big ? '(min-width: 1100px) 640px, 60vw' : '200px'}
                className={`h-auto ${big ? 'w-[min(640px,60vw)]' : 'w-[150px] md:w-[200px]'}`}
              />
            ) : (
              <Thumb caso={caso} />
            )}
          </div>
        </div>

        <Showcase slug={caso.slug} name={caso.name} plates={plates} onZoom={setZoom} />

        {caso.video && (
          <div className="mt-8 aspect-video w-full bg-card">
            <iframe
              src={caso.video}
              title={`${caso.name} demo video`}
              loading="lazy"
              allow="encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        )}

        <div className="mt-20 space-y-10 md:mt-28">
          {blocks.map((b, i) => (
            <Block key={b.label} n={i} label={b.label} meta={b.meta}>
              {b.body}
            </Block>
          ))}
        </div>
      </div>

      {zoom && (
        <div
          className="fixed inset-0 z-[60] flex cursor-zoom-out flex-col items-center justify-center gap-3 bg-paper/95 p-6"
          onClick={(e) => {
            e.stopPropagation()
            setZoom(null)
          }}
        >
          <Image
            src={zoom.src}
            alt={`${caso.name}: ${zoom.caption}`}
            width={zoom.w}
            height={zoom.h}
            sizes="90vw"
            className="h-auto max-h-[82vh] w-auto max-w-[min(1400px,92vw)]"
          />
          <p className="flex w-full max-w-[min(1400px,92vw)] justify-between text-[11px] text-fg-dim">
            <span>
              [ {caso.index} ] {caso.name} · {zoom.caption}
            </span>
            <span>[ Close ]</span>
          </p>
        </div>
      )}
    </div>
  )
}

/* ── Milestones ───────────────────────────────────────────────────────── */

/* ── About: skills, education, credentials ────────────────────────────── */

/* ── Contact ──────────────────────────────────────────────────────────── */
