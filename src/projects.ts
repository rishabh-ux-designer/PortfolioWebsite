export type ProjectStudy = {
  overview: string
  challenge: string
  audience?: string
  approach: string
  'user-flow'?: string
  'design-process'?: string
  iterations?: string
  decisions: { title: string; body: string | string[] }[]
  'next-steps'?: string
}

export type Project = {
  id: string
  number: string
  type: string
  title: string
  summary: string
  cover:
    | { kind: 'image'; src: string; alt: string; width: number; height: number }
    | { kind: 'didi' | 'nbfc' | 'kivo'; alt: string }
  imageCaption?: string
  role: string
  focus: string
  year?: number
  timeframe?: string
  sourceUrl?: string
  study: ProjectStudy | 'didi' | 'nbfc' | 'kivo'
}

export const projects: Project[] = [
  {
    id: 'iecho-feature',
    number: '01',
    type: 'IECHO / MOBILE UX',
    title: 'Conversation Platform Feature',
    summary: 'Bringing doctor-to-doctor discussions into iECHO so conversations and learning resources stay in the same place.',
    cover: { kind: 'image', src: '/assets/c1a11.png', alt: 'ECHO India’s case study cover for the Discussion and Announcement Feature, showing the Conversations feed on a phone.', width: 1440, height: 1046 },
    imageCaption: 'The iECHO Conversations feed on mobile',
    role: 'UX design',
    focus: 'User research, usability testing, UI design',
    year: 2024,
    timeframe: '1 month',
    sourceUrl: 'https://rishabux.framer.ai/projects/iecho-feature',
    study: {
      overview: 'iECHO is a learning platform where specialists run educational sessions for doctors working in rural and lower-resource settings. Programs bring together multiple sessions so doctors can learn through discussion and case-based learning.',
      challenge: 'The platform already had a conversation feature, but doctors often created separate WhatsApp groups for each program or session. The in-app feature was difficult and time-consuming to reach, and important discussions ended up separated from the learning materials they referred to.',
      approach: 'I redesigned the experience around a dedicated Conversations feed. Taking cues from LinkedIn’s familiar feed, the redesign gives doctors a place to browse discussions, create posts, and respond to peers across programs and sessions without leaving iECHO.',
      decisions: [
        { title: 'Make conversations easier to find', body: 'Bring discussions to the forefront of the product instead of asking doctors to navigate through several screens to reach them.' },
        { title: 'Give posting and replying a familiar pattern', body: 'Use a feed to make browsing, posting, and responding feel familiar to people who already use social apps.' },
        { title: 'Keep discussion and learning together', body: 'Give doctors one in-app place to follow discussions across programs and sessions, rather than relying on separate WhatsApp groups.' },
      ],
    },
  },
  {
    id: 'helpr',
    number: '02',
    type: 'PRODUCT DESIGN / MOBILE APP',
    title: 'Help R. App',
    summary: 'A mobile app concept that helps households find and book local domestic helpers for ongoing work.',
    cover: { kind: 'image', src: '/assets/40f4f.png', alt: 'A phone held in both hands showing Help R.’s home screen and suggested domestic helpers nearby.', width: 4000, height: 3000 },
    imageCaption: 'Help R. home screen with suggested helpers nearby',
    role: 'UX design',
    focus: 'User research, user flows, UI design',
    year: 2024,
    timeframe: '1 month',
    sourceUrl: 'https://rishabux.framer.ai/projects/https-www.behance.net-gallery-196124945-help-r-ux-case-study',
    study: {
      overview: 'Help R. is a service concept that connects households with local domestic workers, including cleaners, cooks, and other helpers. It focuses on monthly bookings for households that need consistent help and workers who are looking for ongoing jobs.',
      challenge: 'Local workers often went door to door to find jobs and could still face late payments once hired. Households had their own difficulties finding dependable help and planning around unexpected absences. The service needed to make hiring more predictable for both sides.',
      approach: 'I designed a platform where helpers can register and create profiles, and households can find and hire them directly. The concept simplifies the search on both sides and aims to make payments more secure for workers.',
      decisions: [
        { title: 'Let helpers create their own profiles', body: 'Give workers a way to introduce themselves and be discovered without having to visit households one by one.' },
        { title: 'Design for ongoing bookings', body: 'Focus on direct, monthly bookings so households can arrange regular help instead of looking for someone new each time.' },
      ],
    },
  },
  {
    id: 'nbfc',
    number: '03',
    type: 'PRODUCT DESIGN / FINTECH',
    title: 'NBFC Document Collection Portal',
    summary: 'A mobile portal for collecting and reviewing KYC and supporting documents for school financing applications.',
    cover: { kind: 'nbfc', alt: 'NBFC Document Collection Portal. Three mobile screens show a document upload, the KYC application queue, and a submission summary.' },
    role: 'Product Designer',
    focus: 'UI/UX design, strategy, problem solving',
    year: 2025,
    study: 'nbfc',
  },
  {
    id: 'ai-didi',
    number: '04',
    type: 'PRODUCT DESIGN / EDUCATION',
    title: 'AI Didi',
    summary: 'An always-available learning companion for school students, built around what they’re actually learning in class.',
    cover: { kind: 'image', src: '/work/ai-didi.webp', alt: 'AI Didi, 24/7 Smart Companion & Educator. Two tilted mobile screens show the learning home screen and a voice conversation about school updates.', width: 1800, height: 1308 },
    role: 'Product Designer',
    focus: 'Product strategy, UI/UX design, end-to-end design',
    year: 2026,
    study: 'didi',
  },
  {
    id: 'kivo-travel',
    number: '05',
    type: 'PRODUCT DESIGN / HRMS',
    title: 'Traveling Feature for Kivo.ai',
    summary: 'A travel and expense workflow for requesting business trips, tracking approvals, and submitting receipts for reimbursement.',
    cover: { kind: 'kivo', alt: 'Kivo.ai UX case study banner featuring the Travel Expense Report in the HR dashboard.' },
    imageCaption: 'Travel Expense Report in Kivo.ai',
    role: 'UX design',
    focus: 'Travel approvals, expense claims, and HR workflows',
    study: 'kivo',
  },
]
