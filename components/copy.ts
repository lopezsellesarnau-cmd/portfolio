/**
 * Copy — single source of truth, English. The case studies carry real
 * technical content (not filler). What's genuinely missing (users, metrics) is
 * left out, not invented.
 *
 * Positioning since 27 nov 2026: Product Designer (before: Product Engineer (AI), and Full-Stack Developer · Design Engineer). What
 * the last months were: choosing models and technology, long prompts, and the UX/UI, in AI products. UX work lives on /ux.
 * Arnau's own job tracker showed "software developer" and "full-stack" have the
 * most openings and the fewest senior-only roles; UX/UI is the differentiator,
 * not the search title. Every project answers three questions: why it was
 * built, who uses it, and which problems it solved. Same story on the CV,
 * LinkedIn and in applications. EU citizen: no sponsorship needed.
 */

export const PROFILE = {
  name: 'Arnau Lopez',
  role: 'Product Designer',
  eyebrow: '[ 22 · Amsterdam, Netherlands · EU citizen, open to relocation ]',
  hero: 'Building Hilo, the family app for looking after grandparents: health, documents and a family book, live on the App Store. Built Casa with a remote team in a 6-day hackathon: agents that check a rental listing before you pay the deposit. Cofounded and developed Aithority, an EU AI Act compliance SaaS (May to Oct 2026). Founder of Kiblo, live on the App Store in the US and Canada.',
  sub: 'TypeScript · React · React Native · Next.js · Supabase · Python · SQL · Claude API · Figma. I decide what to build, design the interface and write the code, and I use AI in loops: conditions first, then rebuild what failed. ~2 years at Deutsche Post / DHL in Germany; based in the Netherlands, EU citizen, open to product design roles and freelance projects across the EU.',
}


export type CaseStudy = {
  slug: string
  index: string
  name: string
  role: string
  tagline: string
  status: { text: string; tone: 'ok' | 'accent' }
  /** My role, shown in [ brackets ] next to the name in the project list. */
  tag: string
  /** Three lines, plain: what the product is. Shown above "problems solved". */
  blurb: string
  /** Why it was built. */
  why: string
  /** Who uses it. Omitted when not known yet — never invented. */
  usedBy?: string
  /** Who built it with me, when it wasn't solo. */
  team?: string
  what: string
  built: string
  decisions: { title: string; detail: string }[]
  stack: string[]
  seed: number
  /** A demo video (embed URL), shown at the top of the project card. */
  video?: string
  /** A still image (mockups), shown at the top of the project card. */
  image?: { src: string; w: number; h: number; alt: string; size?: 'small' | 'large' }
  /** Numbers that back the project: what it measures, research behind it. Only real, sourced numbers. */
  data?: string[]
  link?: string
  linkLabel?: string
}

export const CASES: CaseStudy[] = [
  {
    slug: 'hilo',
    index: '01',
    name: 'Hilo',
    role: 'Cofounder & CTO',
    tagline: 'The family app for looking after grandparents',
    status: { text: 'Live on the App Store', tone: 'ok' },
    tag: 'Cofounder & CTO · Product Designer',
    image: {
      src: '/design/hilo-01.webp',
      w: 2400,
      h: 1552,
      alt: 'Hilo: the app icon, the Bots and the family app with health, documents and the family book',
      size: 'large',
    },
    blurb: 'One app the whole family shares to look after their grandparents: pills grouped by time of day with reminders, appointments, weight, notes for the doctor and medical documents encrypted end to end. Around it, a family book: everyone adds photos and writes pages, Hilo writes a page from what you say, and at 30 photos and pages the book is printed as a hardcover album. The grandparents join the same app with a code.',
    why:
      'Many older people live alone, and their families call to ask the same things: how are you, did you take your pills. Kiblo, TRACE and SMASH were built first and looked for users later. Hilo started the other way round: the customer first, then the code.',
    what: 'Today at a glance, health and documents for the family; a code and one-tap pill reminders for the grandparents; a family book written together and printed at 30.',
    built: 'I design and build it. Designed in Figma, built with Expo, React Native and TypeScript. Supabase in Frankfurt with row level security. Edge Functions: Claude Sonnet writes a page from dictation, Talk to Hilo answers by voice (Claude and Azure), and Stripe takes the printed album (Apple Pay and cards); the album is laid out by hand and printed by Prodigi.',
    decisions: [
      {
        title: 'One app, not two',
        detail:
          'Grandparents and relatives didn’t understand an app with two sides or which button to press first. Version 1.2 is one family app: the grandparents join it with a six-digit code and see the same screens with bigger text.',
      },
      {
        title: 'Documents only the family can open',
        detail:
          'Medical papers are encrypted end to end with a family key that lives on the family’s phones. Ask Hilo searches them on the phone, so the server never reads them.',
      },
      {
        title: 'A physical book, outside in-app purchase',
        detail:
          'Apple’s in-app purchase is for digital goods, so the printed album is paid with Stripe’s payment sheet (Apple Pay, card, iDEAL). A webhook marks the order paid; the cost per book was checked against Prodigi before setting the price.',
      },
      {
        title: 'Pills as alarms, not a list',
        detail:
          'Most people take five or six pills together after a meal. Pills are grouped by time of day: one reminder per group and one tap marks them all as taken.',
      },
      {
        title: 'The book does not invent',
        detail:
          'Hilo writes a page only from what you said, and you read it before saving. Health data is never a guess from a model.',
      },
    ],
    stack: ['Expo', 'React Native', 'TypeScript', 'Supabase', 'Claude API', 'Stripe'],
    seed: 507,
    data: [
      'Research: in Cádiz (2020), 32% of calls to the alarm-button service were people who wanted to talk, not emergencies; 60% of users lived alone.',
    ],
    link: 'https://apps.apple.com/app/id6822277860',
    linkLabel: 'Open on the App Store',
  },
  {
    slug: 'stackd',
    index: '02',
    name: 'StackD',
    role: 'Founder',
    tagline: 'A store of animated interface components, in React and Figma',
    status: { text: 'Live at stackd.codes', tone: 'ok' },
    tag: 'Founder · Design Engineer',
    image: {
      src: '/design/stackd-launch.webp',
      w: 2400,
      h: 1350,
      alt: 'The StackD logo surrounded by its components: Bot, voice memo, heat word, dot morph, card swap, before / after, spending ring and stacked bars',
      size: 'large',
    },
    blurb:
      'A store of animated interface components in React and Tailwind. The newest ones are made for online shops: a lookbook with pages you turn, a product page, an order tracker and a full shop dashboard. Most of the code is free, and the Figma files come with StackD Pro.',
    why:
      'Designers and developers keep rebuilding the same small pieces of interface, and most free components look the same. I wanted a few with more care in the motion, ready in both Figma and code.',
    what:
      'Lookbook, Swatch fan, Size guide, Product page, Order tracker and Atelier, a shop dashboard laid out like a fashion magazine.',
    built:
      'Solo. The components are React, TypeScript and Tailwind with no other libraries. The store is Next.js on Vercel, with Polar for payments and Supabase for downloads. I wrote the plugins that build the Figma files, with their variants and states.',
    decisions: [
      {
        title: 'Agents are customers too',
        detail:
          'A shadcn registry and an MCP server serve the same components as the store. With a Pro key, a developer can ask Claude or Codex for the lookbook and get the code without leaving the editor.',
      },
      {
        title: 'One plan, one key',
        detail:
          'StackD Pro is one yearly plan, paid through Polar. Its key opens the Pro components, the Figma files and the code through the MCP server. Free code only asks for an email, so nobody has to create an account.',
      },
      {
        title: 'A page that turns like paper',
        detail:
          'In the lookbook the fold follows your finger and the page stays tied to the spine, so it never stretches. My first version jumped when the page landed, because the shadows disappeared at once. Now they fade out before it lands.',
      },
      {
        title: 'Only what is on screen moves',
        detail:
          'Parts of the store dropped to about 35 frames per second when I tested with a slowed-down processor. Now previews stop when they leave the screen, and the same test on my local build runs at 60.',
      },
    ],
    stack: ['React', 'TypeScript', 'Tailwind', 'Next.js', 'MCP', 'Figma Plugin API', 'Polar', 'Supabase'],
    seed: 418,
    link: 'https://www.stackd.codes',
    linkLabel: 'Open store',
  },
  {
    slug: 'casa',
    index: '03',
    name: 'Casa',
    role: 'Backend, data & agents',
    tagline: 'AI agents that check a rental listing before you pay the deposit',
    status: { text: 'Hackathon, team of three', tone: 'accent' },
    tag: 'Hackathon · Backend & AI',
    blurb:
      'Before you pay the deposit on a flat in Spain, Casa checks the listing: the size against Catastro, the price against the official rent index, the deposit and fees against the law, and signs of a scam. It drafts an email to the landlord that only sends when you approve it.',
    why:
      'Renters find out the flat is smaller, or the fees are illegal, after they have paid. The data to check it is public, but nobody checks it by hand.',
    team:
      'Built in 6 days for the Open Agent Hackathon 2026 with Juna Han (product, UX, web app, video) and Ayoub Arramdani (API, deploy, contract PDFs), a remote team across different countries. We split the work, reviewed each other’s pull requests and agreed on what went into the demo.',
    what:
      'A planner agent sends each check to a specialist agent (size, price, law, photos, scams), and a critic agent goes over every finding. If confidence is low, it asks a person to review.',
    built:
      'My part: the backend, the data and the agents. TypeScript and Node, Nemotron through NVIDIA NIM, Catastro live, and the official SERPAVI rent index queried through Zetaris. Built in Cursor with Claude Code.',
    decisions: [
      {
        title: 'The critic drops anything without a source',
        detail:
          'Every finding needs a quote or a data source. With the real model, the critic caught an invented “0 months” guarantee and explanations with no citation.',
      },
      {
        title: 'The price is checked on the real size',
        detail:
          'The demo flat was listed as 72 m², Catastro says 56. By the listing the rent looked normal; on the real size it was 25.9 €/m², above the district’s 75th percentile (21.78).',
      },
      {
        title: 'If the data source is down, it says so',
        detail:
          'When Zetaris is not available, Casa uses a local copy of the rent index and writes it in the trace, so the renter knows where each number came from.',
      },
    ],
    stack: ['TypeScript', 'Node', 'NVIDIA Nemotron', 'Zetaris', 'Catastro API', 'Cursor'],
    seed: 344,
    video: 'https://iframe.mediadelivery.net/embed/778121/debca8ee-f5de-4942-a2b8-5c995c3658e0',
    link: 'https://github.com/lopezsellesarnau-cmd/before-you-pay',
    linkLabel: 'Open repository',
  },
  {
    slug: 'aithority',
    index: '04',
    name: 'Aithority',
    role: 'Cofounder & developer',
    tagline: 'EU AI Act compliance for companies that use AI',
    status: { text: 'May to Oct 2026', tone: 'accent' },
    tag: 'Cofounder · Product Engineer',
    blurb:
      'EU AI Act compliance for companies using AI in hiring, credit or biometrics. It inventories every system, classifies its risk, and produces dated evidence a client will accept.',
    why:
      'Startups and scale-ups using AI need to audit their AI systems and know whether they comply with the EU AI Act. Our audits flagged tools like Cursor and Chinese AI models as compliance risks.',
    usedBy:
      'Tested with companies in the Lanzadera accelerator, such as LaiaDesk. I ran the conversations with founders about their problems myself.',
    what:
      'EU AI Act compliance for companies using AI in HR, credit or biometrics: inventory, Annex III risk, dated evidence. The company was accepted into Lanzadera in Spain. I built backend, frontend, integrations, classification and UI.',
    built:
      'I built product, UI, classification and backend. Next.js, Node, Microsoft 365 / Google Workspace / provider admin APIs, Claude Haiku for a suggested class, Turso after Render’s disk kept wiping state.',
    decisions: [
      {
        title: 'Time-to-value was over seven minutes',
        detail:
          'Creating an AI system was a long, complex flow. I cut it to a three-step onboarding: connect Microsoft 365, Google Workspace, or an Anthropic / OpenAI admin API key; auto-create the system; suggest a classification (Claude Haiku); a human confirms; then the dashboard.',
      },
      {
        title: 'The engine suggests. A human confirms.',
        detail:
          'Haiku proposes the class via API. The customer confirms. Selling fully automatic compliance would fail the first serious legal question.',
      },
      {
        title: 'UI is a large popup, editorial-minimal',
        detail:
          'Intentional: one focused surface at a time, not a dense admin grid. Time-to-value and trust over chrome.',
      },
      {
        title: 'A PDF the customer can send',
        detail:
          'Classification alone does not close a deal. The product exports a PDF the company can send to their client as evidence they are working the Act.',
      },
      {
        title: 'Departments vanished on every reload',
        detail:
          'Render’s filesystem is wiped on cold start and redeploy. Data lived there, so created departments disappeared. I did not buy a higher Render tier — I moved the database to Turso.',
      },
    ],
    stack: ['Next.js', 'Node / Express', 'Turso', 'Microsoft Graph', 'Claude Haiku', 'AI Act · Annex III'],
    seed: 655,
    link: 'https://www.aithority.com.es',
    linkLabel: 'Open landing',
  },
  {
    slug: 'kiblo',
    index: '05',
    name: 'Kiblo',
    role: 'Founder',
    tagline: 'Scan the dog food, portion the meal, reorder in time',
    status: { text: 'Live on the App Store', tone: 'ok' },
    tag: 'Product Engineer',
    blurb:
      'A weekly habit app for dog owners: scan the food bag already in the cupboard, portion the meal from the dog’s weight, and reorder before it runs out.',
    why:
      'Food-scanner apps stop at a score and trackers stop at a log. None connected the bag in the cupboard to the right portion and the next order.',
    usedBy: 'Live on the App Store in the US and Canada.',
    what:
      'A weekly habit product: scan the bag already in the cupboard, portion from the dog, reorder before it runs out. Live on the App Store in the US and Canada. I am getting the first users through social media and building in public — not waiting for the listing to do the distribution.',
    built:
      'Solo. Expo 57, React Native, Firebase, RevenueCat. I lock product and constraints; AI implements in loops (conditions, then fix what failed); I reject and ship.',
    decisions: [
      {
        title: 'Feeding tips are a rule engine, not an LLM call',
        detail:
          'The first plan was an LLM for every tip. A wrong answer about a dog’s health is worse than a missing one, and it has a per-call cost. I built a deterministic engine instead.',
      },
      {
        title: 'Home stays a bowl — details live on the bowl',
        detail:
          'Home was getting noisy. I redesigned so the homepage stays clean. Feeding tips, details and extras sit on the bowl’s detail screen, not on home.',
      },
      {
        title: 'Plans use real US recipes, not generated meals',
        detail:
          'Creating a plan means choosing meals that already exist in a US dog-food catalogue. Not an LLM suggestion of a recipe.',
      },
      {
        title: 'Grams per day from the RER formula vets use',
        detail:
          'Daily amount comes from Resting Energy Requirement: age, weight, activity, meals per day. Not a model guess.',
      },
      {
        title: 'RevenueCat “valid credentials” was a bundle ID',
        detail:
          'The In-App Purchase key in App Store Connect was created and valid. RevenueCat said the credentials were valid and still could not connect. The App Bundle ID was not exactly the one on the app.',
      },
    ],
    stack: ['Cursor', 'Claude', 'React Native', 'Expo SDK 57', 'TypeScript', 'Firebase', 'RevenueCat'],
    seed: 418,
    link: 'https://apps.apple.com/app/id6802237827',
    linkLabel: 'Open on the App Store',
  },
  {
    slug: 'f1-strategy-agent',
    index: '06',
    name: 'F1 Strategy Agent',
    role: 'Solo project',
    tagline: 'Race strategy from real Formula 1 lap data',
    status: { text: 'Open source', tone: 'ok' },
    tag: 'Machine Learning',
    blurb:
      'A race-strategy model trained on real F1 telemetry: it predicts lap time from tyre compound and wear, evaluated on a Grand Prix it never saw, then simulates pit strategy on a real-traced circuit.',
    why:
      'To learn ML on data I actually care about, and to film the build for social media.',
    usedBy:
      'People watching the build videos asked for the code in the comments, so I open-sourced the repo.',
    what:
      'A RandomForest model trained on real FastF1 lap data (Jeddah + Bahrain), evaluated on Suzuka — a race the model never trained on. Renders a self-contained HTML report with an animated pit-strategy simulation on a real-traced Suzuka circuit, not a generic track shape. Built while filming the build in public; went open source because people watching asked for the repo.',
    built:
      'Python, FastF1 API, pandas, scikit-learn. Later extended into a companion data-engineering pipeline: real ingestion, SQLite staging and marts, automated data-quality checks, CI — turning the same real race data into a proper pipeline story, not just a model.',
    decisions: [
      {
        title: 'A naive model failed across circuits — MAE 3.49s',
        detail:
          'Raw lap time confuses "different circuit" with "tyre wear": Bahrain and Miami have very different base pace regardless of tyres. Predicting the delta over each circuit’s own baseline instead dropped the error to 0.73s.',
      },
      {
        title: 'Train on two races, test on one the model never saw',
        detail:
          'Trained on Jeddah and Bahrain, evaluated on Suzuka — a genuine generalization check, not the same race scored twice.',
      },
      {
        title: 'The track is real geometry, not a rounded blob',
        detail:
          'Suzuka’s centerline is sampled from a public track map via the SVG’s own getPointAtLength()/getScreenCTM(), including the real figure-8 crossover — not hand-drawn.',
      },
      {
        title: 'From a model to a pipeline',
        detail:
          'The same FastF1 data now also feeds a separate, tested SQL pipeline (staging → marts, 5 data-quality checks, CI) — one real dataset, two real projects.',
      },
    ],
    stack: ['Python', 'FastF1 API', 'scikit-learn', 'RandomForest', 'pandas', 'SQL / SQLite'],
    seed: 261,
    link: 'https://github.com/lopezsellesarnau-cmd/F1-Strategy-Agent',
    linkLabel: 'Open repository',
  },
  {
    slug: 'dross',
    index: '07',
    name: 'Dross',
    role: 'Founder',
    tagline: 'Catches when your frontend and backend stop agreeing',
    status: { text: 'Open source', tone: 'ok' },
    tag: 'Software Engineer',
    blurb:
      'A Mac app and CLI that catches the moment your frontend and backend stop agreeing on their contract — built for a solo team shipping with AI, not another PR-time cloud linter.',
    why:
      'My own projects kept shipping bugs that were valid code with the wrong meaning: a dead endpoint, demo data in production, a backend that required a token the app never sent.',
    usedBy:
      'Me, on TRACE and Aithority, where it caught real drift. Open source and shared on social media.',
    what:
      'Finds when your client and your backend stop agreeing. Notarized Mac app plus CI CLI. Built for a solo/full-stack team deploying with AI assistance — not another PR-time cloud linter.',
    built:
      'SwiftUI + TypeScript CLI. Compiler API, not regex. Golden corpus: 100% precision and recall or CI fails. Ed25519 licences, verified offline. Caught real drift in TRACE and Aithority.',
    decisions: [
      {
        title: 'Contract drift is the one-liner',
        detail:
          'The failure is two sides of one system that stopped agreeing. That is what PR-time single-repo tools do not check.',
      },
      {
        title: 'AST over regex, eval over a demo',
        detail:
          'Compiler API killed a false-positive class. The corpus makes the improvement permanent instead of a vibes demo.',
      },
    ],
    stack: ['SwiftUI', 'macOS', 'TypeScript', 'TS compiler API', 'Ed25519'],
    seed: 222,
    link: 'https://github.com/lopezsellesarnau-cmd/dross',
    linkLabel: 'Open repository',
  },
  {
    slug: 'ukraine-war-tracker',
    index: '08',
    name: 'Ukraine War Tracker',
    role: 'Solo project',
    tagline: 'Daily Russian losses, as claimed by Ukraine',
    status: { text: 'Live, updated daily', tone: 'ok' },
    tag: 'Data · Software Engineer',
    blurb:
      'A daily tracker of Russian equipment and personnel losses in the war in Ukraine. The figures are claimed by Ukraine’s General Staff, not independently verified, and the site labels them that way.',
    why:
      'My passion for geopolitics and the need to know what is happening and why. I want people in Europe to see the scale of this war, and what we could face if it stops being someone else’s problem.',
    what:
      'Fetches the daily report from the russianwarship.rip API, stores it in SQLite, serves it with FastAPI and shows it on a minimal HTML/CSS/JS page with a Chart.js line chart. A GitHub Action updates it every day.',
    built:
      'Python, FastAPI, SQLite, HTML/CSS/JS, Chart.js, GitHub Actions, Vercel. Every decision is in DECISIONS.md.',
    decisions: [
      {
        title: 'Vercel cannot write to disk',
        detail:
          'A GitHub Action runs the fetch every day at 12:00 UTC and commits the database, so the data arrives with the code and Vercel only reads it.',
      },
      {
        title: 'No duplicates from the start',
        detail:
          'One row per day and category with (date, category) as the primary key and INSERT OR REPLACE. Running the fetch twice never duplicates a day, a bug I had to fix later in the job tracker.',
      },
      {
        title: 'The history came 50 days at a time',
        detail:
          'The history endpoint is paginated, so the backfill moves the offset forward until a page comes back with fewer than 50 days.',
      },
      {
        title: 'Total, not daily noise',
        detail:
          'I store both the total and the daily increase, because recalculating increases breaks on days the source skipped. The chart shows the cumulative total: four years of daily numbers are unreadable, the total shows the trend.',
      },
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'Chart.js', 'GitHub Actions'],
    seed: 612,
    link: 'https://ukraine-war-tracker.vercel.app',
    linkLabel: 'Open live site',
  },
]

export type LightProject = {
  name: string
  tagline: string
  status: string
  what: string
  built: string
  stack: string[]
  seed: number
  link?: string
}

export const LIGHT: LightProject[] = [
  {
    name: 'Louvr Labs',
    tagline: 'Ranking & reporting platform for Meta Ads',
    status: 'In production',
    what: 'Weekly Meta Ads report by email. Rules rank ads (Scale / Pause / Hold / Refresh); Claude writes the insight on top of that ranking. In production with real clients.',
    built: 'Solo. OAuth, Meta Ads API, Python, Make.com. Rules first — the model does not replace the rank.',
    stack: ['OAuth', 'Meta Ads API', 'Python', 'Claude (Sonnet) API', 'Make.com'],
    seed: 322,
  },
  {
    name: 'ai-act-eval',
    tagline: 'Open, honestly-evaluated EU AI Act risk classifier',
    status: 'Open source · public repo',
    what: 'Two-layer EU AI Act risk classifier: deterministic rules, then an LLM-as-judge that degrades with no API key.',
    built: '43 labelled cases citing the article. Rules 86% overall, 0% on emotion-context; combined tier-acc 100%. TypeScript eval harness.',
    stack: ['TypeScript', 'LLM-as-judge', 'Eval harness', 'Open source'],
    seed: 419,
    link: 'https://github.com/lopezsellesarnau-cmd/ai-act-eval',
  },
  {
    name: 'Volea',
    tagline: 'Booking SaaS for padel clubs — courts, leagues, payments.',
    status: 'Live — deployed',
    what: 'Padel-club booking: court timeline, leagues, public booking. Stripe Connect so money goes to the club, not through Volea.',
    built: 'Solo. Next.js, Supabase, Stripe Connect, Vercel.',
    stack: ['Next.js', 'Supabase', 'Stripe Connect', 'TypeScript', 'Vercel'],
    seed: 803,
  },
]

export const TOOLKIT: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'Python', 'Dart', 'JavaScript', 'SQL'] },
  { group: 'Frameworks', items: ['Next.js', 'React', 'React Native', 'Flutter', 'Node / Express', 'SwiftUI'] },
  { group: 'Data & infra', items: ['Firebase', 'SQLite', 'Vercel', 'Render', 'Make.com'] },
  { group: 'Integrations', items: ['Stripe Connect', 'Meta Ads API', 'Microsoft Graph', 'OAuth', 'OpenAI / Anthropic Admin APIs'] },
  { group: 'Craft', items: ['Product design', 'App Store shipping', 'End-to-end ownership', 'Short-form content & distribution', 'Design · build · ship'] },
  { group: 'Design', items: ['Design systems', 'Visual identity', 'Typography', 'UI / Interaction', 'Figma → code', 'Motion', 'Procedural graphics'] },
  { group: 'AI', items: ['Claude API', 'Prompt Engineering', 'LLM orchestration', 'RAG', 'AI Agents', 'Voice AI', 'Eval design', 'LLM-as-judge'] },
  { group: 'Governance', items: ['EU AI Act', 'Risk classification · Annex III', 'Auditability', 'Evidence logs', 'Deterministic rules over LLM'] },
  { group: 'ML', items: ['scikit-learn', 'RandomForest', 'Evaluation', 'Feature engineering', 'Reproducible reports'] },
]

export type Credential = { name: string; issuer: string; date: string; link?: string }

export const CREDENTIALS: Credential[] = [
  {
    name: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: 'Aug 2026',
  },
  {
    name: 'Introduction to Generative AI',
    issuer: 'Google Cloud',
    date: 'Aug 2026',
    link: 'https://www.skills.google/paths/118',
  },
  {
    name: 'Introduction to Large Language Models',
    issuer: 'Google Cloud',
    date: 'Aug 2026',
    link: 'https://www.skills.google/paths/118',
  },
  {
    name: 'Introduction to Responsible AI',
    issuer: 'Google Cloud',
    date: 'Aug 2026',
    link: 'https://www.skills.google/paths/118',
  },
]

export type Education = { school: string; program: string; detail: string; date: string; link?: string }

export const EDUCATION: Education[] = [
  {
    school: 'University of Helsinki',
    program: 'Programming MOOC (Python) — in progress',
    detail: 'Self-paced, university-affiliated introductory CS curriculum.',
    date: '2026',
    link: 'https://programming-26.mooc.fi',
  },
  {
    school: 'EASD Alcoy',
    program: 'Plastic Arts Technician and Layout Assistant for Printed Graphic Products',
    detail: 'Design school — where the visual-design half of the work comes from.',
    date: 'Sept 2021 – June 2023',
  },
]

export const HOW_I_WORK = {
  eyebrow: 'How I work',
  title: 'Loop engineering. Lock the conditions. Own the product.',
  lead:
    'I do not send the model one long prompt and hope the result is right. I run loops with AI: build against explicit conditions; if they fail, inspect why, then rebuild. I own the constraints and the ship. The model does not.',
  points: [
    {
      title: 'Loops, not a lucky prompt',
      detail:
        'Each loop has conditions that must hold (tests, a visual lock, a rule that must not be faked). If they are not met, the next pass is “why did this fail?” then a correct build — not a longer prompt. Claude, Cursor, or whatever the job uses: same loop.',
    },
    {
      title: 'Problems first, then the stack',
      detail:
        'Kiblo: no LLM for feeding advice; RER for grams; real US recipes in the plan; home stays a bowl. Aithority: seven-minute setup down to a three-step confirm flow; Turso when Render’s disk wiped departments. Dross: compiler API, not regex.',
    },
    {
      title: 'Team outcomes, not a founder pitch',
      detail:
        'Solo shipping is proof I can carry a surface. On Aithority I owned product and engineering and talked to founders about their problems. The job I want is the same split on a team: design and code, same person, shipped software.',
    },
  ],
}

/** One-liners — not a second gallery. Copy taken from existing case blurbs. */
export const OTHER_WORK: { name: string; line: string; link?: string }[] = [
  {
    name: 'Louvr Labs',
    line: 'Meta Ads ranking & weekly reports — rules first, Claude on the insight. In production with real clients.',
  },
  {
    name: 'Volea',
    line: 'Padel-club booking SaaS (courts, leagues, Stripe Connect to the club). Built end to end and deployed.',
  },
  {
    name: 'TRACE',
    line: 'Privacy iOS — breach scan, exposure score, broker removals. Live on the App Store, US only.',
    link: 'https://github.com/lopezsellesarnau-cmd/trace-app',
  },
  {
    name: 'ai-act-eval',
    line: 'Open AI Act risk classifier with a labelled eval (43 cases). Rules 86% overall; combined tier-acc 100%.',
    link: 'https://github.com/lopezsellesarnau-cmd/ai-act-eval',
  },
]

export const CONTACT = {
  eyebrow: 'Netherlands · EU citizen, open to relocation',
  title: "Let's talk",
  cta: 'Email me',
  note: 'Product Designer. GitHub, LinkedIn, and CV below.',
}

/* ── Skills · Abilities · Milestones — one section, three registers ──────────
   Skills: the concrete stack. Abilities: what I can carry end to end.
   Milestones: dated proof, newest first. Kept honest — see the vault. */

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Top skills', items: ['Python', 'JavaScript', 'TypeScript', 'HTML / CSS', 'React', 'React Native / Expo', 'Next.js', 'FastAPI', 'SQL / SQLite', 'Firebase'] },
  { group: 'Design', items: ['UX / UI', 'Figma', 'Design systems', 'Figma → code'] },
  { group: 'AI tools', items: ['Claude (Anthropic)', 'Cursor', 'Codex'] },
]

export const ABILITIES: { title: string; detail: string }[] = [
  {
    title: 'Build both sides: interface and backend',
    detail: 'From the Figma screen to the API and the database behind it, and the move off a platform when it fights the product (Render → Turso on Aithority).',
  },
  {
    title: 'Run AI in loops against locked constraints',
    detail: 'Conditions first — tests, a visual lock, a rule that must not be faked — then rebuild what failed. I own the constraints and the ship; the model does not.',
  },
  {
    title: 'Ship to the App Store solo',
    detail: 'Subscriptions, privacy manifests and Apple review, carried end to end on Kiblo.',
  },
  {
    title: 'Design the product and its visual system — no handoff',
    detail: 'Interface, identity, typography and motion, then the code that ships it. I do not need a designer to put a product in front of users.',
  },
  {
    title: 'Distribute what I build',
    detail: 'Short-form video, written, recorded and published solo. The F1 repo went public because viewers asked for the code.',
  },
]

/* ── Exploded-stack diagrams — each project (and the hero) as a layered
   blueprint, top layer first. `side` places the callout label; `texture`
   is the plate's surface treatment. ─────────────────────────────────────── */

export type StackLayer = {
  label: string
  desc: string
  side: 'left' | 'right'
  texture?: 'grid' | 'dots' | 'pins' | 'plain'
  href?: string
}

/* The exploded-stack illustration builds its layers from CASES (see work.tsx). */

export type Milestone = { date: string; title: string; detail?: string }

// Oldest first: the milestones row reads left to right like a timeline.
export const MILESTONES: Milestone[] = [
  { date: '2024–2026', title: '~2 years at Deutsche Post / DHL, Paderborn', detail: 'Full-time logistics operations in the DACH region. Alongside it, my own Shopify store for the Netherlands and Germany.' },
  { date: 'May 2026', title: 'Cofounded and developed Aithority', detail: 'EU AI Act compliance SaaS, accepted into Lanzadera. Tested with accelerator companies such as LaiaDesk. Until Oct 2026.' },
  { date: 'Sep 2026', title: 'Kiblo live on the App Store (US & Canada)', detail: 'Approved and released after one revision.' },
  { date: 'Oct 2026', title: 'Started Hilo', detail: 'The family app for looking after grandparents. iPhone and iPad.' },
  { date: 'Oct 2026', title: 'Open Agent Hackathon 2026', detail: 'Built Casa in 6 days with a remote team of three: agents that check a rental listing before you pay.' },
  { date: 'Nov 2026', title: 'StackD, a UI component store', detail: 'Components with React code and Figma files, free and paid, at stackd.codes.' },
  { date: 'Nov 2026', title: 'Hilo in App Store review', detail: 'Cofounder & CTO. iPhone app for families and their grandparents.' },
  { date: 'Dec 2026', title: 'Hilo live on the App Store', detail: 'iPhone and iPad, in English, Spanish and Dutch.' },
]
/**
 * One strong, readable highlighter per project (redesign 27 nov 2026, vault Portfolio/08-rediseno-indice-plan).
 * The index paints each name with its band; the cover's blurred shape mixes them. Minor projects have none (grey).
 */
export const PROJECT_COLORS: Record<string, { band: string; text: string }> = {
  hilo: { band: '#9ED48C', text: '#141310' },
  stackd: { band: '#E2463C', text: '#FFFFFF' },
  aithority: { band: '#F3C741', text: '#141310' },
  kiblo: { band: '#6DC6CF', text: '#141310' },
}

/**
 * Scope of work, on a project's overview sheet (8 dec 2026). Only what the case study above backs up.
 */
export const SCOPE: Record<string, string[]> = {
  hilo: ['Product strategy', 'User research', 'Information architecture', 'UI design in Figma', 'Design system', 'Motion', 'iPhone app', 'Print layout'],
  stackd: ['Component design', 'Motion', 'Figma files and plugins', 'Store and checkout', 'Registry and MCP server', 'Brand'],
  casa: ['Agents', 'Data sources', 'Backend and API', 'Team of three'],
  aithority: ['Product', 'UI design', 'Onboarding', 'Classification engine', 'Backend and integrations'],
  kiblo: ['Product design', 'UI design', 'Rule engine', 'Subscriptions', 'App Store release'],
  'f1-strategy-agent': ['Machine learning', 'Evaluation', 'Track visualisation', 'Data pipeline', 'Short-form video'],
  dross: ['Product', 'Mac app', 'CLI', 'Static analysis', 'Notarisation'],
  'ukraine-war-tracker': ['Data pipeline', 'Report design', 'Deploy'],
}
