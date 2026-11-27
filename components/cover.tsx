'use client'

/**
 * The cover (redesign 27 nov 2026; plan in the vault: Portfolio/08-rediseno-indice-plan).
 * Reference: MatBurbano's portfolio cover. White and almost empty, and one blurred **drop** lying on a diagonal:
 * a thin tail that fades out at the top left, a round head at the bottom right. Its colours are layered across it,
 * not along it: a black core in the head (the title sits on it), green on the lower edge, yellow as a rim at the front.
 * A few tiny Bots stand on the paper around it (their eyes follow the cursor). Corners like a printed document.
 * Green and yellow are Hilo's and Aithority's highlighters; the drop is one SVG, so it keeps its shape on any screen.
 */

import { useId } from 'react'

import { HiloBot } from './bot-eyes'
import { PROJECT_COLORS } from './copy'

const C = PROJECT_COLORS
const INK = '#141310'

// The drop in a 1000 × 625 box, lying flat: the tail's tip at the left, the head (a half circle) at the right.
// The group is turned 21° so it falls from the top left to the bottom right.
const DROP =
  'M 40 312 C 250 310 420 302 540 284 C 620 272 668 236 724 232 C 800 226 846 276 846 318 C 846 364 800 410 724 404 C 668 400 620 362 540 346 C 420 326 250 316 40 312 Z'

export function Cover() {
  const id = useId().replace(/:/g, '')
  return (
    <section id="top" aria-label="Arnau Lopez, portfolio 2026" className="cover">
      {/* One frame for the drop, the Bots and the title, so the title always sits on the black core */}
      <div className="cover-frame">
        <svg className="cover-drop" viewBox="0 0 1000 625" aria-hidden>
          <defs>
            {/* Soft everywhere; the core a little sharper, so the head keeps its shape */}
            <filter id={`${id}-soft`} x="-30%" y="-60%" width="160%" height="220%">
              <feGaussianBlur stdDeviation="34" />
            </filter>
            <filter id={`${id}-core`} x="-30%" y="-60%" width="160%" height="220%">
              <feGaussianBlur stdDeviation="24" />
            </filter>
            {/* Each colour shifts a little: green into turquoise, yellow into warm orange */}
            <linearGradient id={`${id}-green`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={C.kiblo.band} />
              <stop offset="0.6" stopColor={C.hilo.band} />
            </linearGradient>
            <linearGradient id={`${id}-yellow`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0.3" stopColor={C.aithority.band} />
              <stop offset="1" stopColor="#F0943A" />
            </linearGradient>
            {/* The core: deep at its centre (under the title), fading out into the colours at its edges */}
            <radialGradient id={`${id}-ink`} cx="0.74" cy="0.5" r="0.55">
              <stop offset="0" stopColor="#000" stopOpacity="0.96" />
              <stop offset="0.45" stopColor={INK} stopOpacity="0.85" />
              <stop offset="0.85" stopColor={INK} stopOpacity="0.25" />
              <stop offset="1" stopColor={INK} stopOpacity="0" />
            </radialGradient>
            {/* Grain: fine noise, only inside the drop */}
            <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
              <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0" />
            </filter>
            {/* The tail fades into the paper */}
            <linearGradient id={`${id}-fade`} x1="70" y1="0" x2="790" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.35" stopColor="#fff" stopOpacity="0.35" />
              <stop offset="0.7" stopColor="#fff" stopOpacity="1" />
            </linearGradient>
            <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="625">
              <rect x="0" y="0" width="1000" height="625" fill={`url(#${id}-fade)`} />
            </mask>
          </defs>
          <g transform="rotate(21 500 312)" mask={`url(#${id}-mask)`}>
            {/* Yellow: the whole drop, pushed a little forward and up: the rim at the front */}
            <path d={DROP} fill={`url(#${id}-yellow)`} filter={`url(#${id}-soft)`} transform="translate(26 -14) translate(560 318) scale(1.06 1.14) translate(-560 -318)" />
            {/* Green: the lower edge */}
            <path d={DROP} fill={`url(#${id}-green)`} filter={`url(#${id}-soft)`} transform="translate(-40 34) translate(560 318) scale(1.06 1.14) translate(-560 -318)" opacity="0.9" />
            {/* Black: the core, smaller, inside the head */}
            <path d={DROP} fill={`url(#${id}-ink)`} filter={`url(#${id}-core)`} transform="translate(738 318) scale(0.56 0.8) translate(-738 -318)" />
            {/* The grain, clipped to a soft copy of the drop */}
            <g opacity="0.5" style={{ mixBlendMode: 'multiply' }}>
              <mask id={`${id}-in`} maskUnits="userSpaceOnUse" x="-200" y="-200" width="1400" height="1025">
                <path d={DROP} fill="#fff" filter={`url(#${id}-soft)`} />
              </mask>
              <rect x="-200" y="-200" width="1400" height="1025" filter={`url(#${id}-grain)`} mask={`url(#${id}-in)`} />
            </g>
          </g>
        </svg>

        {/* Tiny Bots on the paper around the drop, looking at you (the reference's little figures) */}
        <div className="cover-bot" style={{ left: '66%', top: '43%' }}>
          <HiloBot shape="drop" size="100%" rest={{ x: -0.2, y: 0.2 }} />
        </div>
        <div className="cover-bot" style={{ left: '35%', top: '76%' }}>
          <HiloBot shape="hexagon" size="100%" rest={{ x: 0.4, y: -0.3 }} />
        </div>
        <div className="cover-bot" style={{ left: '78%', top: '90%' }}>
          <HiloBot shape="cloud" size="100%" rest={{ x: -0.4, y: -0.3 }} />
        </div>

        <h1 className="cover-title">
          <span>ARNAU LOPEZ</span>
          <span>PORTFOLIO</span>
          <span>/2026</span>
          <small>PRODUCT DESIGNER · SELECTED WORK</small>
        </h1>
      </div>

      <p className="cover-corner cover-bl">01/05</p>
      <p className="cover-corner cover-br">AMSTERDAM · EU CITIZEN</p>
      <a href="#work" className="cover-corner cover-next">
        SCROLL ↓
      </a>
    </section>
  )
}
