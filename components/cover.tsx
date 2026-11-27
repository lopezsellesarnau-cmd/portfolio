'use client'

/**
 * The cover (redesign 27 nov 2026, step 1; plan in the vault: Portfolio/08-rediseno-indice-plan).
 * Reference: MatBurbano's portfolio cover. White and almost empty: one soft blurred shape that mixes the projects'
 * colours around a dark core, a few tiny Bots standing on the paper (their eyes follow the cursor), and the title in
 * wide-spaced mono caps on the dark core. Corners like a printed document: "PORTFOLIO", the role, "01/05".
 */

import { HiloBot } from './bot-eyes'
import { PROJECT_COLORS } from './copy'

const C = PROJECT_COLORS

export function Cover() {
  return (
    <section id="top" aria-label="Arnau Lopez, portfolio 2026" className="cover">
      {/* The shape: a dark core with Hilo, StackD, Aithority and Kiblo blurred around it, like a comet */}
      <div className="cover-shape" aria-hidden>
        <span style={{ background: C.hilo.band, left: '4%', top: '38%', width: '46%', height: '30%' }} />
        <span style={{ background: C.kiblo.band, left: '18%', top: '18%', width: '34%', height: '26%' }} />
        <span style={{ background: C.aithority.band, left: '62%', top: '44%', width: '34%', height: '32%' }} />
        <span style={{ background: C.stackd.band, left: '56%', top: '64%', width: '28%', height: '22%' }} />
        <span className="cover-core" />
      </div>

      {/* Tiny Bots on the paper, looking at you */}
      <div className="cover-bot" style={{ left: '30%', top: '71%' }}>
        <HiloBot shape="hexagon" size="100%" rest={{ x: 0.4, y: -0.3 }} />
      </div>
      <div className="cover-bot" style={{ left: '61%', top: '30%' }}>
        <HiloBot shape="drop" size="100%" rest={{ x: -0.2, y: 0.1 }} />
      </div>
      <div className="cover-bot" style={{ left: '73%', top: '82%' }}>
        <HiloBot shape="cloud" size="100%" rest={{ x: -0.4, y: -0.3 }} />
      </div>

      {/* A darker core right under the title, so the white letters always sit on near-black */}
      <div className="cover-glow" aria-hidden />

      <h1 className="cover-title">
        <span>ARNAU LOPEZ</span>
        <span>PORTFOLIO</span>
        <span>/2026</span>
        <small>PRODUCT DESIGNER · SELECTED WORK</small>
      </h1>

      <p className="cover-corner cover-bl">01/05</p>
      <p className="cover-corner cover-br">AMSTERDAM · EU CITIZEN</p>
      <a href="#work" className="cover-corner cover-next">
        SCROLL ↓
      </a>
    </section>
  )
}
