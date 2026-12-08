'use client'

/**
 * The index (redesign 27 nov 2026, step 3; plan in the vault: Portfolio/08-rediseno-indice-plan). Since 8 dec 2026 a
 * grid of outlined cards with big numbers and black-and-white pictures between them.
 * Reference: MatBurbano's list. Year · NAME in wide caps on its own highlighter band · nomenclature in italics ·
 * stars on the right. Hilo and StackD first and bigger; the minor projects grey, with no band. A summary box with the
 * star legend beside it. Pressing a row opens the project's card (with its mockups), as before.
 * Every star and number must be true; change them when a project changes.
 */

import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type React from 'react'

import { CASES, PROJECT_COLORS } from './copy'
import { coverOf } from './media'
import { ProjectCard } from './project-sheet'

type Entry = { slug: string; year: string; nomenclature: string; stars: 1 | 2 | 3; featured?: boolean }

// Order of the index: the main projects first
const ENTRIES: Entry[] = [
  { slug: 'hilo', year: '2026', nomenclature: 'Family care app · Cofounder & CTO', stars: 3, featured: true },
  { slug: 'stackd', year: '2026', nomenclature: 'UI component store · Founder', stars: 3, featured: true },
  { slug: 'aithority', year: '2026', nomenclature: 'EU AI Act compliance SaaS · Cofounder', stars: 2 },
  { slug: 'kiblo', year: '2026', nomenclature: 'Pet-food iOS app · Founder', stars: 3 },
  { slug: 'casa', year: '2026', nomenclature: 'Hackathon · agents for rentals · team of three', stars: 1 },
  { slug: 'f1-strategy-agent', year: '2026', nomenclature: 'Race strategy with machine learning · open source', stars: 2 },
  { slug: 'dross', year: '2026', nomenclature: 'Mac app · contract drift between frontend and backend', stars: 2 },
  { slug: 'ukraine-war-tracker', year: '2026', nomenclature: 'Data tracker · updated daily', stars: 3 },
]

const LEGEND = [
  { stars: 3, label: 'Live in public' },
  { stars: 2, label: 'Shipped, or in App Store review' },
  { stars: 1, label: 'Hackathon' },
] as const

const starText = (n: number) => '*'.repeat(n)

/**
 * The grid, four cells a row (reference: a course "programme" sheet). A picture sits beside or under its own card,
 * empty cells keep it open. On a phone (two columns) the empty cells drop out.
 */
// `m`: the place on a phone, so every picture lands beside its own card (0 = not on a phone)
type Cell = { kind: 'card' | 'pic'; slug: string; m: number } | { kind: 'empty' }
const card = (slug: string, m: number): Cell => ({ kind: 'card', slug, m })
const pic = (slug: string, m: number): Cell => ({ kind: 'pic', slug, m })
const EMPTY: Cell = { kind: 'empty' }
const LAYOUT: Cell[] = [
  card('hilo', 1), pic('hilo', 2), EMPTY, card('stackd', 4),
  EMPTY, card('aithority', 5), card('kiblo', 6), pic('stackd', 3),
  card('casa', 7), EMPTY, pic('kiblo', 0), card('f1-strategy-agent', 9),
  pic('casa', 8), card('dross', 10), EMPTY, card('ukraine-war-tracker', 11),
]

export function ProjectIndex() {
  const [openSlug, setOpenSlug] = useState<string | null>(null)

  const close = useCallback(() => {
    setOpenSlug(null)
    if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search)
  }, [])

  // A link like /#hilo opens that project
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1)
      if (CASES.some((c) => c.slug === h)) setOpenSlug(h)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const open = openSlug ? CASES.find((c) => c.slug === openSlug) ?? null : null
  const count = (n: number) => ENTRIES.filter((e) => e.stars === n).length
  const cofounded = ENTRIES.filter((e) => e.nomenclature.includes('Cofounder')).length
  // Previous / next in the order of the index, for the card's foot
  const shown = ENTRIES.filter((e) => CASES.some((c) => c.slug === e.slug))
  const nav = (slug: string) => {
    const i = shown.findIndex((e) => e.slug === slug)
    const at = (j: number) => {
      const e = shown[j]
      const c = e && CASES.find((x) => x.slug === e.slug)
      return c ? { slug: c.slug, name: c.name } : undefined
    }
    return { pos: i + 1, total: shown.length, year: shown[i]?.year, prev: at(i - 1), next: at(i + 1) }
  }

  const openIt = (slug: string) => (ev: React.MouseEvent) => {
    ev.preventDefault()
    setOpenSlug(slug)
    history.replaceState(null, '', `#${slug}`)
  }

  return (
    <section id="work" aria-label="Work" className="pindex frame">
      <div className="paths-top">
        <p>INDEX</p>
        <p className="pindex-hint">PRESS A PROJECT TO OPEN IT</p>
      </div>

      <h2 className="wgrid-title">Work</h2>

      {/* A programme of cards: outlined cards with a big number, pictures and empty cells between them */}
      <div className="wgrid">
        {LAYOUT.map((cell, i) => {
          if (cell.kind === 'empty') return <div key={`e${i}`} className="wgrid-empty" aria-hidden />
          const k = ENTRIES.findIndex((e) => e.slug === cell.slug)
          const e = ENTRIES[k]
          const c = CASES.find((x) => x.slug === cell.slug)
          if (!e || !c) return null
          if (cell.kind === 'pic') {
            const cover = coverOf(e.slug)
            return (
              <a key={`p${e.slug}`} href={`#${e.slug}`} onClick={openIt(e.slug)} className={`wgrid-pic ${cell.m ? '' : 'is-wide-only'}`} style={{ '--m': cell.m } as React.CSSProperties} aria-label={`Open ${c.name}`}>
                <img src={cover.src} alt="" loading="lazy" style={{ objectPosition: cover.pos }} />
              </a>
            )
          }
          const color = PROJECT_COLORS[e.slug]
          return (
            <a key={e.slug} href={`#${e.slug}`} onClick={openIt(e.slug)} className={`wgrid-card ${color ? '' : 'is-minor'}`} style={{ '--m': cell.m } as React.CSSProperties}>
              <h3>
                {color && <span className="ps-dot" style={{ background: color.band }} aria-hidden />}
                {c.name}
              </h3>
              <p>{e.nomenclature}</p>
              <span className="wgrid-meta" aria-label={LEGEND.find((l) => l.stars === e.stars)?.label}>
                {e.year}
                <br />
                {starText(e.stars)}
              </span>
              <span className="wgrid-num">{String(k + 1).padStart(2, '0')}</span>
            </a>
          )
        })}
      </div>

      <p className="wgrid-legend">
        {LEGEND.map((l) => (
          <span key={l.stars}>
            {starText(l.stars)} {l.label} ({count(l.stars)})
          </span>
        ))}
        <span>
          {cofounded} cofounded (Hilo, Aithority)
        </span>
      </p>

      <div className="paths-foot">
        <p>
          <b>WORK</b> 03/05
        </p>
        <p>HILO AND STACKD FIRST</p>
      </div>

      {open &&
        createPortal(
          <ProjectCard
            caso={open}
            onClose={close}
            nav={nav(open.slug)}
            onGo={(slug) => {
              setOpenSlug(slug)
              history.replaceState(null, '', `#${slug}`)
            }}
          />,
          document.body,
        )}
    </section>
  )
}
