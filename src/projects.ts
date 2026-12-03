type ProjectCover =
  | { kind: 'image'; src: string; alt: string; width: number; height: number }
  | { kind: 'didi'; alt: string }

export type Project = {
  id: string
  number: string
  type: string
  title: string
  summary: string
  cover: ProjectCover
  caseCover?: ProjectCover
  imageCaption?: string
  role: string
  focus: string
  year?: number
  timeframe?: string
  sourceUrl?: string
  study: {
    overview: string
    challenge: string
    audience?: string
    approach: string
    'user-flow'?: string
    'design-process'?: string
    iterations?: string
    decisions: { title: string; body: string }[]
    'next-steps'?: string
  }
}

export const projects: Project[] = [
  {
    id: 'iecho-feature',
    number: '01',
    type: 'IECHO / MOBILE UX',
    title: 'Conversation Platform Feature',
    summary: 'Bringing doctor-to-doctor discussions into iECHO so conversations and learning resources stay in the same place.',
    cover: { kind: 'image', src: '/work/iecho-feature.webp', alt: 'ECHO India’s case study cover, with the Conversations feed displayed on a phone.', width: 1440, height: 1046 },
    caseCover: { kind: 'image', src: '/work/iecho-conversations.webp', alt: 'A phone displaying the iECHO Conversations feed, with posts, attachments, and a Create button.', width: 1300, height: 856 },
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
    cover: { kind: 'image', src: '/work/helpr.webp', alt: 'Two illustrative phone mockups showing a task list and a purple dashboard.', width: 1280, height: 960 },
    imageCaption: 'Portfolio illustration, not a screen from the original case study',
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
    id: 'indigo',
    number: '03',
    type: 'UX REDESIGN / TRAVEL',
    title: 'IndiGo Boarding',
    summary: 'A clearer path from trip details to boarding pass, designed for people on the move.',
    cover: { kind: 'image', src: '/work/indigo.webp', alt: 'Two blue-and-white airline concept screens with trip details and a digital boarding pass.', width: 1280, height: 960 },
    role: 'UX design',
    focus: 'Travel journey, digital boarding pass',
    study: {
      overview: 'This independent redesign concept looks at the transition from checking a flight to showing a boarding pass. It is not an official IndiGo release.',
      challenge: 'At an airport, a traveler may need to check the gate, find their boarding time, or show a barcode in a matter of seconds. Information that’s easy to read on the couch can be much harder to find in a queue.',
      approach: 'The trip overview and boarding pass have separate jobs. The overview answers what’s happening next; the pass brings the flight details and scannable code together for the moment someone needs to show it.',
      decisions: [
        { title: 'Make time-sensitive details easy to spot', body: 'Give the route, gate, and boarding time predictable positions, with plain labels that work even when the traveler is distracted.' },
        { title: 'Give the code its own space', body: 'Keep the scannable code away from buttons and secondary details so it’s easy to find when someone hands over their phone.' },
      ],
      'next-steps': 'I’d check how quickly travelers can locate the gate and pull up the pass one-handed, then test the pass in bright light and on smaller screens.',
    },
  },
  {
    id: 'visual',
    number: '04',
    type: 'ART DIRECTION / VISUAL DESIGN',
    title: 'Visual Playground',
    summary: 'An ongoing collection of experiments in type, color, and composition.',
    cover: { kind: 'image', src: '/work/visual.webp', alt: 'Illustrative flat lay of experimental graphic prints in lime, cobalt, purple, and orange.', width: 1280, height: 853 },
    role: 'Visual design',
    focus: 'Typography, graphic composition, color',
    study: {
      overview: 'Visual Playground is a collection of graphic studies in type, shape, and color. It’s a space to try ideas that don’t have to fit into a product interface.',
      challenge: 'Bold color and large type get attention, but they can also compete for it. The question behind these studies is how to make a composition feel expressive without losing a clear focal point.',
      approach: 'The studies use a limited palette with cropped geometry, repeating shapes, and changes in type scale. Holding the palette steady makes it easier to see what changes when a shape gets bigger or a layout becomes more open.',
      decisions: [
        { title: 'Build around one dominant element', body: 'Give one shape or type treatment the most space. The surrounding forms can add rhythm without asking for equal attention.' },
        { title: 'Use contrast with restraint', body: 'Place the strongest colors where the eye should land first and leave quiet areas around them.' },
      ],
      'next-steps': 'I’d try translating one of these compositions from a poster to a mobile layout to see which parts of the hierarchy still work at a smaller scale.',
    },
  },
  {
    id: 'ai-didi',
    number: '05',
    type: 'PRODUCT DESIGN / EDUCATION',
    title: 'AI Didi',
    summary: 'An always-available learning companion for school students, built around what they’re actually learning in class.',
    cover: { kind: 'didi', alt: 'A montage of AI Didi screens showing lessons, voice chat, school updates, and personalization settings.' },
    imageCaption: 'AI Didi screens from the original design',
    role: 'Product Designer',
    focus: 'Product strategy, UI/UX design, end-to-end design',
    year: 2026,
    study: {
      overview: 'AI Didi is a 24/7 digital tutor and friendly mentor for school students. It connects to school communication and curriculum materials to give students help based on what was taught that day: answers to questions, video explanations for homework, and games aligned with their lessons.',
      challenge: 'Homework and revision can be difficult without the support students get in class. Generic tutoring tools don’t know what their teacher covered that day. Some children hesitate to ask questions in front of classmates, and teachers or parents may not be available later. Repetitive revision can also make it harder to stay engaged.',
      audience: 'I designed AI Didi for KG–12 students and their parents. Students need a place to ask questions and practice; parents need to stay up to date with school activity and understand how their child is progressing.',
      approach: 'I designed a companion that can pick up where the classroom left off. Students can ask Didi a question, revisit a topic with a video explanation, or practice it through a game. The experience uses a friendly tone so students can ask questions at their own pace.',
      'user-flow': 'Students can enter from the app or a direct link. After sharing their details, they can move on to the main features and choose what they want to do next.',
      'design-process': 'I started with sketches, worked through two rounds of wireframes, and then developed the final UI.',
      iterations: 'I refined the interface after testing and feedback from my project manager and CEO. The revisions focused on layout balance, visual hierarchy, and making the conversation experience feel more appropriate for children.',
      decisions: [
        { title: 'Accessibility and readability', body: 'Added small, medium, and large text options so learners across KG–12 can choose a comfortable reading size.' },
        { title: 'Personalization', body: 'Introduced customizable chat backgrounds so children can make the learning space feel like their own.' },
        { title: 'Progress tracking', body: 'Added Continue Learning on the home screen, with lesson completion and the last topic studied, so students can pick up where they left off.' },
      ],
    },
  },
]
