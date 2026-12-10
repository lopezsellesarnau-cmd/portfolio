/**
 * The pictures of every project, in one place (8 dec 2026): the strips on the index and the sheets of a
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
    { src: `${STACKD}components-wall.webp`, ...WIDE, title: 'The components' },
    { src: `${STACKD}shop-phones.webp`, ...WIDE, title: 'Product grid, product page and order tracker' },
    { src: `${STACKD}atelier.webp`, ...WIDE, title: 'Atelier, a shop dashboard' },
    { src: `${STACKD}lookbook.webp`, ...WIDE, title: 'Lookbook and swatch fan' },
  ],
}

export function picturesOf(slug: string): Pic[] {
  if (OWN[slug]) return OWN[slug]
  const name = CASES.find((c) => c.slug === slug)?.name
  return PLATES.filter((p) => p.project === name).map((p) => ({ src: p.src, w: p.w, h: p.h, title: p.caption }))
}

/** The picture of each main project (Unsplash, 10 dec 2026), on its strip in the index and on its page's hero */
export const PHOTOS: Record<string, string> = {
  hilo: '/work/hilo.webp', // Annie Spratt
  stackd: '/work/stackd.webp', // Spencer Liao
  aithority: '/work/aithority.webp', // Dan Meyers
  kiblo: '/work/kiblo.webp', // An Shved
  casa: '/work/casa.webp', // Alan Scales
}

/** The logo on the black tile. `invert` turns a black logo white; a project without a logo shows its initial */
export const MARKS: Record<string, { src: string; invert?: boolean }> = {
  hilo: { src: '/work/mark-hilo.webp', invert: true },
  stackd: { src: '/work/mark-stackd.webp' },
  aithority: { src: '/aithority-mark.png', invert: true },
  kiblo: { src: '/kiblo-mark.png', invert: true },
}
