'use client'

/**
 * The index (10 dec 2026): one strip per project on a grey table, like a garment label. Reference from Arnau: the
 * "Fresh Air Open Minds" campaign strip. Logo · name and what it is · number, role and status · one picture.
 * The five main projects have a picture; the rest are one line each. Pressing a strip opens the project's page.
 */

import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type React from 'react'

import { CASES, type CaseStudy } from './copy'
import { MARKS, PHOTOS } from './media'
import { ProjectCard } from './project-sheet'

// Order of the index: the main projects first
const ORDER = ['hilo', 'stackd', 'aithority', 'kiblo', 'casa', 'f1-strategy-agent', 'dross', 'ukraine-war-tracker']
const PROJECTS = ORDER.map((slug) => CASES.find((c) => c.slug === slug)).filter((c): c is CaseStudy => !!c)

const n3 = (i: number) => String(i + 1).padStart(3, '0')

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
  // Previous / next in the order of the index, for the page's foot
  const nav = (slug: string) => {
    const i = PROJECTS.findIndex((c) => c.slug === slug)
    return { pos: i + 1, total: PROJECTS.length, prev: PROJECTS[i - 1], next: PROJECTS[i + 1] }
  }

  const openIt = (slug: string) => (ev: React.MouseEvent) => {
    ev.preventDefault()
    setOpenSlug(slug)
    history.replaceState(null, '', `#${slug}`)
  }

  return (
    <section id="work" aria-label="Work" className="strips">
      <div className="pindex frame">
        <div className="paths-top">
          <p>INDEX</p>
          <p className="pindex-hint">PRESS A PROJECT TO OPEN IT</p>
        </div>

        <h2 className="strips-title">Work</h2>

        <ol className="strips-list">
          {PROJECTS.map((c, i) => {
            const photo = PHOTOS[c.slug]
            const mark = MARKS[c.slug]
            return (
              <li key={c.slug}>
                <a href={`#${c.slug}`} onClick={openIt(c.slug)} className={`strip ${photo ? '' : 'is-line'}`}>
                  {photo && (
                    <span className="strip-mark" aria-hidden>
                      {mark ? <img src={mark.src} alt="" className={mark.invert ? 'is-inverted' : ''} /> : c.name[0]}
                    </span>
                  )}
                  <span className="strip-text">
                    <b>{c.name}</b>
                    <span>{c.tagline}</span>
                  </span>
                  <span className="strip-text">
                    {photo && <span>{`${n3(i)} // 2026`}</span>}
                    <span>
                      {c.role}
                      <br />
                      {c.status.text}
                    </span>
                  </span>
                  {photo && <img className="strip-photo" src={photo} alt="" loading="lazy" />}
                </a>
              </li>
            )
          })}
        </ol>

        <div className="paths-foot">
          <p>
            <b>WORK</b> 03/05
          </p>
        </div>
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
