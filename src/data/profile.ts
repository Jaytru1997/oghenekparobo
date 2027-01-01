export interface FaceMetrics {
  /** Normalized dimensions matching 756x1024 viewBox */
  viewBoxWidth: number
  viewBoxHeight: number
  leftEye: { cx: number; cy: number; rx: number; ry: number }
  rightEye: { cx: number; cy: number; rx: number; ry: number }
  skinTone: string
  robotEyeRed: string
  shutterColor: string
}

export interface ProjectItem {
  id: string
  name: string
  shortSummary: string
  humanSummary: string
  quote?: string
  status?: string
  ctaLabel?: string
  ctaUrl?: string
  techStack: string
  diagram?:
  | 'runwise'
  | 'hub'
  | 'xelfuel'
  | 'sabiwaka'
  | 'sabiwaka-mobile'
  | 'tcpri'
  | 'competelligence'
  | 'auditelligence'
  | 'japar'
  | 'aetherflow'
  terminalOutput: string
  featured?: boolean
  showInTechie?: boolean
  showInHumanRow?: boolean
}

export interface StackCategory {
  id: string
  label: string
  items: string[]
}

export interface ServiceItem {
  id: string
  keyNum: number
  keyLabel: string
  title: string
  summary: string
  whatYouGet: string[]
  bestFor: string[]
  pricing: string
  contactTopic: string
  terminalOutput: string
}

export interface TalkTopic {
  title: string
  topic: string
}

export interface SocialLink {
  label: string
  url: string
}

export interface RoleBand {
  id: string
  word: string
  tail: string
  theme: 'paper' | 'bone' | 'ink'
  wordColor: 'red' | 'ink' | 'white'
  slice: 'top' | 'mid' | 'bottom'
  initialMachine: boolean
}

/**
 * Coordinates updated after chroma-keying & pixel-aligning human.png and machine.png
 * to exact 756x1024 dimensions.
 */
export const FACE_METRICS: FaceMetrics = {
  viewBoxWidth: 756,
  viewBoxHeight: 1024,
  leftEye: { cx: 256, cy: 500, rx: 56, ry: 34 },
  rightEye: { cx: 498, cy: 499, rx: 56, ry: 34 },
  skinTone: '#8C5334',
  robotEyeRed: '#E0402F',
  shutterColor: '#262826',
}

export const PROFILE = {
  name: 'Oghenekparobo Onosemuode',
  shortName: 'Oghenekparobo',
  wordmark: 'OGHENEKPAROBO',
  moniker: 'Full-Stack Engineer',
  siteUrl: 'https://oghenekparobo.lesous.ng',
  terminalUser: 'kparobo@workspace',
  email: 'kparaboj@gmail.com',
  location: 'Nigeria, available worldwide',
  copyright:
    '© 2026 Oghenekparobo Onosemuode. Built with React and unreasonable optimism.',
  portraitPath: '/images/hero-portrait.png',
  speakingPortraitPath: '/images/speaking-portrait.png',
  humanFacePath: '/images/human.png',
  machineFacePath: '/images/machine.png',
  audioPath: '/audio/profile-voiceover.mp3',
} as const

export const ENTRY_COPY = {
  human: {
    titleLines: ['WHICH', 'SIDE', 'OF ME'],
    heading: 'HUMAN',
    desc: 'Full-stack systems, multi-LLM AI and Web3 protocols, built with precision.',
    ctaDesktop: 'View the portfolio',
    ctaMobile: 'Human',
  },
  machine: {
    tag: PROFILE.moniker,
    titleLines: ['DO YOU', 'MEET', 'FIRST?'],
    heading: 'TECHIE',
    desc: 'The same story, laid out like a codebase you can explore.',
    ctaDesktop: 'Open the workspace',
    ctaMobile: 'Techie',
  },
} as const

export const HUMAN_HERO = {
  headlineTopMuted: 'REFUSE',
  headlineTopSolid: 'TO',
  headlineBottom: 'BE SMALL.',
  lead: "I'm Oghenekparobo Onosemuode. I build full-stack systems, multi-LLM AI and Web3 protocols.",
  primaryCta: 'Book a conversation',
  secondaryCta: 'See what I am building',
  credentials: [
    {
      label: 'Full-Stack Software Engineer',
      value: 'Web, AI & Production Systems',
    },
    {
      label: 'Building at',
      value: 'Lesous Technology LTD',
      url: 'https://lesous.ng',
    },
  ],
} as const

export const ROLE_BANDS: RoleBand[] = [
  {
    id: 'engineer',
    word: 'ENGINEER',
    tail: 'by discipline',
    theme: 'paper',
    wordColor: 'red',
    slice: 'top',
    initialMachine: false,
  },
  {
    id: 'architect',
    word: 'ARCHITECT',
    tail: 'by instinct',
    theme: 'bone',
    wordColor: 'ink',
    slice: 'mid',
    initialMachine: false,
  },
  {
    id: 'builder',
    word: 'BUILDER',
    tail: 'by craft',
    theme: 'ink',
    wordColor: 'white',
    slice: 'bottom',
    initialMachine: false,
  },
]

export const PROFILE_NARRATION =
  "Mr. Oghenekparobo Onosemuode is a trailblazing tech visionary and esteemed founder of Lesous Technology LTD, whose unparalleled expertise is transforming Nigeria's innovation landscape. A certified Software Engineer with a BSc in Medical Biochemistry and a Master's in Cryptography in view, he commands global authority, having won multiple awards in cryptocurrency, Web3, AgriTech, and FinTech hackathons worldwide and consulting at RocketDevs as a top 1 percent AI and Distributed Systems Engineer. As Director of Media at The True Worshipers Nation Church, he drives technological excellence with brilliance in system design, consulting for organizations like Transcorp Nigeria, where he trained staff in IT. Mr. Oghenekparobo Onosemuode is married to his delightful wife, DTh. Mrs. Anita Onosemuode, and blessed with a son, Machshevet-El Efemena Oghenekparobo. His groundbreaking innovations empower businesses across Nigeria and in the Diaspora, mentoring young tech enthusiasts to shape the future. With boundless vision and faith, Mr. Onosemuode ignites progress. Please welcome a true titan of technology."

export const BIO_COPY = {
  manifesto:
    'My journey runs from Medical Biochemistry to Cryptography, AI and distributed systems — building at Lesous Technology, consulting globally, training teams like Transcorp Nigeria, and mentoring young builders across Africa and the Diaspora.',
  punchline: 'We fit laugh, but the architecture must still make sense.',
} as const

export const BELIEF_COPY = {
  lines: ['AFRICA SHOULD NOT ONLY', 'CONSUME TECHNOLOGY.'],
  subtitle: 'We should build, own and shape systems worthy of global trust.',
} as const

export const IDE_FILES = [
  { name: 'src', depth: 0, folder: true },
  { name: 'relay', depth: 1, folder: true },
  { name: 'createNextRelayHandler.ts', depth: 2, active: true },
  { name: 'sse', depth: 1, folder: true },
  { name: 'indexedDb.ts', depth: 2, folder: false },
  { name: 'components', depth: 1, folder: true },
  { name: 'LiveChatWidget.tsx', depth: 2, folder: false },
  { name: 'AdminLiveChat.tsx', depth: 2, folder: false },
  { name: 'audio', depth: 1, folder: true },
  { name: 'chimeSynth.ts', depth: 2, folder: false },
  { name: 'tests', depth: 1, folder: true },
]

export const IDE_CODE_LINES: Array<{
  num: number
  tokens: Array<{ text: string; kind: 'kw' | 'type' | 'fn' | 'str' | 'prop' | 'pun' | 'dim' }>
}> = [
    {
      num: 1,
      tokens: [
        { text: '// app/api/live-chat/relay/route.ts', kind: 'dim' },
      ],
    },
    {
      num: 2,
      tokens: [
        { text: 'import ', kind: 'kw' },
        { text: '{ ', kind: 'pun' },
        { text: 'createNextRelayHandler ', kind: 'fn' },
        { text: '} ', kind: 'pun' },
        { text: 'from ', kind: 'kw' },
        { text: "'react-concierge-chat/server'", kind: 'str' },
        { text: ';', kind: 'pun' },
      ],
    },
    { num: 3, tokens: [] },
    {
      num: 4,
      tokens: [
        { text: 'export const ', kind: 'kw' },
        { text: '{ ', kind: 'pun' },
        { text: 'GET', kind: 'prop' },
        { text: ', ', kind: 'pun' },
        { text: 'POST ', kind: 'prop' },
        { text: '} = ', kind: 'pun' },
        { text: 'createNextRelayHandler', kind: 'fn' },
        { text: '({', kind: 'pun' },
      ],
    },
    {
      num: 5,
      tokens: [
        { text: '  transport: ', kind: 'prop' },
        { text: "'sse-bidirectional'", kind: 'str' },
        { text: ',', kind: 'pun' },
      ],
    },
    {
      num: 6,
      tokens: [
        { text: '  storage: ', kind: 'prop' },
        { text: "'zero-db-indexeddb'", kind: 'str' },
        { text: ',', kind: 'pun' },
      ],
    },
    {
      num: 7,
      tokens: [
        { text: '  maxAttachmentBytes: ', kind: 'prop' },
        { text: '5 * 1024 * 1024', kind: 'type' },
        { text: ',', kind: 'pun' },
      ],
    },
    {
      num: 8,
      tokens: [
        { text: '  chime: ', kind: 'prop' },
        { text: "'web-audio-synth'", kind: 'str' },
        { text: ',', kind: 'pun' },
      ],
    },
    {
      num: 9,
      tokens: [
        { text: '});', kind: 'pun' },
      ],
    },
    { num: 10, tokens: [] },
    {
      num: 11,
      tokens: [
        { text: '// Client: drop-in widget + staff desk', kind: 'dim' },
      ],
    },
    {
      num: 12,
      tokens: [
        { text: 'export function ', kind: 'kw' },
        { text: 'SupportDesk', kind: 'fn' },
        { text: '() {', kind: 'pun' },
      ],
    },
    {
      num: 13,
      tokens: [
        { text: '  return ', kind: 'kw' },
        { text: '<', kind: 'pun' },
        { text: 'ConciergeChat ', kind: 'type' },
        { text: 'authRoute=', kind: 'prop' },
        { text: '"/api/auth/me" ', kind: 'str' },
        { text: '/>', kind: 'pun' },
        { text: ';', kind: 'pun' },
      ],
    },
    {
      num: 14,
      tokens: [
        { text: '}', kind: 'pun' },
      ],
    },
  ]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'runwise',
    name: 'RUNWISE',
    humanSummary:
      'Multi-tenant enterprise ERP & AI BI SaaS across 9 verified modules: double-entry accounting, POS, Hospital EMR, Atelier & Gemini forecasting.',
    shortSummary:
      '9-phase multi-tenant ERP (61/61 parity checks) with 3-tier outlet gating, double-entry ledgers, Hospital EMR & Gemini 2.5 forecasting.',
    ctaLabel: 'Visit Runwise',
    ctaUrl: 'https://runwise.lesous.ng',
    techStack:
      'Next.js 16.5, React 19, TypeScript 5, Supabase PostgreSQL (RLS & Realtime CDC), Gemini 2.5 Flash, Cloudinary, Bachs.io, PWA',
    diagram: 'runwise',
    terminalOutput:
      'RUNWISE (runwise.lesous.ng). 9-phase multi-tenant ERP, 3-tier RLS gating, Hospital EMR, POS, Gemini 2.5 BI.',
    showInTechie: true,
    showInHumanRow: true,
  },
  {
    id: 'hub',
    name: 'LESOUS HUB',
    humanSummary:
      'Multi-tenant storefront platform & Hub Studio visual editor: 30 WCAG-AA industry templates, custom domains, WhatsApp cart & RunWise ERP sync.',
    shortSummary:
      'Zero-commission storefront engine with 30 WCAG-AA templates, custom domain proxy rewriting, IndexNow isolation & encrypted RunWise sync.',
    ctaLabel: 'Visit Lesous Hub',
    ctaUrl: 'https://hub.lesous.ng',
    techStack:
      'Next.js 16.5 (Turbopack, Proxy), React 19, MongoDB + Mongoose 9, Cloudinary, Bachs.io, IndexNow, Gemini AI, AES-256-GCM',
    diagram: 'hub',
    terminalOutput:
      'LESOUS HUB (hub.lesous.ng). 30 WCAG-AA templates, Hub Studio visual editor, custom domains, RunWise HMAC-v2 sync.',
    showInTechie: true,
    showInHumanRow: true,
  },
  {
    id: 'xelfuel',
    name: 'XELFUEL',
    humanSummary:
      "On-demand downstream energy marketplace with Depot-Isolated XelWallets, Sturges' Rule pump clustering, NRS QR invoices & n8n Twilio IVR dispatch.",
    shortSummary:
      "Depot-isolated XelWallets, Sturges' Rule pump pricing, NRS 7.5% VAT QR invoices, Daily.co 24/7 VoIP & <45s n8n IVR dispatch.",
    ctaLabel: 'Visit Xelfuel',
    ctaUrl: 'https://xelfuel.ng',
    techStack:
      'Next.js 16.2, React 19, Supabase RLS & Realtime, Daily.co WebRTC, n8n, Twilio IVR, NigeriaBulkSMS TTS, Bachs.io / Paystack, jsPDF',
    diagram: 'xelfuel',
    terminalOutput:
      'XELFUEL (xelfuel.ng). Depot-isolated XelWallets, Sturges pump clustering, NRS QR invoices & <45s n8n voice dispatch.',
    showInTechie: true,
    showInHumanRow: true,
  },
  {
    id: 'sabiwaka',
    name: 'SABIWAKA',
    humanSummary:
      'Multi-vendor pharmaceutical e-commerce, telehealth booking & Tiptap CMS with region-routed Stripe/Paystack, Coins wallet, 2FA & RabbitMQ workers.',
    shortSummary:
      'Multi-vendor health marketplace on Next.js 16 + Prisma/MySQL with Daily.co consultations, region-routed Stripe/Paystack & RabbitMQ email queues.',
    ctaLabel: 'Visit SabiWaka',
    ctaUrl: 'https://www.sabiwakanatural.com',
    techStack:
      'Next.js 16.2, React 19, Prisma, MySQL/MariaDB, NextAuth + TOTP 2FA, Daily.co, Stripe, Paystack, RabbitMQ, Tiptap, PostHog',
    diagram: 'sabiwaka',
    terminalOutput:
      'SABIWAKA (sabiwakanatural.com). Multi-vendor health e-commerce, telehealth, Coins wallet & RabbitMQ worker.',
    showInTechie: true,
    showInHumanRow: true,
  },
  {
    id: 'sabiwaka-mobile',
    name: 'SABIWAKA MOBILE',
    humanSummary:
      'Native iOS & Android telehealth app (Expo / React Native) with SecureStore JWT, biometrics, 2FA, specialist directory & Stripe/Paystack Coin wallet.',
    shortSummary:
      'Cross-platform React Native + Expo Router telehealth companion connecting to sabiwakanatural.com with biometric auth & live video bookings.',
    status: 'iOS & Android · Expo',
    techStack:
      'React Native 0.88, Expo SDK 58, Expo Router, TypeScript, Zustand, Expo SecureStore, Local Auth Biometrics, Stripe & Paystack',
    diagram: 'sabiwaka-mobile',
    terminalOutput:
      'SABIWAKA MOBILE (iOS/Android). Expo Router telehealth app, SecureStore + biometrics, Coins checkout & video sessions.',
    showInTechie: true,
    showInHumanRow: true,
  },
  {
    id: 'tcpri',
    name: 'TCPRI LMS',
    humanSummary:
      'Executive accredited LMS with HD Cloudinary classrooms, faculty grading queue, dual USD/NGN Stripe+Paystack ledger & cryptographic QR diploma verification.',
    shortSummary:
      'Accredited masterclass LMS on Next.js 15 + MongoDB with QR certificate verification (/verify/[id]), Recharts dual-currency ledger & custom Joyride tours.',
    status: 'Executive LMS · TCPRI',
    techStack:
      'Next.js 15, React 19, MongoDB Atlas, Mongoose 8, NextAuth JWT, Cloudinary, Stripe (USD), Paystack (NGN), Recharts',
    diagram: 'tcpri',
    terminalOutput:
      'TCPRI LMS. Executive learning platform, QR diploma verification (/verify/[id]), dual USD/NGN Stripe+Paystack ledger.',
    showInTechie: true,
    showInHumanRow: true,
  },
  {
    id: 'competelligence',
    name: 'COMPETELLIGENCE',
    humanSummary:
      'Enterprise LMS, O(1) competence matrix for 10k+ users, Presenton AI slides & SHA-256 WORM ledgers for HD Solutions.',
    shortSummary:
      'O(1) competence matrix for 10k+ employees, AI slide generation streamed to S3, and <200ms Redis classroom sync.',
    status: 'Enterprise · HD Solutions',
    techStack:
      'FastAPI, Async SQLAlchemy 2.0, PostgreSQL 16 (WORM/RLS), Redis 7 Pub/Sub, Next.js 15, AWS App Runner',
    diagram: 'competelligence',
    terminalOutput:
      'COMPETELLIGENCE (HD Solutions). O(1) keyset matrix, Presenton AI slides, SHA-256 WORM audit ledger.',
    showInTechie: true,
    showInHumanRow: true,
  },
  {
    id: 'auditelligence',
    name: 'AUDITELLIGENCE',
    humanSummary:
      'Dual-provider ISO 27001 compliance AI platform (AWS Bedrock + OpenAI) with AVA streaming copilot & Locust load suite.',
    shortSummary:
      'Dual-provider parity across AWS Bedrock and OpenAI with 42% token savings and 500+ concurrent Locust tests.',
    status: 'Enterprise · HD Solutions',
    techStack:
      'FastAPI, AWS Bedrock (Claude 3.5), OpenAI (GPT-4o), Locust, Docker, Pytest',
    diagram: 'auditelligence',
    terminalOutput:
      'AUDITELLIGENCE (HD Solutions). Dual-LLM parity (Bedrock + OpenAI), AVA copilot, ISO 27001 evaluator.',
    showInTechie: true,
    showInHumanRow: true,
  },
  {
    id: 'japar',
    name: 'JAPAR',
    humanSummary:
      'AI-powered UK relocation & mentorship OS using Gemini 2.0 + pgvector RAG. Helped earn a spot in the UK Innovators Fund.',
    shortSummary:
      'Semantic RAG matchmaking with 768-dim Gemini embeddings (<85ms) that helped propel the client into the UK Innovators Fund.',
    ctaLabel: 'Visit Japar',
    ctaUrl: 'https://japar.org',
    techStack:
      'Next.js 14, React 19, Supabase pgvector, Google Gemini 2.0, Daily.co WebRTC, Stripe Connect, TOTP 2FA',
    diagram: 'japar',
    terminalOutput:
      'JAPAR (japar.org). Built unsupervised via RocketDevs -> UK Innovators Fund. Gemini 2.0 + pgvector RAG.',
    showInTechie: true,
    showInHumanRow: true,
  },
  {
    id: 'aetherflow',
    name: 'AETHERFLOW',
    humanSummary:
      'Multi-chain Web3 liquidity router (SettlementRouter.sol) & FlowEngine relayer across Ethereum and Solana.',
    shortSummary:
      'Gas-optimized Solidity router handling USDT quirks, EIP-712 permits, nonce races, and Solana SPL settlements.',
    ctaLabel: 'Inspect Protocol',
    ctaUrl: 'https://github.com/Jaytru1997/AetherFlow-Protocol',
    techStack:
      'Solidity ^0.8.20, Hardhat, Ethers.js, Solana (@solana/web3.js, SPL), Uniswap V3, EIP-712, EIP-1559',
    diagram: 'aetherflow',
    terminalOutput:
      'AETHERFLOW (github.com/Jaytru1997/AetherFlow-Protocol). Multi-chain EVM + Solana FlowEngine relayer.',
    showInTechie: true,
    showInHumanRow: true,
  },
  {
    id: 'edukator',
    name: 'EDUKATOR',
    humanSummary:
      'AI-driven learning PWA & multi-LLM pipeline synthesizing 4,000+ interactive code exercises and DSA tracks.',
    shortSummary:
      'Multi-LLM Gemini + OpenRouter course factory with AST validation and 90% faster curriculum authoring.',
    ctaLabel: 'Visit Edukator',
    ctaUrl: 'https://edukator.lesous.ng',
    techStack: 'Node.js, TypeScript, Gemini 2.0, OpenRouter, AST Parsing, PWA, HubSpot CLI',
    terminalOutput:
      'EDUKATOR (edukator.lesous.ng). Multi-LLM pipeline generating 4,000+ AST-validated interactive exercises.',
    showInHumanRow: true,
  },
  {
    id: 'concierge',
    name: 'CONCIERGE',
    humanSummary:
      'My open-source zero-database live chat & admin desk NPM package for React and Next.js.',
    shortSummary:
      'Zero-database bidirectional SSE live chat widget and multi-session admin desk (<40KB NPM package).',
    quote: '“Live support no suppose cost you a database bill.”',
    ctaLabel: 'Inspect the code',
    ctaUrl: 'https://github.com/Jaytru1997/react-concierge-chat',
    techStack: 'React 18/19, TypeScript 5.5, Next.js App Router, SSE Relay, IndexedDB, Web Audio API',
    terminalOutput:
      'REACT-CONCIERGE-CHAT (npm v1.1.2). Zero-DB SSE relay, IndexedDB history, Web Audio chimes.',
    featured: true,
  },
  {
    id: 'edgeai',
    name: 'EDGEAI MESH',
    humanSummary:
      'Globally distributed autonomous agent network & Vector RAG running natively on Cloudflare Workers.',
    shortSummary:
      'Sub-15ms Vectorize RAG, zero cold starts, MCP tool schemas, and 58% token savings via AI Gateway.',
    ctaLabel: 'Edge Architecture',
    ctaUrl: 'https://edgeai-mesh.cloudflare.workers.dev',
    techStack: 'Cloudflare Workers, Workers AI, AI Gateway, Vectorize, D1, KV, Queues, Hyperdrive, R2',
    terminalOutput:
      'CLOUDFLARE EDGEAI MESH. <15ms Vectorize RAG, 58% cost cut via AI Gateway semantic caching, MCP endpoints.',
  },
  {
    id: 'ai-assistant',
    name: 'AI-ASSISTANT',
    humanSummary:
      'Clean Architecture FastAPI backend with Celery worker cluster, Cal.com API v2 scheduling & AWS Beanstalk CI/CD.',
    shortSummary:
      '100% solo enterprise backend powering async AI orchestration and timezone-aware Cal.com v2 bookings.',
    status: 'Enterprise · HD Solutions',
    techStack: 'FastAPI, Clean Architecture, Celery, Redis, Cal.com API v2, PostgreSQL, Alembic, AWS EB',
    terminalOutput:
      'AI-ASSISTANT-BACKEND (HD Solutions). Clean Architecture FastAPI, Celery cluster, Cal.com API v2.',
  },
]

export const TALK_TOPICS: TalkTopic[] = [
  {
    title: 'Building world-class technology from Africa for the global stage',
    topic: 'Keynote',
  },
  {
    title: 'AI, cryptography and engineering trust into the systems of tomorrow',
    topic: 'Keynote',
  },
  {
    title: 'From science to software: unconventional paths into high-impact engineering',
    topic: 'Keynote',
  },
  {
    title: 'Leading with vision: digital transformation, corporate IT and purposeful innovation',
    topic: 'Keynote',
  },
]

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['TYPESCRIPT', 'PYTHON', 'SOLIDITY', 'JAVASCRIPT', 'SQL', 'BASH'],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: ['FASTAPI', 'NODE.JS', 'NESTJS', 'SQLALCHEMY', 'CELERY', 'SUPABASE'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: ['NEXT.JS', 'REACT 19', 'REACT NATIVE', 'VITE', 'TAILWIND', 'ZUSTAND'],
  },
  {
    id: 'ai',
    label: 'AI & Agents',
    items: ['AWS BEDROCK', 'OPENAI', 'GEMINI 2.5', 'N8N', 'MCP', 'PGVECTOR'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Edge',
    items: ['CLOUDFLARE', 'AWS', 'DOCKER', 'POSTGRESQL', 'MONGODB', 'REDIS'],
  },
  {
    id: 'web3',
    label: 'Web3 & RT',
    items: ['HARDHAT', 'ETHERS.JS', 'SOLANA SPL', 'WEBSOCKETS', 'WEBRTC', 'TWILIO IVR'],
  },
]

export const ALL_STACK_ITEMS = STACK_CATEGORIES.flatMap((cat) =>
  cat.items.map((name) => ({ name, category: cat.id })),
)

export const SERVICES: ServiceItem[] = [
  {
    id: 'full-stack-systems',
    keyNum: 1,
    keyLabel: 'FULL-STACK',
    title: 'FULL-STACK SYSTEMS',
    summary:
      'End-to-end production apps across Next.js, React 19, TypeScript, FastAPI, Node.js, PostgreSQL and Redis.',
    whatYouGet: [
      'Clean / Hexagonal backend architecture',
      'Type-safe React 19 & Next.js UI',
      'RLS multi-tenant schemas & migrations',
      'Automated Pytest, Vitest & Playwright suites',
    ],
    bestFor: [
      'Startups shipping past MVP with a senior full-stack engineer',
      'Enterprise teams rebuilding fragile monoliths',
      'Products needing sub-second real-time sync',
    ],
    pricing: 'Priced per project',
    contactTopic: 'Consulting',
    terminalOutput:
      'Full-stack systems. Next.js / FastAPI / PostgreSQL 16 / Redis 7. Priced per project.',
  },
  {
    id: 'ai-systems',
    keyNum: 2,
    keyLabel: 'AI SYSTEMS',
    title: 'MULTI-LLM & AI SYSTEMS',
    summary:
      'Enterprise dual-provider AI platforms spanning AWS Bedrock, OpenAI, Gemini 2.0, RAG, MCP & governance.',
    whatYouGet: [
      'Provider factory with dynamic failover',
      'Streaming SSE copilots & ReAct agents',
      'pgvector / Vectorize RAG pipelines',
      'Locust load tests & token cost telemetry',
    ],
    bestFor: [
      'Compliance, EdTech & SaaS AI products',
      'Teams avoiding single-LLM vendor lock-in',
      'Products needing Two-Key AI auditability',
    ],
    pricing: 'Fixed-scope sprint',
    contactTopic: 'Advisory',
    terminalOutput:
      'Multi-LLM & AI systems. AWS Bedrock, OpenAI GPT-4o, Gemini 2.0, Vectorize RAG & MCP.',
  },
  {
    id: 'automation',
    keyNum: 3,
    keyLabel: 'AUTOMATION',
    title: 'N8N & EDGE AUTOMATION',
    summary:
      'Event-driven n8n webhook pipelines, Twilio IVR voice bots, Cal.com v2 scheduling & Cloudflare edge workflows.',
    whatYouGet: [
      'HMAC-signed webhook ingestion engines',
      'Twilio IVR + local TTS voice failover',
      'Cloudflare Workers, Queues & AI Gateway',
      'Automated CRM, Slack & billing sync',
    ],
    bestFor: [
      'Logistics & ops teams removing manual delays',
      'Companies cutting LLM spend with edge caching',
      'High-volume dispatch and notification flows',
    ],
    pricing: 'Per workflow build',
    contactTopic: 'Collaboration',
    terminalOutput:
      'n8n & edge automation. Twilio IVR, NigeriaBulkSMS TTS, Cal.com v2, Cloudflare Workers.',
  },
  {
    id: 'web3',
    keyNum: 4,
    keyLabel: 'WEB3',
    title: 'WEB3 & SMART CONTRACTS',
    summary:
      'Gas-optimized Solidity (^0.8.20) contracts, EIP-712 gasless permits, EVM relayers & Solana SPL infrastructure.',
    whatYouGet: [
      'Hardhat-tested smart contracts & deploys',
      'Safe low-level ERC-20 routing (incl. USDT)',
      'Autonomous nonce & EIP-1559 relayer queues',
      'Solana SPL / ATA & Uniswap V3 integrations',
    ],
    bestFor: [
      'DeFi & liquidity routing protocols',
      'Cross-chain payment & settlement rails',
      'Teams hardening EVM execution edge-cases',
    ],
    pricing: 'Milestone-based',
    contactTopic: 'Consulting',
    terminalOutput:
      'Web3 & smart contracts. Solidity 0.8.20, Hardhat, Ethers.js, EIP-712 & Solana SPL.',
  },
  {
    id: 'systems-architecture',
    keyNum: 5,
    keyLabel: 'ARCHITECTURE',
    title: 'SYSTEMS ARCHITECTURE',
    summary:
      'Canonical blueprints, O(1) database scaling, federated SSO (JWKS / Ed25519) & AWS / Cloudflare cost audits.',
    whatYouGet: [
      'Bottleneck & security posture audit',
      'Target cloud & data topology blueprint',
      'Keyset pagination & caching strategy',
      'AWS App Runner / RDS / Cloudflare plan',
    ],
    bestFor: [
      'Founders preparing for enterprise audits',
      'Teams outgrowing OFFSET queries & EC2 sprawl',
      'Multi-app ecosystems unifying SSO & roles',
    ],
    pricing: 'Fixed-scope audit',
    contactTopic: 'Advisory',
    terminalOutput:
      'Systems architecture. O(1) scaling, WORM ledgers, federated SSO & cloud OpEx optimization.',
  },
  {
    id: 'speaking',
    keyNum: 6,
    keyLabel: 'SPEAKING',
    title: 'SPEAKING & WORKSHOPS',
    summary:
      'Hands-on technical talks and engineering drills grounded in real production architecture and shipped systems.',
    whatYouGet: [
      'Original talk tailored to your audience',
      'Live architecture or multi-LLM demo repo',
      'Practical production checklists & slides',
      'Interactive Q&A and builder office hours',
    ],
    bestFor: [
      'Developer conferences & tech summits',
      'Engineering team offsites & accelerators',
      'Communities leveling up to senior craft',
    ],
    pricing: 'Event-based',
    contactTopic: 'Speaking',
    terminalOutput:
      'Speaking & workshops. Multi-LLM systems, edge AI, Web3 protocols & resilient architecture.',
  },
  {
    id: 'principal-advisory',
    keyNum: 7,
    keyLabel: 'ADVISORY',
    title: 'TECHNICAL ADVISORY',
    summary:
      'Hands-on engineering advisory directing developers, reviewing PRs and shipping reliable production roadmaps.',
    whatYouGet: [
      'Weekly architecture & delivery reviews',
      'Async design doc & codebase feedback',
      'Technical hiring & rubric calibration',
      'Direct founder & CTO alignment',
    ],
    bestFor: [
      'Founders building high-trust engineering teams',
      'Companies scaling AI & compliance platforms',
      'Organizations needing autonomous tech direction',
    ],
    pricing: 'Monthly retainer',
    contactTopic: 'Advisory',
    terminalOutput:
      'Technical advisory. Hands-on engineering leadership & production code reviews.',
  },
]

export const HUMAN_CONTACT_TOPICS = [
  'Consultation',
  'Keynote',
  'Workshop',
  'Advisory',
  'Collaboration',
  'Media or podcast',
] as const

export const TECHIE_CONTACT_TOPICS = [
  'Consulting',
  'Speaking',
  'Collaboration',
  'Advisory',
] as const

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Lesous', url: 'https://lesous.ng' },
  { label: 'GitHub', url: 'https://github.com/Jaytru1997' },
  { label: 'NPM', url: 'https://www.npmjs.com/package/react-concierge-chat' },
  { label: 'Linktree', url: 'https://linktr.ee/oghenekparobo' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/oghenekparobo-onosemuode' },
  { label: 'X', url: 'https://x.com/an_onosemuode' },
  { label: 'YouTube', url: 'https://youtube.com' },
]

export const TECHIE_SOCIAL_LINKS: SocialLink[] = [
  { label: 'Lesous', url: 'https://lesous.ng' },
  { label: 'GitHub', url: 'https://github.com/Jaytru1997' },
  { label: 'NPM', url: 'https://www.npmjs.com/package/react-concierge-chat' },
  { label: 'Linktree', url: 'https://linktr.ee/oghenekparobo' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/oghenekparobo-onosemuode' },
  { label: 'X', url: 'https://x.com/an_onosemuode' },
]
