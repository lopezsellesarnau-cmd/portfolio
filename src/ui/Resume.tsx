import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { SOCIALS } from '../data/works'
import { FOCUS_POINTS } from '../data/focusPoints'


const SOCIAL_LINKS = SOCIALS

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = (() => {
  const en = {
    title: 'What I build',
    entries: [
      {
        period: 'Machine learning · Game',
        place: 'F1 Strategy Agent & The Lost Book',
        groups: [
          {
            heading: 'F1 Strategy Agent',
            sub: 'Open source',
            items: [
              'Race strategy from real Formula 1 lap data: lap-time error cut from 2.30 s to 0.72 s',
              'Then simulates pit strategy on a real-traced circuit. ML is where I want to grow next',
            ],
          },
          {
            heading: 'The Lost Book',
            sub: 'iPhone game · TestFlight',
            items: ['A book lost its words. Eight painted planets, each one a page to explore, read and complete'],
          },
        ],
      },
      {
        period: 'Pinterest · Instagram · X',
        place: 'Content creator',
        role: 'I post my work, my lifestyle and how I build things',
        points: ['200K monthly views on Pinterest'],
        groups: [
          {
            heading: 'Product videos',
            sub: 'CapCut · Blender',
            link: '/ugc/',
            items: ['Short videos of apps and products: screen, motion and 3D, no face on camera'],
          },
          { links: SOCIAL_LINKS },
        ],
      },
      {
        period: 'Wearable · Prototype',
        place: 'Staky',
        role: 'A small friend you wear, with a face that changes',
        points: [
          'A stone-shaped case, a round screen and 32 fabric faces',
          'I design the product, the brand and the videos',
        ],
        groups: [
          {
            heading: 'Brand work',
            link: '/brands/',
            items: ['Staky, StackD and The Lost Book: logo, colour, 3D and the process'],
          },
          {
            heading: 'Join the waitlist',
            link: 'https://www.stackd.codes/staky',
          },
        ],
      },
      {
        period: 'Products · Live',
        place: 'Hilo & StackD',
        groups: [
          {
            heading: 'Hilo',
            sub: 'Design & Development',
            link: 'https://apps.apple.com/app/id6822277860',
            items: ['The family app for looking after grandparents, live on the App Store'],
          },
          {
            heading: 'StackD',
            sub: 'Founder',
            link: 'https://www.stackd.codes',
            items: ['Animated interface components, in React and Figma'],
          },
        ],
      },
      {
        period: 'Hackathon · Team of three',
        place: 'Casa',
        role: 'AI agents that check a rental listing before you pay the deposit',
        points: [
          'Built in six days with a remote team: I owned the backend, data and agents',
          'A planner, specialist agents and a critic that drops any finding without a source',
        ],
      },
    ],
  }
  return { en, zh: en }
})()

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
