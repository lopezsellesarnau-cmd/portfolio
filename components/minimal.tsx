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
import { useEffect, useState } from 'react'

const CV = '/Arnau-Lopez-Selles-CV.pdf'

const LINKS = [
  { id: 'profile', label: 'Profile' },
  { id: 'work', label: 'Work' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'contact', label: 'Contact' },
]

/* ── Menu ─────────────────────────────────────────────────────────────── */

export function Menu() {
  const [active, setActive] = useState<string>('')
  // Transparent over the cover, so its blur is never cut by a white band; paper once you scroll
  const [scrolled, setScrolled] = useState(false)
  // The work section is a grey table: the bar takes its colour while it's over it
  const [onGrey, setOnGrey] = useState(false)
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.6)
      const work = document.getElementById('work')?.getBoundingClientRect()
      setOnGrey(!!work && work.top <= 40 && work.bottom > 40)
    }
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
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${onGrey ? 'bg-[#e4e4e2]/95' : scrolled ? 'bg-paper/85 backdrop-blur-[2px]' : 'bg-transparent'}`}>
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

/* ── Milestones ───────────────────────────────────────────────────────── */

/* ── About: skills, education, credentials ────────────────────────────── */

/* ── Contact ──────────────────────────────────────────────────────────── */
