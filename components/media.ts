/**
 * The pictures of every project, in one place (8 dec 2026): the album prints on the index and the sheets of a
 * project's page read from here. Hilo and StackD have their own wide frames; the rest use their Figma mockups.
 */

import { CASES } from './copy'
import { PLATES } from './design'

export type Pic = { src: string; w: number; h: number; title: string }

const HILO = '/design/hilo/'
const STACKD = '/design/stackd/'
const WIDE = { w: 2000, h: 1290 }

// Hilo: not wide-3-components, its picture still says "daily company for people who live alone" (dropped 8 dec 2026)
const OWN: Record<string, Pic[]> = {
  hilo: [
    { src: `${HILO}wide-1-overview.webp`, ...WIDE, title: 'Overview' },
    { src: `${HILO}wide-2-family-app.webp`, ...WIDE, title: 'The family app' },
  ],
  stackd: [
    { src: `${STACKD}wide-1-overview.webp`, ...WIDE, title: 'Overview' },
    { src: `${STACKD}wide-2-components.webp`, ...WIDE, title: 'The components' },
    { src: `${STACKD}wide-3-store.webp`, ...WIDE, title: 'A component' },
    { src: '/design/stackd-launch.webp', w: 2400, h: 1350, title: 'Launch' },
  ],
}

export function picturesOf(slug: string): Pic[] {
  if (OWN[slug]) return OWN[slug]
  const name = CASES.find((c) => c.slug === slug)?.name
  return PLATES.filter((p) => p.project === name).map((p) => ({ src: p.src, w: p.w, h: p.h, title: p.caption }))
}

/** The print on the album: a portrait crop of one picture, and where to centre it */
const COVERS: Record<string, { src: string; pos: string }> = {
  hilo: { src: `${HILO}square-2-family-app.webp`, pos: '50% 50%' },
  stackd: { src: `${STACKD}square-2-components.webp`, pos: '50% 50%' },
  aithority: { src: '/design/mockups/06-aithority.webp', pos: '50% 35%' },
  kiblo: { src: '/design/mockups/04-kiblo.webp', pos: '22% 30%' },
  casa: { src: '/design/mockups/11-casa.webp', pos: '55% 50%' },
  'f1-strategy-agent': { src: '/design/mockups/10-f1-strategy-agent.webp', pos: '50% 40%' },
  dross: { src: '/design/mockups/08-dross.webp', pos: '35% 40%' },
  'ukraine-war-tracker': { src: '/design/mockups/12-ukraine.webp', pos: '50% 40%' },
}

export const coverOf = (slug: string) => COVERS[slug] ?? { src: picturesOf(slug)[0]?.src ?? '', pos: '50% 50%' }
