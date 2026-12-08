'use client'

/**
 * A project's page (8 dec 2026): sheets on a grey table, like a printed portfolio. References from Arnau:
 *   Cover     — "Accent": the name huge and blurred, one small picture in the middle, file labels, a bold caption.
 *   Overview  — template.systems: PROJECT / ROLE, OVERVIEW, SCOPE OF WORK in three columns, then a small and a big picture.
 *   Decisions — Julia Ossibo's mood sheet: one picture full bleed, the decisions scattered over it in small mono.
 *   Links     — template.systems' black "03. LINKS" slab, with previous / next.
 * Copy stays in copy.ts; pictures come from media.ts.
 */

import { useEffect, useRef } from 'react'
import type React from 'react'

import { PROJECT_COLORS, SCOPE, type CaseStudy } from './copy'
import { coverOf, picturesOf, type Pic } from './media'

export type CardNav = { pos: number; total: number; year?: string; prev?: { slug: string; name: string }; next?: { slug: string; name: string } }

const CV = '/Arnau-Lopez-Selles-CV.pdf'
const n2 = (i: number) => String(i).padStart(2, '0')
const ext = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})

// Where the decisions land on the mood sheet (left %, top %), away from the four fixed texts
const SPOTS = [
  [24, 27],
  [41, 35],
  [62, 22],
  [76, 31],
  [14, 63],
  [31, 71],
  [12, 79],
  [36, 86],
]

function Picture({ pic, name, className = '' }: { pic: Pic; name: string; className?: string }) {
  return (
    <figure className={`ps-pic ${className}`}>
      <img src={pic.src} width={pic.w} height={pic.h} alt={`${name}: ${pic.title}`} loading="lazy" />
      <figcaption>{pic.title}</figcaption>
    </figure>
  )
}

export function ProjectCard({ caso, onClose, nav, onGo }: { caso: CaseStudy; onClose: () => void; nav?: CardNav; onGo?: (slug: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    ref.current?.focus()
    ref.current?.scrollTo(0, 0)
  }, [caso.slug])

  // The page under the sheets doesn't scroll while they're open
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (!onGo) return
      if (e.key === 'ArrowRight' && nav?.next) onGo(nav.next.slug)
      if (e.key === 'ArrowLeft' && nav?.prev) onGo(nav.prev.slug)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onGo, nav])

  const pics = picturesOf(caso.slug)
  const cover = coverOf(caso.slug)
  const color = PROJECT_COLORS[caso.slug]
  const scope = SCOPE[caso.slug] ?? caso.stack
  const file = `${caso.name.toUpperCase().replace(/\s+/g, '_')}.JPG`
  const num = nav ? n2(nav.pos) : caso.index
  const year = nav?.year ?? '2026'
  const mood = pics[pics.length - 1]
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    ref.current?.querySelector(`#ps-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={caso.name}
      tabIndex={-1}
      className="psheet"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}>
      <div className="psheet-bar frame">
        <p>
          INDEX <span className="pcard-dim">/ {num}</span>
        </p>
        <button type="button" onClick={onClose} className="pcard-close">
          CLOSE <span className="pcard-dim">· ESC</span>
        </button>
      </div>

      <div className="psheet-stack frame">
        {/* 01 · Cover: the name huge and out of focus, one picture sharp in front of it */}
        <section className="ps-sheet ps-cover" aria-label={`${caso.name}: cover`}>
          <p className="ps-blur" aria-hidden style={{ '--len': caso.name.length + 1 } as React.CSSProperties}>
            {caso.name}.
          </p>
          <div className="ps-cover-notes">
            <p>
              {caso.role}.
              <br />
              {year}.
            </p>
            <p>
              {caso.status.text}.
              <br />
              {caso.stack.slice(0, 3).join(', ')}.
            </p>
          </div>
          <div className="ps-files" aria-hidden>
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i}>{file}</span>
            ))}
          </div>
          <img className="ps-cover-pic" src={cover.src} alt="" style={{ objectPosition: cover.pos }} />
          <h2 className="ps-cover-title">
            {color && <span className="ps-dot" style={{ background: color.band }} aria-hidden />}
            {caso.tagline}
          </h2>
          <nav className="ps-cover-nav">
            <a href="#ps-overview" onClick={go('overview')}>
              {caso.name.toUpperCase()}
            </a>
            <span>
              <a href="#ps-overview" onClick={go('overview')}>
                OVERVIEW
              </a>
              <a href="#ps-decisions" onClick={go('decisions')}>
                DECISIONS
              </a>
              <a href="#ps-engineering" onClick={go('engineering')}>
                ENGINEERING
              </a>
            </span>
            {caso.link ? (
              <a href={caso.link} {...ext(caso.link)}>
                {(caso.linkLabel ?? 'Open').toUpperCase()} ↗
              </a>
            ) : (
              <span />
            )}
          </nav>
        </section>

        {/* 02 · Overview: name and role, what it is, the scope of work; then a small and a big picture */}
        <section id="ps-overview" className="ps-sheet ps-over">
          <div className="ps-head">
            <h3 className="ps-big">
              PROJECT {caso.name.toUpperCase()}
              <br />
              ROLE {caso.role.toUpperCase()}
            </h3>
            <div>
              <h4>OVERVIEW</h4>
              <p>{caso.blurb}</p>
            </div>
            <div>
              <h4>SCOPE OF WORK</h4>
              <ul>
                {scope.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
          {pics.length > 1 ? (
            <div className="ps-pair">
              <Picture pic={pics[1]} name={caso.name} className="is-small" />
              <Picture pic={pics[0]} name={caso.name} className="is-big" />
            </div>
          ) : pics[0] ? (
            <div className="ps-pair is-one">
              <Picture pic={pics[0]} name={caso.name} className="is-big" />
            </div>
          ) : null}
        </section>

        {/* 03 · More pictures, the other way round */}
        {pics.length > 2 && (
          <section className="ps-sheet ps-more">
            <div className="ps-pair is-flip">
              <Picture pic={pics[2]} name={caso.name} className="is-big" />
              {pics[3] && <Picture pic={pics[3]} name={caso.name} className="is-small" />}
            </div>
          </section>
        )}

        {caso.video && (
          <section className="ps-sheet ps-video">
            <div className="aspect-video w-full bg-card">
              <iframe src={caso.video} title={`${caso.name} demo video`} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen className="h-full w-full border-0" />
            </div>
          </section>
        )}

        {/* 04 · Decisions: one picture full bleed, the decisions scattered over it */}
        <section id="ps-decisions" className="ps-sheet ps-mood">
          {mood && (
            <img className="ps-mood-bg" src={mood.src} alt="" loading="lazy" />
          )}
          <p className="ps-mood-why">{caso.why}</p>
          <p className="ps-mood-handle">@ArnauSelles</p>
          <p className="ps-mood-left">Product decisions</p>
          <p className="ps-mood-right">{caso.what}</p>
          <ol className="ps-mood-words">
            {[...caso.decisions.map((d) => d.title.replace(/\.$/, '')), ...scope].slice(0, SPOTS.length).map((w, i) => (
              <li key={w} style={{ left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%` }} className={i < caso.decisions.length ? 'is-decision' : ''}>
                {w}
              </li>
            ))}
          </ol>
          <p className="ps-mood-foot">PORTFOLIO</p>
          <p className="ps-mood-sel">
            Product design
            <br />
            &amp; engineering
            <br />
            Selection — {year}
          </p>
          <p className="ps-mood-num">{num}</p>
        </section>

        {/* 05 · Engineering: how it was built, then every decision with its reason */}
        <section id="ps-engineering" className="ps-sheet ps-eng">
          <div className="ps-head">
            <h3 className="ps-big">
              ENGINEERING
              <br />
              {caso.name.toUpperCase()}
            </h3>
            <div>
              <h4>HOW IT WAS BUILT</h4>
              <p>{caso.built}</p>
              {caso.team && <p className="mt-3">{caso.team}</p>}
              {caso.usedBy && <p className="mt-3">{caso.usedBy}</p>}
            </div>
            <div>
              <h4>STACK</h4>
              <ul>
                {caso.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
          <ol className="ps-decisions">
            {caso.decisions.map((d, i) => (
              <li key={d.title}>
                <span>{n2(i + 1)}.</span>
                <b>{d.title.replace(/\.$/, '')}</b>
                <p>{d.detail}</p>
              </li>
            ))}
          </ol>
          {caso.data?.length ? (
            <div className="ps-data">
              <h4>DATA</h4>
              {caso.data.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
          ) : null}
        </section>

        {/* 06 · Links: the black slab */}
        <section className="ps-sheet ps-links">
          <h3>
            <span>{num}.</span> LINKS
          </h3>
          <ul>
            {caso.link && (
              <li>
                <a href={caso.link} {...ext(caso.link)}>
                  {caso.linkLabel ?? 'Open'} ↗
                </a>
              </li>
            )}
            <li>
              <a href={CV} target="_blank" rel="noopener noreferrer">
                Curriculum vitae ↗
              </a>
            </li>
            <li>
              <a href="mailto:lopezsellesarnau@gmail.com">Write to me ↗</a>
            </li>
          </ul>
          <div className="ps-links-foot">
            <p>PORTFOLIO {year}</p>
            <p className="ps-links-nav">
              {nav?.prev && onGo ? (
                <button type="button" onClick={() => onGo(nav.prev!.slug)}>
                  ← {nav.prev.name.toUpperCase()}
                </button>
              ) : null}
              <span>
                {num}/{nav ? n2(nav.total) : '—'}
              </span>
              {nav?.next && onGo ? (
                <button type="button" onClick={() => onGo(nav.next!.slug)}>
                  {nav.next.name.toUpperCase()} →
                </button>
              ) : null}
            </p>
            <p>ARNAU-LOPEZ.COM</p>
          </div>
        </section>
      </div>
    </div>
  )
}
