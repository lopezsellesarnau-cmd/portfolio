import { useEffect, useRef, useState, type Ref } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { SOCIAL_ICONS } from './SocialIcons'
import { WORKS, SECTION_COVERS, SOCIALS, type WorkListItem, type WorkSection, type WorksLang } from '../data/works'
import { getWorkDoc } from '../data/workDocs'
import LoopVideo from './LoopVideo'

const EASE = [0.22, 1, 0.36, 1]

// 极简清单的一行：作品名靠左、数据(播放量/标签)靠右、发丝线分隔；整行可点开全屏详情
function WorkLine({ item, onOpen }: { item: WorkListItem; onOpen: (item: WorkListItem) => void }) {
  const hasMeta = item.meta || (item.tags && item.tags.length)
  return (
    <li className="wk-line">
      <button className="wk-line-btn" onClick={() => onOpen(item)}>
        <span className="wk-line-name">{item.name}</span>
        <span className="wk-line-arrow" aria-hidden="true">→</span>
        {hasMeta && (
          <span className="wk-line-meta">
            {item.meta && <span className="wk-line-num">{item.meta}</span>}
            {item.tags &&
              item.tags.map((t, i) => (
                <span key={i} className="wk-line-tag">
                  {t}
                </span>
              ))}
          </span>
        )}
      </button>
    </li>
  )
}

// Logo buttons for the accounts (Content card and page).
function SocialRow({ className = '' }: { className?: string }) {
  return (
    <div className={`social-row ${className}`}>
      {SOCIALS.map((s) => {
        const Icon = SOCIAL_ICONS[s.id]
        return (
          <a key={s.id} className="social-btn" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
            <Icon />
          </a>
        )
      })}
    </div>
  )
}

// 一张全高板块卡：左侧整高配图，右侧文字（编号 + 标题 + 清单）
function SectionCard({
  section,
  data,
  onOpen,
}: {
  section: WorkSection
  data: WorksLang
  onOpen: (item: WorkListItem) => void
}) {
  const [coverError, setCoverError] = useState(false)
  const cover = SECTION_COVERS[section.id]
  return (
    <div className="wk-card">
      <div className="wk-card-head">
        <span className="wk-card-no">{section.no}</span>
        <h3 className="wk-card-title">{section.title}</h3>
        <span className="wk-card-tagline">
          {(section.items?.length || 0)} {(section.items?.length || 0) === 1 ? 'project' : 'projects'}
        </span>
      </div>
      <div className="wk-card-cover">
        {cover && !coverError ? (
          cover.endsWith('.mp4') ? (
            <LoopVideo src={cover} eager={section.no === '01'} onError={() => setCoverError(true)} />
          ) : (
            <img src={cover} alt="" onError={() => setCoverError(true)} />
          )
        ) : (
          <div className="wk-card-cover-ph" aria-hidden="true">
            <span className="wk-card-cover-no">{section.no}</span>
          </div>
        )}
      </div>
      {section.id === 'content' && <SocialRow className="social-row-card" />}
      <SectionWorks section={section} data={data} onOpen={onOpen} />
    </div>
  )
}

// 板块内的作品清单（items 扁平 / groups 分组 / awards · footer 底部小字）
function SectionWorks({
  section,
  data,
  onOpen,
}: {
  section: WorkSection
  data: WorksLang
  onOpen: (item: WorkListItem) => void
}) {
  return (
    <div className="wk-card-body">
      {section.items && (
        <ul className="wk-list">
          {section.items.map((it, i) => (
            <WorkLine key={i} item={it} onOpen={onOpen} />
          ))}
        </ul>
      )}

      {section.groups &&
        section.groups.map((g, gi) => (
          <div key={gi} className="wk-sub">
            <div className="wk-sub-head">{g.heading}</div>
            <ul className="wk-list">
              {g.items.map((it, i) => (
                <WorkLine key={i} item={{ name: it }} onOpen={onOpen} />
              ))}
            </ul>
          </div>
        ))}

      {(section.awards || section.footer) && (
        <div className="wk-foot">
          {section.awards && (
            <p className="wk-foot-line">
              <span className="wk-foot-label">{data.awardsLabel}</span>
              <span className="wk-foot-val accent">{section.awards.join('  ·  ')}</span>
            </p>
          )}
          {section.footer && <p className="wk-foot-line">{section.footer}</p>}
        </div>
      )}
    </div>
  )
}

// Project page, laid out like a StackD component page: black, the media on the left, a big title, the status and
// the facts on the right, a ticker, then the details as ruled sections (name on the left, text beside it).
function splitBody(body: string): { intro: string; sections: { title: string; text: string }[] } {
  const parts = body.split(/^## /m)
  const intro = parts[0].trim()
  const sections = parts.slice(1).map((p) => {
    const nl = p.indexOf('\n')
    return { title: p.slice(0, nl).trim(), text: p.slice(nl + 1).trim() }
  })
  return { intro, sections }
}

function WorkDetail({
  item,
  data,
  onClose,
}: {
  item: WorkListItem
  data: WorksLang
  onClose: () => void
}) {
  const [mediaError, setMediaError] = useState(false)
  const [playing, setPlaying] = useState(false)
  const doc = getWorkDoc(item.slug)
  // Escape closes the player first, not the whole page
  useEffect(() => {
    if (!playing) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopImmediatePropagation()
      setPlaying(false)
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [playing])
  const title = (doc && doc.title) || item.name
  const banner = doc && doc.banner
  const link = doc ? doc.link || item.link : item.link
  const { intro, sections } = splitBody((doc && doc.body) || '')
  const kind = doc?.kind || item.meta || ''
  const facts: [string, string[]][] = [
    ['Role', doc?.role ? doc.role.split(' · ') : []],
    ['Built with', doc?.stack || []],
    ['Status', doc?.status ? [doc.status] : []],
  ]
  return (
    <motion.div
      className="sd-page"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <header className="sd-head">
        <button className="sd-logo" onClick={onClose}>
          Arnau Lopez
        </button>
        <nav className="sd-crumb" aria-label="Breadcrumb">
          <span>Work</span>
          <span>/</span>
          <span>{doc?.category || ''}</span>
          <span>/</span>
          <span className="sd-crumb-here">{title}</span>
        </nav>
        <button className="sd-close" onClick={onClose} aria-label={data.closeLabel}>
          ← Back
        </button>
      </header>

      <div className="sd-top">
        <div className="sd-media">
          {banner && !mediaError ? (
            banner.endsWith('.mp4') ? (
              <LoopVideo src={banner} onError={() => setMediaError(true)} />
            ) : (
              <img src={banner} alt={title} onError={() => setMediaError(true)} />
            )
          ) : (
            <div className="sd-media-ph">{title}</div>
          )}
          {doc?.video && (
            <button className="sd-play" onClick={() => setPlaying(true)}>
              <span className="sd-play-icon" aria-hidden="true">▶</span>
              Watch the demo, with sound
            </button>
          )}
        </div>
        <div className="sd-info">
          <p className="sd-kicker">{[doc?.category, kind].filter(Boolean).join(' · ')}</p>
          <h1 className="sd-title">{title}</h1>
          {doc?.tagline && <p className="sd-tagline">{doc.tagline}</p>}
          {intro && <p className="sd-desc">{intro}</p>}
          <div className="sd-facts">
            {facts
              .filter(([, v]) => v.length)
              .map(([k, v]) => (
                <div key={k}>
                  <h3>{k}</h3>
                  <ul>
                    {v.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
          {item.slug === 'content' && <SocialRow />}
          {link && (
            <a className="sd-link" href={link} target="_blank" rel="noopener noreferrer">
              {doc?.linkLabel || data.visitLabel} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>

      {sections.map((s) => (
        <section key={s.title} className="sd-sec">
          <h2>{s.title}</h2>
          <div className="sd-prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={{ video: ({ src }) => <LoopVideo src={String(src)} /> }}>
              {s.text}
            </ReactMarkdown>
          </div>
        </section>
      ))}
      <AnimatePresence>
        {playing && doc?.video && (
          <motion.div
            className="sd-player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPlaying(false)}
          >
            <video
              src={doc.video}
              poster={doc.poster}
              controls
              autoPlay
              playsInline
              onClick={(e) => e.stopPropagation()}
            />
            <button className="sd-player-close" onClick={() => setPlaying(false)}>
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <footer className="sd-foot">
        <button className="sd-close" onClick={onClose}>
          ← Back to the work
        </button>
      </footer>
    </motion.div>
  )
}

export default function Works({ lang, innerRef }: { lang: 'en' | 'zh'; innerRef: Ref<HTMLElement> }) {
  const data = WORKS[lang]
  const sections = data.sections
  const count = sections.length

  const [active, setActive] = useState<WorkListItem | null>(null) // 当前打开详情的作品 item

  // 竖滚 pin 转横移：测量整排卡片的实际可横移距离（px），竖滚进度 → 横移
  const galleryRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ['start start', 'end end'],
  })

  // track 实际宽度 - 视口宽 = 需要横移的距离；随尺寸/语言变化重测
  const [scrollRange, setScrollRange] = useState(0)
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const measure = () => setScrollRange(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [count, lang])

  // px 数值插值（比 vw 字符串更顺）；竖滚行程与横移 1:1
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange])
  // 横移到底时「继续下滑」提示渐隐
  const hintOpacity = useTransform(scrollYProgress, [0.85, 1], [1, 0])

  // 详情打开时锁滚动 + ESC 关闭
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [active])

  return (
    <section className="works" lang={lang} ref={innerRef}>
      <div
        className="wk-gallery"
        ref={galleryRef}
        style={{ height: `calc(100vh + ${scrollRange}px)` }}
      >
        <div className="wk-gallery-sticky">
          <span className="wk-gallery-title">{data.title}</span>

          <motion.div className="wk-track" ref={trackRef} style={{ x }}>
            {sections.map((s) => (
              <SectionCard key={s.id} section={s} data={data} onOpen={setActive} />
            ))}
          </motion.div>

          <div className="wk-progress" aria-hidden="true">
            <motion.div className="wk-progress-fill" style={{ scaleX: scrollYProgress }} />
          </div>
          <motion.span className="wk-hint" style={{ opacity: hintOpacity }} aria-hidden="true">
            {data.hint}
          </motion.span>
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <WorkDetail
            key={active.slug || active.name}
            item={active}
            data={data}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
