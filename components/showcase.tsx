'use client'

/**
 * The pictures at the top of a project's card (27 nov 2026). Hilo and StackD: three frames in a Record flow, wide
 * frames in a horizontal row on a desktop, the square versions on a phone. The other projects: their mockups, one
 * under another, full width (bigger than the old two-column grid). Plan in the vault: Portfolio/08-rediseno-indice-plan.
 */

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import type { Plate } from './design'
import { RecordFlow, type FlowPicture } from './record-flow'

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

const ASPECT = 1.55

/** The Record flow at the width of the card: wide cards on a desktop, square ones on a phone */
function FlowShowcase({ flow, name }: { flow: Flow; name: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    setW(el.clientWidth)
    return () => ro.disconnect()
  }, [])
  const phone = w > 0 && w < 640
  const images = phone ? flow.square : flow.wide
  const height = phone ? Math.round(w * 0.92) : Math.round(Math.min(640, w * 0.54))
  return (
    <div ref={box} className="mt-8 w-full" aria-label={`${name}: design`}>
      {w ? (
        <RecordFlow
          key={phone ? 'square' : 'wide'}
          images={images}
          width={w}
          height={height}
          aspect={phone ? 1 : ASPECT}
          share={phone ? 0.7 : 0.62}
          start={0}
          float={20}
          sink={35}
        />
      ) : (
        <div style={{ height: 420 }} />
      )}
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
  if (flow) return <FlowShowcase flow={flow} name={name} />
  if (!plates.length) return null
  return <PlatesShowcase plates={plates} name={name} onZoom={onZoom} />
}
