export type BotLink = { label: string; href: string }
export type BotReply = { text: string; links?: BotLink[]; followUps?: string[]; project?: string }

const email = 'rrishabnegi567@gmail.com'
const linkedin = 'https://www.linkedin.com/in/rishabh-negi-687949262/'

export const welcome: BotReply = {
  text: "Hi, I'm Rishabh's portfolio assistant.\n\nRishabh Negi is a Product Designer and UI/UX Designer based in Delhi, India, currently designing enterprise products at Uolo Etech. He has 3+ years of design experience across AI learning, healthcare, travel and warehouse management.\n\nAsk me anything about his work, skills or experience, or pick a suggestion below.",
}

export const starterSuggestions = [
  'Introduce Rishabh',
  'What are his skills?',
  'Work experience',
  'Show case studies',
  'Tools he uses',
  'How can I contact him?',
]

const projectLinks: Record<string, BotLink> = {
  echo: { label: 'Conversation Platform Feature', href: './?project=iecho-feature' },
  helpr: { label: 'Help R. App', href: './?project=helpr' },
  nbfc: { label: 'NBFC Document Collection Portal', href: './?project=nbfc' },
  didi: { label: 'AI Didi', href: './?project=ai-didi' },
  kivo: { label: 'Kivo.ai Travel Feature', href: './?project=kivo-travel' },
}

type Intent = { keywords: string[]; reply: BotReply }

const intents: Intent[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening'],
    reply: { text: 'Hello! I can tell you about Rishabh\'s background, skills, projects and how to reach him. What would you like to know?', followUps: starterSuggestions.slice(0, 4) },
  },
  {
    keywords: ['introduce', 'introduction', 'who is', 'about', 'tell me about', 'yourself', 'summary', 'profile', 'bio'],
    reply: {
      text: 'Rishabh Negi is a Product Designer with 3+ years of design experience, including 1+ years in enterprise web, mobile and desktop product design.\n\nHe is skilled in user research, interaction design, design systems and usability testing in Figma, and has a background in graphic and visual design. He also works with AI-assisted design workflows.\n\nHighlight: he reduced warehouse order processing time by about 70% by redesigning core workflows.',
      followUps: ['What are his skills?', 'Work experience', 'Show case studies', 'Education'],
    },
  },
  {
    keywords: ['what does he do', 'what do you do', 'role', 'job', 'currently', 'present', 'uolo', 'current'],
    reply: {
      text: 'Rishabh is currently a Product Designer at Uolo Etech (Sep 2025 to present). He designs end-to-end mobile, web and desktop experiences for three enterprise products, including dashboards, admin portals, responsive landing pages and collaboration features like ticketing, comments, mentions and reminders.',
      followUps: ['Work experience', 'Tell me about AI Didi', 'What are his skills?'],
    },
  },
  {
    keywords: ['skill', 'skills', 'expertise', 'good at', 'strength', 'strengths', 'capable', 'speciali'],
    reply: {
      text: 'Rishabh\'s skills:\n\n• UX methods: user research, interviews, usability testing, card sorting, information architecture, user flows, journeys, wireframing, prototyping\n• UI and product design: interaction design, visual design, design systems, component libraries, responsive design, dashboards, conversational UI (AI chat), enterprise and B2B SaaS\n• Graphic design: typography, branding, logos, social graphics, print and digital\n• Collaboration: cross-functional work and stakeholder management',
      followUps: ['Tools he uses', 'Show case studies', 'Work experience'],
    },
  },
  {
    keywords: ['tool', 'tools', 'software', 'figma', 'framer', 'ai tool', 'claude', 'miro', 'illustrator', 'photoshop', 'stack'],
    reply: {
      text: 'Design tools: Figma (Auto Layout, components, prototyping), FigJam, Miro, Sketch, Adobe Illustrator, Photoshop and Framer.\n\nAI tools: Claude, Claude Design, Codex and Google Stitch for AI-assisted design and prototyping.',
      followUps: ['What are his skills?', 'Show case studies'],
    },
  },
  {
    keywords: ['experience', 'work history', 'worked', 'companies', 'company', 'career', 'journey', 'background', 'previous'],
    reply: {
      text: 'Rishabh\'s experience:\n\n• Product Designer, Uolo Etech, Gurugram (Sep 2025 to present)\n• Junior UI/UX Designer, W3villa Technologies, Noida (Mar 2025 to Sep 2025)\n• UX Designer, ECHO India, Delhi (Aug 2024 to Mar 2025)\n• UI Designer, Digital Mechanics Global, Delhi (Aug 2023 to Jan 2024)\n• Associate Graphic Designer, Brightpoint Infotech, Mumbai, remote (Dec 2022 to May 2023)',
      followUps: ['What does he do at Uolo?', 'Tell me about ECHO India', 'Show case studies'],
    },
  },
  {
    keywords: ['case study', 'case studies', 'projects', 'project', 'portfolio', 'work samples', 'show work', 'my work'],
    reply: {
      text: 'Here are the case studies in this portfolio:\n\n• Conversation Platform Feature (ECHO India)\n• Help R. App (solo project)\n• NBFC Document Collection Portal\n• AI Didi (Uolo)\n• Traveling Feature for Kivo.ai',
      links: Object.values(projectLinks),
      followUps: ['Tell me about AI Didi', 'Tell me about Help R.', 'Tell me about ECHO India'],
    },
  },
  {
    keywords: ['warehouse', '70%', 'impact', 'result', 'achievement', 'achievements', 'metrics', 'proud'],
    reply: {
      text: 'Some of Rishabh\'s results:\n\n• About 70% faster warehouse order processing after redesigning core workflows\n• 80% better hiring efficiency in the Help R. app\n• Moved a full product from Adobe XD to Figma with a scalable design system\n• Increased visibility of doctors\' discussions at ECHO India',
      followUps: ['Show case studies', 'Work experience'],
    },
  },
  {
    keywords: ['education', 'study', 'studied', 'degree', 'college', 'university', 'qualification', 'diploma'],
    reply: {
      text: 'Education:\n\n• Bachelor of Arts, Delhi University (2021 to 2024)\n• Advanced Diploma in UI/UX Design, TGC Multimedia and Animation, Delhi (2022 to 2023)',
      followUps: ['Work experience', 'What are his skills?'],
    },
  },
  {
    keywords: ['process', 'approach', 'research', 'how does he design', 'methodology', 'workflow'],
    reply: {
      text: 'Rishabh\'s approach starts with understanding people: user interviews, card sorting, stakeholder workshops and journey mapping. He then moves through flows, wireframes and prototypes in Figma, and validates with usability testing, iterating on feedback and building design systems so teams can scale.',
      followUps: ['What are his skills?', 'Show case studies'],
    },
  },
  {
    keywords: ['contact', 'email', 'reach', 'hire', 'hiring', 'available', 'phone', 'call', 'linkedin', 'connect', 'collaborate', 'freelance'],
    reply: {
      text: `You can reach Rishabh at ${email}, or connect with him on LinkedIn. He is open to conversations about product design roles and collaborations.`,
      links: [{ label: 'Email Rishabh', href: `mailto:${email}` }, { label: 'LinkedIn', href: linkedin }],
      followUps: ['Download résumé', 'Introduce Rishabh'],
    },
  },
  {
    keywords: ['resume', 'résumé', 'cv', 'download'],
    reply: {
      text: 'You can download Rishabh\'s résumé as a PDF here.',
      links: [{ label: 'Download résumé (PDF)', href: '/Rishabh-Negi-Resume.pdf' }],
      followUps: ['Work experience', 'How can I contact him?'],
    },
  },
  {
    keywords: ['location', 'where', 'based', 'city', 'delhi', 'gurugram', 'india'],
    reply: {
      text: 'Rishabh is based in Delhi, India, and currently works with Uolo Etech in Gurugram.',
      followUps: ['How can I contact him?', 'Work experience'],
    },
  },
  {
    keywords: ['graphic', 'logo', 'branding', 'visual'],
    reply: {
      text: 'Rishabh started in graphic and visual design. He has designed logos, social media graphics, brochures and websites, and created layouts for digital and print aligned with client branding at Digital Mechanics Global and Brightpoint Infotech.',
      followUps: ['Work experience', 'What are his skills?'],
    },
  },
  {
    keywords: ['thanks', 'thank you', 'great', 'awesome', 'nice', 'cool'],
    reply: { text: 'Happy to help! Anything else you would like to know about Rishabh?', followUps: ['Show case studies', 'How can I contact him?'] },
  },
]

type Facet = 'overview' | 'problem' | 'approach' | 'decisions' | 'outcome' | 'role'
type ProjectKnowledge = {
  id: string
  name: string
  aliases: string[]
  facts: Record<Facet, string>
}

// Short, case-study-based facts. Every project answers each question differently.
const knowledge: ProjectKnowledge[] = [
  {
    id: 'ai-didi',
    name: 'AI Didi',
    aliases: ['didi', 'ai didi', 'learning assistant', 'learning companion'],
    facts: {
      overview: 'AI Didi is a 24/7 AI learning companion for KG to 12 students and their parents at Uolo. It resolves doubts, explains homework and keeps families up to date with school activity, through chat and voice.',
      problem: 'Students lacked help that knew what their teacher covered that day, felt shy to ask in class, could not reach teachers or parents late at night, and found revision tedious.',
      approach: 'Rishabh mapped the flow from app or link entry to the main learning features, then moved from hand sketches through two rounds of wireframes to the final interface, iterating on testing and feedback from the PM and CEO.',
      decisions: 'Key decisions after feedback: accessibility and readability (font size, calmer backgrounds), personalization such as theme choices and account switching, and progress tracking with a Continue Learning prompt.',
      outcome: 'It simplified AI-assisted learning, lifted engagement and enabled personalized support. It lives in a platform with 10 lakh+ users and 15,000+ connected schools.',
      role: 'Product Designer at Uolo Etech (2026): strategy, UI/UX, research and end-to-end design of the chat experience.',
    },
  },
  {
    id: 'nbfc',
    name: 'NBFC Document Portal',
    aliases: ['nbfc', 'sofia', 'kyc', 'loan', 'document collection', 'document portal'],
    facts: {
      overview: 'An AI-powered loan processing platform for an NBFC that lends to schools: a mobile app for field employees plus a web dashboard for the internal team.',
      problem: 'Loan assessment was manual: KYC checks, credit scores, document collection and financial analysis. Staff spent ages reading fee receipts to work out school income, so processing and tracking were slow.',
      approach: 'Rishabh designed two connected experiences. Field employees create applications and upload documents on mobile; the internal team reviews KYC and documents in the web portal, and corrections flow back to the app. He went from low-fidelity wireframes to high-fidelity explorations to the shipped design.',
      decisions: 'Design choices centred on a clear application queue, document thumbnails with approve or reject actions, and fast resubmission when something needs fixing.',
      outcome: 'Faster, trackable loan processing, and positive feedback from both field and internal colleagues, shared in performance reviews.',
      role: 'Product Designer at Uolo Etech (2025 to 2026): strategy, UI/UX and user flows for mobile and web.',
    },
  },
  {
    id: 'helpr',
    name: 'Help R. App',
    aliases: ['help r', 'helpr', 'maid', 'domestic helper', 'hiring app'],
    facts: {
      overview: 'Help R. is a mobile app that connects households with trusted domestic helpers such as maids and cooks, built around monthly bookings.',
      problem: 'Workers went door to door for jobs and faced late payments; households struggled to find dependable help and plan around absences.',
      approach: 'Rishabh designed a two-sided platform: helpers register and build profiles, households search, compare and book directly, and payments are made more secure.',
      decisions: 'Two decisions mattered most: let helpers create their own profiles so they can be discovered, and design for ongoing monthly bookings instead of one-off hires.',
      outcome: 'Hiring efficiency improved by about 80% and manual search effort was removed.',
      role: 'Solo designer (2024, about one month): problem solving, user research and user flows.',
    },
  },
  {
    id: 'iecho-feature',
    name: 'ECHO India Conversations',
    aliases: ['echo', 'iecho', 'echo india', 'conversation platform', 'conversations', 'discussion feature'],
    facts: {
      overview: 'The Discussion feature for iECHO, a learning platform for doctors in rural and low-resource areas, redesigned as a conversations feed.',
      problem: 'The in-app discussions were hard to reach, so doctors made separate WhatsApp groups and conversations drifted away from the learning material.',
      approach: 'Rishabh ran user research, card sorting and stakeholder workshops with doctors, then rebuilt discussions as a LinkedIn-style feed for browsing, posting and replying across programs.',
      decisions: 'He made conversations easy to find, used a familiar feed pattern for posting and replying, and kept discussion and learning in one place.',
      outcome: 'Discussions became more visible and took less navigation to reach, keeping doctors on the platform instead of WhatsApp.',
      role: 'UX Designer at ECHO India (2024 to 2025, about one month for this feature): research, usability testing and UI design across mobile and desktop.',
    },
  },
  {
    id: 'kivo-travel',
    name: 'Kivo.ai Travel',
    aliases: ['kivo', 'travel', 'expense', 'hrms', 'reimbursement'],
    facts: {
      overview: 'A travel and expense feature inside Kivo.ai HRMS: employees request trips, get approvals and upload bills for reimbursement.',
      problem: 'Approvals happened in WhatsApp with no log or control, and HR had to check every detail of each claim by hand, which left room for fake claims.',
      approach: 'After interviewing reporting managers and HR, Rishabh added a dedicated Traveling section with dashboards for requests, bills and approvals, avoiding email for internal actions.',
      decisions: 'Highlights are live tracking status, bill upload with verification, and a single approval trail for the reporting manager and HR.',
      outcome: 'Transparent, trackable approvals in one system, with fewer fake claims and easier verification for HR.',
      role: 'Junior UI/UX Designer at W3villa Technologies (2025): research and end-to-end UX for the feature.',
    },
  },
]

const facetWords: [Facet, string[]][] = [
  ['problem', ['problem', 'challenge', 'issue', 'pain', 'struggle', 'why did']],
  ['outcome', ['result', 'impact', 'outcome', 'success', 'metric', 'achieve', 'how did it go']],
  ['decisions', ['decision', 'feature', 'highlight', 'key design', 'standout']],
  ['approach', ['approach', 'process', 'how did', 'how he', 'solution', 'solve', 'method', 'steps']],
  ['role', ['role', 'responsib', 'contribution', 'what did he do', 'his part', 'scope', 'duration', 'how long']],
  ['overview', ['about', 'overview', 'what is', 'tell me', 'explain', 'describe', 'summary']],
]

const facetChips: Record<Facet, string> = {
  overview: 'what is it about?',
  problem: 'what was the problem?',
  approach: 'how did he approach it?',
  decisions: 'key design decisions',
  outcome: 'what was the impact?',
  role: 'what was his role?',
}

const detectFacet = (q: string) => facetWords.find(([, words]) => words.some((word) => q.includes(word)))?.[0]

const detectProject = (q: string) =>
  knowledge.find(({ aliases }) => aliases.some((alias) => q.includes(` ${alias} `) || (alias.length > 4 && q.includes(alias))))

function projectReply(project: ProjectKnowledge, facet: Facet): BotReply {
  // Offer the next unexplored questions for this same project.
  const order: Facet[] = ['problem', 'approach', 'outcome', 'decisions', 'role']
  const next = order.filter((key) => key !== facet).slice(0, 3)
  return {
    project: project.id,
    text: project.facts[facet],
    links: [{ label: `Open ${project.name} case study`, href: `./?project=${project.id}` }],
    followUps: [...next.map((key) => `${project.name}: ${facetChips[key]}`), 'Show case studies'],
  }
}

const fallbacks: BotReply[] = [
  { text: 'I am not sure about that one. I know Rishabh\'s background, skills, tools, jobs and all five case studies, so try asking about one of those.', followUps: ['Introduce Rishabh', 'Show case studies', 'What are his skills?', 'How can I contact him?'] },
  { text: 'That is outside what I know about Rishabh. I can walk you through any project, such as the problem, approach and impact, or his experience and skills.', followUps: ['Tell me about AI Didi', 'Work experience', 'Tools he uses'] },
]
let fallbackIndex = 0

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9%é\s.]/g, ' ').replace(/\s+/g, ' ').trim()

/** Answers a question; `lastProject` lets follow-ups like "what was the impact?" stay on topic. */
export function answer(question: string, lastProject?: string): BotReply {
  const q = ` ${normalize(question)} `
  const mentioned = detectProject(q)
  const facet = detectFacet(q)
  const project = mentioned ?? (facet && facet !== 'overview' && !/\b(rishabh|he|his)\b.*\b(skill|tool)/.test(q) ? knowledge.find(({ id }) => id === lastProject) : undefined)

  if (project) return projectReply(project, facet ?? 'overview')

  if (facet && facet !== 'overview' && /\b(project|case study|it|this)\b/.test(q)) {
    return { text: 'Which project do you mean? Pick one and I will answer for that case study.', followUps: knowledge.map(({ name }) => `${name}: ${facetChips[facet].toLowerCase()}`) }
  }

  let best: { score: number; reply: BotReply } | undefined
  for (const { keywords, reply } of intents) {
    let score = 0
    for (const keyword of keywords) {
      // Whole-word match; longer phrases score higher.
      if (q.includes(` ${keyword} `) || (keyword.length > 4 && q.includes(keyword))) score += keyword.split(' ').length + keyword.length / 10
    }
    if (score > (best?.score ?? 0)) best = { score, reply }
  }

  return best?.reply ?? fallbacks[fallbackIndex++ % fallbacks.length]
}
