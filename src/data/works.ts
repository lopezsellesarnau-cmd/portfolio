// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const EN: WorksLang = {
  title: 'Works',
  closeLabel: 'Back',
  openLabel: 'Explore',
  hint: 'Keep scrolling',
  awardsLabel: 'Awards',
  visitLabel: 'Open',
  detailPlaceholder: '',
  phImageLabel: 'Image / Video',
  phButtonLabel: 'Link',
  countLabel: (n) => `${n} projects`,
  sections: [
    {
      id: 'products',
      no: '01',
      title: 'Products',
      tagline: 'Staky · StackD · Hilo · The Lost Book · Aithority',
      items: [
        { name: 'Staky', meta: 'Brand · 3D · Web', tags: ['Prototype'], slug: 'staky' },
        { name: 'StackD', meta: 'Component Store', tags: ['Live'], slug: 'stackd' },
        { name: 'Hilo', meta: 'iPhone App', tags: ['Live'], slug: 'hilo' },
        { name: 'The Lost Book', meta: 'iPhone Game', tags: ['In development'], slug: 'mundi' },
        { name: 'Aithority', meta: 'Compliance SaaS', tags: ['2026'], slug: 'aithority' },
      ],
    },
    {
      id: 'ai',
      no: '02',
      title: 'AI & ML',
      tagline: 'Models · Agents · Data',
      items: [
        { name: 'F1 Strategy Agent', meta: 'ML Model', tags: ['Open source'], slug: 'f1' },
        { name: 'Casa', meta: 'AI Agents', tags: ['Hackathon'], slug: 'casa' },
        { name: 'Ukraine War Tracker', meta: 'Data Site', tags: ['Live'], slug: 'ukraine' },
      ],
    },
    {
      id: 'content',
      no: '03',
      title: 'Content',
      tagline: 'Pinterest · Instagram · X · LinkedIn · Contra',
      items: [{ name: 'Content', meta: 'My work, lifestyle and how I build', tags: ['200K / month'], slug: 'content' }],
    },
  ],
}

export const WORKS: Record<'zh' | 'en', WorksLang> = { en: EN, zh: EN }

// Cover on the left of each gallery card (image or .mp4), in public/works/.
export const SECTION_COVERS: Record<string, string> = {
  products: `${import.meta.env.BASE_URL}works/stackd/bot.mp4`,
  ai: `${import.meta.env.BASE_URL}works/casa/loop.mp4`,
  content: `${import.meta.env.BASE_URL}works/covers/content.mp4`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}

// The accounts shown as logo buttons on the Content card and page.
export const SOCIALS: { id: 'pinterest' | 'instagram' | 'x' | 'linkedin' | 'contra'; label: string; href: string }[] = [
  { id: 'pinterest', label: 'Pinterest', href: 'https://www.pinterest.com/lopezsellesarnau/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/arnau_l_s' },
  { id: 'x', label: 'X', href: 'https://x.com/ArnauSelles' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/arnau-lopez-selles/' },
  { id: 'contra', label: 'Contra', href: 'https://contra.com/arnau_lopez_selles_bdjorqf6' },
]
