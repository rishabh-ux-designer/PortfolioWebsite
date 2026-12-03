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
  role: string
  focus: string
  chapters: { title: string; body: string }[]
}

export const projects: Project[] = [
  {
    id: 'helpr',
    number: '01',
    type: 'PRODUCT DESIGN / MOBILE APP',
    title: 'Helpr App',
    summary: 'A calmer way to organize daily tasks and see what needs doing next.',
    image: '/work/helpr.webp',
    alt: 'Two concept screens for Helpr showing a task list and a purple dashboard.',
    width: 1280,
    height: 960,
    role: 'UX design',
    focus: 'Task organization, mobile interface',
    chapters: [
      { title: 'The challenge', body: 'To-do lists can easily turn into another thing to manage. Helpr is built around a simple question: how can someone capture a task, see what matters today, and get back to what they were doing?' },
      { title: 'The approach', body: 'The concept separates quick capture from planning. A focused task list helps people scan what’s due, while a dashboard offers a broader view without forcing every detail into the same screen.' },
      { title: 'The design details', body: 'Readable labels, distinct completion controls, and a consistent use of color make the app easier to scan. The visual tone stays light and encouraging without making basic actions feel like a game.' },
    ],
  },
  {
    id: 'indigo',
    number: '02',
    type: 'UX REDESIGN / TRAVEL',
    title: 'IndiGo Boarding',
    summary: 'A clearer path from trip details to boarding pass, designed for people on the move.',
    image: '/work/indigo.webp',
    alt: 'Two blue-and-white airline concept screens with trip details and a digital boarding pass.',
    width: 1280,
    height: 960,
    role: 'UX design',
    focus: 'Travel journey, digital boarding pass',
    chapters: [
      { title: 'The challenge', body: 'At an airport, a traveler may need to check the gate, find their boarding time, or show a barcode in a matter of seconds. Information that’s easy to read on the couch can be much harder to find in a queue.' },
      { title: 'The approach', body: 'The redesign gives trip planning and boarding separate jobs. The trip overview answers what’s happening next; the boarding pass puts the essentials and scannable code together on one screen.' },
      { title: 'The design details', body: 'Prominent airport codes, clear labels for the gate and seat, and a quiet area around the barcode give each piece of information room to stand out. This is a redesign concept, not an official IndiGo release.' },
    ],
  },
  {
    id: 'visual',
    number: '03',
    type: 'ART DIRECTION / VISUAL DESIGN',
    title: 'Visual Playground',
    summary: 'An ongoing collection of experiments in type, color, and composition.',
    image: '/work/visual.webp',
    alt: 'Illustrative flat lay of experimental graphic prints in lime, cobalt, purple, and orange.',
    width: 1280,
    height: 853,
    role: 'Visual design',
    focus: 'Typography, graphic composition, color',
    chapters: [
      { title: 'The idea', body: 'This collection makes room for a different kind of design work: exploring what a strong graphic idea can do without the constraints of a product interface.' },
      { title: 'The exploration', body: 'The studies play with large type, cropped geometry, repeating shapes, and a handful of loud colors. Working with a tight palette makes it easier to see how changes in scale and rhythm affect the composition.' },
      { title: 'What I bring back to product work', body: 'A clear focal point and an expressive visual style don’t have to compete. Experiments like these are a way to practice building hierarchy while keeping a piece memorable.' },
    ],
  },
]
