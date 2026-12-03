/**
 * The two paths (redesign 27 nov 2026, step 2; plan in the vault: Portfolio/08-rediseno-indice-plan).
 * Reference: MatBurbano's "I KNOW YOU ARE BUSY BUT IF YOU HAVE THE TIME, THIS IS MY PROFESSIONAL PROFILE ·
 * IF NOT, THIS IS MY WORK". One sentence across the page: who has time reads the profile below, who doesn't jumps
 * to the work. The profile is three short columns. Every line must be true; no numbers that aren't real.
 */

const CV = '/Arnau-Lopez-Selles-CV.pdf'

const PROFILE_COLUMNS = [
  "I'm Arnau, 22, a product designer who also writes the code. I design the interface in Figma and ship it myself: iPhone apps with Expo and React Native, web apps with Next.js, and AI inside with the Claude API.",
  "Now I'm the cofounder and CTO of Hilo, an AI voice companion for older people who live alone, with Filippo, and Juna joining on design. Hilo is live on the App Store. I also run StackD, a store of interface components with React code and Figma files.",
  'Before that I cofounded and built Aithority, an EU AI Act compliance SaaS (May to Oct 2026), and launched Kiblo, live on the App Store in the US and Canada. About two years at Deutsche Post / DHL in Germany. Based in the Netherlands, EU citizen, open to product design roles and freelance projects.',
]

export function Paths() {
  return (
    <section id="profile" aria-label="Profile" className="paths frame">
      <div className="paths-top">
        <p>PORTFOLIO</p>
        <a href={CV} target="_blank" rel="noopener noreferrer">
          CURRICULUM VITAE ↗
        </a>
      </div>

      <h2 className="paths-lead">
        I KNOW YOU ARE BUSY
        <br />
        BUT IF YOU HAVE THE
        <br />
        TIME, THIS IS MY
      </h2>

      <div className="paths-split">
        <p className="paths-profile">PROFESSIONAL PROFILE</p>
        <p className="paths-ifnot">IF NOT,</p>
        <a href="#work" className="paths-work">
          THIS IS MY WORK →
        </a>
      </div>

      <div className="paths-cols">
        {PROFILE_COLUMNS.map((text) => (
          <p key={text.slice(0, 20)}>{text}</p>
        ))}
      </div>

      <div className="paths-foot">
        <p>
          <b>PROFILE</b> 02/05
        </p>
        <a href={CV} target="_blank" rel="noopener noreferrer">
          CV · PDF, ONE PAGE ↗
        </a>
      </div>
    </section>
  )
}
