'use client'

/**
 * The index (redesign 27 nov 2026, step 3; plan in the vault: Portfolio/08-rediseno-indice-plan).
 * Reference: MatBurbano's list. Year · NAME in wide caps on its own highlighter band · nomenclature in italics ·
 * stars on the right. Hilo and StackD first and bigger; the minor projects grey, with no band. A summary box with the
 * star legend beside it. Pressing a row opens the project's card (with its mockups), as before.
 * Every star and number must be true; change them when a project changes.
 */

import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type React from 'react'

import { CASES, PROJECT_COLORS } from './copy'
import { ProjectCard } from './minimal'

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

  return (
    <section id="work" aria-label="Work" className="pindex frame">
      <div className="paths-top">
        <p>INDEX</p>
        <p className="pindex-hint">PRESS A PROJECT TO OPEN IT</p>
      </div>

      <div className="pindex-body">
        <ol className="pindex-list">
          {ENTRIES.map((e) => {
            const c = CASES.find((x) => x.slug === e.slug)
            if (!c) return null
            const color = PROJECT_COLORS[e.slug]
            return (
              <li key={e.slug} className={`${e.featured ? 'is-featured' : ''} ${color ? '' : 'is-minor'}`}>
                <a
                  href={`#${e.slug}`}
                  onClick={(ev) => {
                    ev.preventDefault()
                    setOpenSlug(e.slug)
                    history.replaceState(null, '', `#${e.slug}`)
                  }}>
                  <span className="pindex-year">{e.year}</span>
                  <span className="pindex-main">
                    <span
                      className="pindex-name"
                      style={color ? ({ '--dot': color.band } as React.CSSProperties) : undefined}>
                      {c.name.toUpperCase()}
                    </span>
                    <i>{e.nomenclature}</i>
                  </span>
                  <span className="pindex-stars" aria-label={LEGEND.find((l) => l.stars === e.stars)?.label}>
                    {starText(e.stars)}
                  </span>
                </a>
              </li>
            )
          })}
        </ol>

        {/* The whole story in five seconds */}
        <aside className="pindex-box">
          <p>
            <span>{ENTRIES.length}</span> <b>projects in 2026</b>
          </p>
          {LEGEND.map((l) => (
            <p key={l.stars}>
              <span>{count(l.stars)}</span> <i>{l.label}</i>
              <em>{starText(l.stars)}</em>
            </p>
          ))}
          <p className="pindex-box-gap">
            <span>{cofounded}</span> <i>Cofounded (Hilo, Aithority)</i>
          </p>
        </aside>
      </div>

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
