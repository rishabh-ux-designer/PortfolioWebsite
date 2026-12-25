import { StudyDiagram, StudyPersonas, type FullStudy } from './StudyMedia'

const asset = (name: string) => `/assets/${name}`
const icon = (name: string) => asset(`ai-didi-study/${name}.svg`)
const check = asset('ai-didi-decisions/68072.svg')

const didiHero = asset('ai-didi-study/screen-composite.png')

const problems = [
  ['Contextual disconnect', 'Standard tutoring tools lack awareness of the specific topics a teacher covered that day, making it harder to provide relevant help.'],
  ['Classroom hesitation', 'Many students feel shy or embarrassed to ask questions in front of their peers, leaving fundamental doubts unresolved.'],
  ['Limited availability', 'Teachers and parents are not always available (or equipped) to help with specific subject doubts late at night.'],
  ['Low engagement', 'Traditional revision methods can feel tedious, leading to a drop in student interest and slower knowledge retention.'],
]

const platformFacts = [
  ['User base', '10 lakh+'],
  ['Schools connected', '15,000+'],
  ['Daily active users', '4,000+'],
  ['App Store rating', '4.2/5'],
]

const people = [
  {
    title: 'Kids & Students',
    art: <div className="didi-child"><img src={asset('d6f99.png')} alt="" loading="lazy" /></div>,
    needs: ['Learn with personalized AI guidance.', 'Ask questions and get instant doubt resolution.', 'Complete homework and prepare for exams.', 'Practice, revise, and improve learning every day.'],
  },
  {
    title: 'Parents',
    art: <img src={asset('806a4.png')} alt="" width="70" height="70" loading="lazy" />,
    needs: ["Stay updated on your child's learning progress.", "Support your child's learning journey with personalized recommendations.", "Access your child's school updates and learning progress."],
  },
]

const process = [
  ['Initial Sketches', '92780.png', 'Hand-drawn sketches of the AI Didi interface.', '1caf498cc0230558'],
  ['1st Wireframe', 'a39c3.png', 'Low-fidelity mobile home screen with placeholder content.', 'ede39c8389d74fd8'],
  ['2nd Wireframe', 'fa0ec.png', 'Grayscale home screen with school updates and topic cards.', 'd26ec9680db25680'],
  ['Final Design', 'fa0ec.png', 'Final home screen with school updates, topic cards, and the Let’s Talk button.'],
] as const

const iterations = [
  {
    title: 'Version 1', file: 'efcd8.png', alt: 'Early chat design with a purple voice button.', arrow: 'bac5842851146a77',
    notes: [[icon('8474dd0576bd364a'), 'Lacks balance in layout.'], [icon('b9a497ca440071c1'), 'Occupies too much space.']],
  },
  {
    title: 'Version 2', file: '0f1d1.png', alt: 'Second chat design with a paler background and blue voice button.', arrow: '054fc3124bdcfdf2',
    notes: [[check, 'Excessive white space.'], [icon('b9a497ca440071c1'), 'Not suitable for children.']],
  },
  {
    title: 'Final', file: 'ca5d5.png', alt: 'Final chat design with school updates, the Didi character, and a microphone button.',
    notes: [[check, 'Improve visual hierarchy.'], [check, 'Add doodles in the background.']],
  },
]

const decisions = [
  ['Accessibility & Readability', 'Added adjustable font sizes (Small, Medium, Large) based on user feedback.', 'Improved readability for children across different age groups (KG–12).'],
  ['Personalization', 'Introduced customisable chat background themes.', 'Allowed students to personalize their learning environment.', 'Increased engagement through a fun and child-friendly interface.'],
  ['Progress Tracking', 'Added a Continue Learning section on the home screen.', 'Displayed lesson completion percentage.', 'Displayed the last topic the student studied.'],
]

function FeedbackNotes({ notes }: { notes: string[][] }) {
  return <ul className="study-feedback" role="list">{notes.map(([src, text]) => <li key={text}><img src={src} alt="" loading="lazy" />{text}</li>)}</ul>
}

export const didiStudy: FullStudy = {
  title: 'AI Didi',
  tagline: 'The 24/7 Smart Companion & Educator',
  intro: 'AI Didi is an intelligent, empathetic educational companion designed for school students. Acting as a 24/7 digital tutor and friendly mentor, the platform integrates directly with school communication channels and curriculum materials. By knowing exactly what was taught in class on any given day, AI Didi provides highly contextual support—resolving doubts, offering detailed video explanations for homework, and accelerating learning through curriculum-aligned games.',
  hero: <a className="block w-full rounded-xl" href={didiHero} aria-label="Enlarge the AI Didi screen preview">
    <img
      className="block h-auto w-full rounded-xl object-contain"
      src={didiHero}
      alt="AI Didi mobile screens showing lesson revision, school updates, chat, account switching, and appearance settings."
      width={2148}
      height={1156}
      decoding="async"
    />
  </a>,
  caption: 'AI Didi · Learning, conversation, and personalization screens',
  chapters: [
    {
      id: 'challenge', title: 'Problem Statement',
      body: <>
        <p>Students frequently encounter roadblocks when trying to complete homework or revise daily lessons outside of school hours.</p>
        <div className="study-pair">
          {problems.map(([title, text]) => <div className="study-panel" key={title}><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </>,
    },
    {
      id: 'platform', title: 'Target Audience',
      body: <dl className="study-stats">{platformFacts.map(([label, value]) => <div key={label}><dt className="eyebrow">{label}</dt><dd>{value}</dd></div>)}</dl>,
    },
    {
      id: 'audience', title: 'Who I Designed For',
      body: <>
        <p>Didi is an AI learning companion designed for KG–12 students and their parents, helping them stay up to date with school activities, answer questions, and provide personalized study support.</p>
        <StudyPersonas people={people} />
      </>,
    },
    {
      id: 'user-flow', title: 'User Flow',
      body: <>
        <p>Students can access the platform through the app or a direct link. After entering their details, they can navigate to the main learning features and choose what they want to do next.</p>
        <StudyDiagram src={asset('59cfe.png')} alt="Flow diagram showing entry from the app or a link, student sign-up, and paths to the main learning features." width={4096} height={1130} caption="AI Didi user flow" />
      </>,
    },
    {
      id: 'design-process', title: 'Design Process',
      body: <>
        <p>The app design evolved from early sketches to two rounds of wireframes before reaching the final interface.</p>
        <div className="study-panel study-sequence didi-process">
          {process.map(([title, file, alt, arrow], index) => (
            <figure className={`didi-step didi-step--${index + 1}`} key={title}>
              <div className="didi-step-media">
                <div className="didi-step-frame"><img src={asset(file)} alt={alt} width={index ? 360 : 4096} height={index ? 800 : 3072} loading="lazy" /></div>
                {arrow && <img src={icon(arrow)} className="study-sequence-arrow" alt="" loading="lazy" />}
              </div>
              <figcaption className="study-label eyebrow">{title}</figcaption>
            </figure>
          ))}
        </div>
      </>,
    },
    {
      id: 'iterations', title: 'Design Iterations',
      body: <>
        <p>The UI underwent multiple revisions in the final design phase. Updates and enhancements were made based on testing results, feedback from my project manager and CEO, and overall aesthetic considerations.</p>
        <div className="study-panel study-sequence didi-iterations">
          {iterations.map(({ title, file, alt, arrow, notes }) => (
            <figure className="didi-step" key={title}>
              <div className="didi-step-media">
                <div className="didi-step-frame"><img src={asset(file)} alt={alt} width="360" height="800" loading="lazy" /></div>
                {arrow && <img src={icon(arrow)} className="study-sequence-arrow" alt="" loading="lazy" />}
              </div>
              <figcaption><span className="study-label eyebrow">{title}</span><FeedbackNotes notes={notes} /></figcaption>
            </figure>
          ))}
        </div>
      </>,
    },
    {
      id: 'decisions', title: 'Key Design Decisions Based on Feedback', navTitle: 'Design Decisions',
      body: <div className="study-panel didi-decisions">
        <div className="didi-decision-screens">
          <img src={asset('f9fc0.png')} alt="The AI Didi home screen with school updates and Continue Learning." width="360" height="800" loading="lazy" />
          <img src={asset('7cef6.png')} alt="The AI Didi account panel with font and background settings." width="360" height="800" loading="lazy" />
        </div>
        <div className="didi-decision-notes">
          {decisions.map(([title, ...notes]) => (
            <section key={title}><h3>{title}</h3><FeedbackNotes notes={notes.map((note) => [check, note])} /></section>
          ))}
        </div>
      </div>,
    },
  ],
}
