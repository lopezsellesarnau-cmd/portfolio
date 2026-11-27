/**
 * The last two pages (redesign 27 nov 2026, step 4; plan in the vault: Portfolio/08-rediseno-indice-plan).
 * 04/05 Milestones: one line each, like the index. 05/05 Contact: three ways in for whoever has little time
 * (recruiters, investors, freelance), then the links. Same editorial type as the index.
 */

import { MILESTONES } from './copy'

const CV = '/Arnau-Lopez-Selles-CV.pdf'
const EMAIL = 'lopezsellesarnau@gmail.com'

const ext = (href: string) => (href.startsWith('http') || href.endsWith('.pdf') ? { target: '_blank', rel: 'noopener noreferrer' } : {})

const PATHS = [
  {
    who: 'Recruiters',
    what: 'Product designer who also builds. One-page CV, LinkedIn and GitHub.',
    links: [
      { label: 'CV · PDF', href: CV },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arnau-lopez-selles/' },
    ],
  },
  {
    who: 'Investors',
    what: 'Hilo: an AI voice companion for older people who live alone. Cofounder & CTO.',
    links: [
      { label: 'Hilo', href: '#hilo' },
      { label: 'hilo-web.vercel.app', href: 'https://hilo-web.vercel.app' },
    ],
  },
  {
    who: 'Freelance',
    what: 'Interfaces designed in Figma and shipped as code. See StackD, then write to me.',
    links: [
      { label: 'StackD', href: '#stackd' },
      { label: 'stackd.codes', href: 'https://www.stackd.codes' },
    ],
  },
]

const LINKS = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'GitHub', value: 'lopezsellesarnau-cmd', href: 'https://github.com/lopezsellesarnau-cmd' },
  { label: 'LinkedIn', value: 'arnau-lopez-selles', href: 'https://www.linkedin.com/in/arnau-lopez-selles/' },
  { label: 'X', value: '@ArnauSelles', href: 'https://x.com/ArnauSelles' },
]

export function MilestonesPage() {
  return (
    <section id="milestones" aria-label="Milestones" className="pindex frame">
      <div className="paths-top">
        <p>MILESTONES</p>
        <p className="pindex-hint">2024 – 2026</p>
      </div>
      <ol className="close-list">
        {MILESTONES.map((m) => (
          <li key={m.title}>
            <span className="pindex-year">{m.date}</span>
            <span className="pindex-main">
              <b>{m.title}</b>
              <i>{m.detail}</i>
            </span>
          </li>
        ))}
      </ol>
      <div className="paths-foot">
        <p>
          <b>MILESTONES</b> 04/05
        </p>
        <p />
      </div>
    </section>
  )
}

export function ContactPage() {
  return (
    <footer id="contact" aria-label="Contact" className="pindex frame">
      <div className="paths-top">
        <p>CONTACT</p>
        <a href={`mailto:${EMAIL}`}>{EMAIL.toUpperCase()}</a>
      </div>

      <div className="close-paths">
        {PATHS.map((p) => (
          <div key={p.who}>
            <p className="close-who">{p.who.toUpperCase()}</p>
            <p className="close-what">{p.what}</p>
            <p className="close-links">
              {p.links.map((l) => (
                <a key={l.label} href={l.href} {...ext(l.href)}>
                  {l.label} →
                </a>
              ))}
            </p>
          </div>
        ))}
      </div>

      <dl className="close-card">
        {LINKS.map((l) => (
          <div key={l.label}>
            <dt>{l.label}</dt>
            <dd>
              <a href={l.href} {...ext(l.href)}>
                {l.value}
              </a>
            </dd>
          </div>
        ))}
      </dl>

      <div className="paths-foot">
        <p>
          <b>CONTACT</b> 05/05
        </p>
        <p>ARNAU LOPEZ · NETHERLANDS · EU</p>
      </div>
    </footer>
  )
}
