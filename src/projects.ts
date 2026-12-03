export type Project = {
  id: string
  number: string
  type: string
  title: string
  summary: string
  image: string
  alt: string
  width: number
  height: number
  imageCaption?: string
  role: string
  focus: string
  year?: number
  timeframe?: string
  sourceUrl?: string
  study: {
    overview: string
    challenge: string
    approach: string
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
    image: '/work/iecho-feature.webp',
    alt: 'ECHO India’s case study cover, with the Conversations feed displayed on a phone.',
    width: 1440,
    height: 1046,
    imageCaption: 'Original iECHO discussion and announcement feature cover',
    role: 'UX design',
    focus: 'User research, usability testing, UI design',
    year: 2026,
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
    title: 'Helpr App',
    summary: 'A calmer way to organize daily tasks and see what needs doing next.',
    image: '/work/helpr.webp',
    alt: 'Two concept screens for Helpr showing a task list and a purple dashboard.',
    width: 1280,
    height: 960,
    role: 'UX design',
    focus: 'Task organization, mobile interface',
    study: {
      overview: 'Helpr is a mobile app concept for keeping errands and everyday tasks in one place. The design focuses on two moments: getting a task out of your head quickly and deciding what to do when you return to the list.',
      challenge: 'To-do lists can easily turn into another thing to manage. How can someone capture a task, see what matters today, and get back to what they were doing without having to organize everything first?',
      approach: 'The concept separates quick capture from planning. A focused task list helps people scan what’s due, while a dashboard offers a broader view without forcing every detail into the same screen.',
      decisions: [
        { title: 'Give the list one job', body: 'Put the task name and its completion control first, so the list is useful before someone needs to look at categories or open a detail view.' },
        { title: 'Use color as a cue, not a label', body: 'Use purple to group related controls and states, with readable text to communicate what each state actually means.' },
      ],
      'next-steps': 'I’d test whether someone can add a task without stopping to categorize it, then reopen the app later and quickly tell what’s still due.',
    },
  },
  {
    id: 'indigo',
    number: '03',
    type: 'UX REDESIGN / TRAVEL',
    title: 'IndiGo Boarding',
    summary: 'A clearer path from trip details to boarding pass, designed for people on the move.',
    image: '/work/indigo.webp',
    alt: 'Two blue-and-white airline concept screens with trip details and a digital boarding pass.',
    width: 1280,
    height: 960,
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
    image: '/work/visual.webp',
    alt: 'Illustrative flat lay of experimental graphic prints in lime, cobalt, purple, and orange.',
    width: 1280,
    height: 853,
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
]
