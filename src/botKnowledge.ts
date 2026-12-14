export type BotLink = { label: string; href: string }
export type BotReply = { text: string; links?: BotLink[]; followUps?: string[] }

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
    keywords: ['didi', 'ai didi', 'learning assistant', 'uolo ai'],
    reply: {
      text: 'AI Didi is an AI chat assistant for school students. Rishabh designed it to give instant doubt resolution, revision and practice support, with school updates and a voice conversation mode.\n\nImpact: simplified AI-assisted learning, improved engagement and enabled personalized support.',
      links: [projectLinks.didi],
      followUps: ['Show case studies', 'What are his skills?'],
    },
  },
  {
    keywords: ['helpr', 'help r', 'maid', 'hiring app'],
    reply: {
      text: 'Help R. is a maid hiring app Rishabh designed solo. It replaces manual word-of-mouth hiring with a secure way to discover, compare and hire maids.\n\nImpact: hiring efficiency improved by 80% and manual search effort was removed.',
      links: [projectLinks.helpr],
      followUps: ['Show case studies', 'Tell me about AI Didi'],
    },
  },
  {
    keywords: ['echo', 'iecho', 'conversation', 'discussion', 'doctor', 'healthcare'],
    reply: {
      text: 'At ECHO India, Rishabh designed the end-to-end Discussion feature for doctors and patients across mobile and desktop. He ran user research, card sorting and stakeholder workshops, then iterated through usability testing.\n\nHe redesigned conversations as a feed so doctors\' discussions stay on the platform instead of WhatsApp, which increased discussion visibility and reduced navigation effort.',
      links: [projectLinks.echo],
      followUps: ['Show case studies', 'Work experience'],
    },
  },
  {
    keywords: ['kivo', 'travel', 'expense', 'hrms', 'resignation', 'w3villa'],
    reply: {
      text: 'At W3villa Technologies, Rishabh migrated the entire product design from Adobe XD to Figma and built a scalable design system. He designed the Kivo.ai Travel feature for employee travel expenses, with dashboards for requests, bills and approvals, and the HRMS Resignation feature.',
      links: [projectLinks.kivo],
      followUps: ['Show case studies', 'Work experience'],
    },
  },
  {
    keywords: ['nbfc', 'sofia', 'kyc', 'document', 'finance', 'loan'],
    reply: {
      text: 'The NBFC Document Collection Portal covers document upload, a KYC application queue and a submission summary across mobile screens, designed to make document collection clear and quick.',
      links: [projectLinks.nbfc],
      followUps: ['Show case studies', 'What are his skills?'],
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

const fallback: BotReply = {
  text: 'I can only answer questions about Rishabh and his work. Try one of these topics, or ask about his skills, experience, case studies, tools, education or contact details.',
  followUps: starterSuggestions.slice(0, 5),
}

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9%é\s.]/g, ' ').replace(/\s+/g, ' ').trim()

export function answer(question: string): BotReply {
  const q = ` ${normalize(question)} `
  let best: { score: number; reply: BotReply } | undefined

  for (const { keywords, reply } of intents) {
    let score = 0
    for (const keyword of keywords) {
      // Whole-word match; longer phrases score higher.
      if (q.includes(` ${keyword} `) || (keyword.length > 4 && q.includes(keyword))) score += keyword.split(' ').length + keyword.length / 10
    }
    if (score > (best?.score ?? 0)) best = { score, reply }
  }

  return best?.reply ?? fallback
}
