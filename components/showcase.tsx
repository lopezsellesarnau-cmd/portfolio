'use client'

/**
 * The pictures at the top of a project's card (27 nov 2026). Hilo and StackD: three plain pictures (the Record flow
 * was dropped on 8 dec 2026). The other projects: their mockups, one
 * under another, full width (bigger than the old two-column grid). Plan in the vault: Portfolio/08-rediseno-indice-plan.
 */

import Image from 'next/image'

import type { Plate } from './design'

type FlowPicture = { src: string; title: string }

type Flow = { wide: FlowPicture[]; square: FlowPicture[] }

const HILO = '/design/hilo/'
// StackD's frames, from the live store (5 dec 2026): the hero with its 3D card row, the bento grid, a component page
const STACKD = '/design/stackd/'
export const FLOWS: Record<string, Flow> = {
  hilo: {
    wide: [
      { src: `${HILO}wide-1-overview.webp`, title: 'Overview' },
      { src: `${HILO}wide-2-family-app.webp`, title: 'The family app' },
      { src: `${HILO}wide-3-components.webp`, title: 'The components' },
    ],
    square: [
      { src: `${HILO}square-1-overview.webp`, title: 'Overview' },
      { src: `${HILO}square-2-family-app.webp`, title: 'The family app' },
      { src: `${HILO}square-3-components.webp`, title: 'The components' },
    ],
  },
  stackd: {
    wide: [
      { src: `${STACKD}wide-1-overview.webp`, title: 'Overview' },
      { src: `${STACKD}wide-2-components.webp`, title: 'The components' },
      { src: `${STACKD}wide-3-store.webp`, title: 'A component' },
    ],
    square: [
      { src: `${STACKD}square-1-overview.webp`, title: 'Overview' },
      { src: `${STACKD}square-2-components.webp`, title: 'The components' },
      { src: `${STACKD}square-3-store.webp`, title: 'A component' },
    ],
  },
}

/**
 * Hilo and StackD: plain pictures, editorial (8 dec 2026; before, a 3D Record flow). The first one full width, the
 * other two side by side; on a phone the square versions, one under another. A small mono caption under each.
 */
function Gallery({ flow, name }: { flow: Flow; name: string }) {
  return (
    <div className="pgallery" aria-label={`${name}: design`}>
      {flow.wide.map((p, i) => (
        <figure key={p.src} className={i === 0 ? 'pgallery-lead' : ''}>
          <picture>
            <source media="(max-width: 639px)" srcSet={flow.square[i]?.src ?? p.src} />
            <img src={p.src} alt={`${name}: ${p.title}`} loading={i === 0 ? 'eager' : 'lazy'} />
          </picture>
          <figcaption>
            <span>
              {String(i + 1).padStart(2, '0')} {p.title.toUpperCase()}
            </span>
            <span>{name.toUpperCase()}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

/** Every other project: its mockups full width, one under another */
function PlatesShowcase({ plates, name, onZoom }: { plates: Plate[]; name: string; onZoom: (p: Plate) => void }) {
  return (
    <div className="mt-8 space-y-6">
      {plates.map((p) => (
        <figure key={p.src}>
          <button type="button" onClick={() => onZoom(p)} aria-label={`Open ${p.caption}`} className="block w-full cursor-zoom-in">
            <Image src={p.src} alt={`${name}: ${p.caption}`} width={p.w} height={p.h} sizes="(min-width: 1100px) 1060px, 92vw" className="h-auto w-full bg-card" />
          </button>
          <figcaption className="mt-1 flex justify-between text-fg-dim">
            <span>{p.caption}</span>
            <span>[ {p.tools} ]</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function Showcase({ slug, name, plates, onZoom }: { slug: string; name: string; plates: Plate[]; onZoom: (p: Plate) => void }) {
  const flow = FLOWS[slug]
  if (flow) return <Gallery flow={flow} name={name} />
  if (!plates.length) return null
  return <PlatesShowcase plates={plates} name={name} onZoom={onZoom} />
}
