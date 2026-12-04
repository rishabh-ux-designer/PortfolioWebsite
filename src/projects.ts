export type Project = {
  id: string
  number: string
  type: string
  title: string
  summary: string
  cover:
    | { kind: 'image'; src: string; alt: string; width: number; height: number }
    | { kind: 'didi' | 'nbfc'; alt: string }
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
    decisions: { title: string; body: string | string[] }[]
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
    id: 'nbfc',
    number: '03',
    type: 'PRODUCT DESIGN / FINTECH',
    title: 'NBFC Document Collection Portal',
    summary: 'A mobile portal for collecting and reviewing KYC and supporting documents for school financing applications.',
    cover: { kind: 'nbfc', alt: 'NBFC Document Collection Portal. Three mobile screens show a document upload, the KYC application queue, and a submission summary.' },
    imageCaption: 'Document upload, KYC review, and submission screens',
    role: 'Product design',
    focus: 'Document collection, KYC review, mobile workflows',
    study: {
      overview: 'The portal organizes documents for school financing applications at a non-banking financial company (NBFC). The screens cover three parts of the workflow: finding an application, checking which documents it needs, and reviewing individual uploads.',
      challenge: 'An application can include documents for the school, the borrower, and a guarantor. The interface needs to show what is missing, what is waiting for review, and what needs to be uploaded again.',
      approach: 'The application queue separates KYC from verification and supports search by application ID, school name, or UDISE code. Inside an application, a submission checklist groups documents by category and shows how many have been uploaded.',
      decisions: [
        { title: 'Show progress at each level', body: 'Application cards show review status, while the submission checklist shows upload counts for each document category.' },
        { title: 'Flag rejected uploads in place', body: 'Thumbnails show the files already on record, with rejected uploads marked where the user can review or replace them.' },
      ],
    },
  },
  {
    id: 'ai-didi',
    number: '04',
    type: 'PRODUCT DESIGN / EDUCATION',
    title: 'AI Didi',
    summary: 'An always-available learning companion for school students, built around what they’re actually learning in class.',
    cover: { kind: 'didi', alt: 'AI Didi, 24/7 Smart Companion & Educator. Two mobile screens show the learning home screen and a voice conversation about school updates.' },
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
        {
          title: 'Accessibility & Readability',
          body: [
            'Added adjustable font sizes (Small, Medium, Large) based on user feedback.',
            'Improved readability for children across different age groups (KG–12).',
          ],
        },
        {
          title: 'Personalization',
          body: [
            'Introduced customisable chat background themes.',
            'Allowed students to personalize their learning environment.',
            'Increased engagement through a fun and child-friendly interface.',
          ],
        },
        {
          title: 'Progress Tracking',
          body: [
            'Added a Continue Learning section on the home screen.',
            'Displayed lesson completion percentage.',
            'Displayed the last topic the student studied.',
          ],
        },
      ],
    },
  },
  {
    id: 'indigo',
    number: '05',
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
]
