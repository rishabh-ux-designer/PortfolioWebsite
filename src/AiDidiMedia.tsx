import type { Project } from './projects'

const assetPathPrefix = '/assets'
const asset = (name: string) => `${assetPathPrefix}/${name}`

const coverColumns = [
  ['77afc.png', 'fa0ec.png', -110, 295.28],
  ['50844.png', '77afc.png', 38.73, 444.01],
  ['55383.png', 'f9fc0.png', -110, 295.28],
  ['7cef6.png', '55383.png', 38.73, 444.01],
  ['25c9d.png', 'ca5d5.png', -80.25, 325.28],
] as const

const audiences = [
  {
    label: 'Kids & students',
    image: 'd6f99.png',
    size: 4096,
    needs: ['Learn with personalized AI guidance.', 'Ask questions and get help right away.', 'Complete homework and prepare for exams.', 'Practice and revise lessons.'],
  },
  {
    label: 'Parents',
    image: '806a4.png',
    size: 2000,
    needs: ['Stay up to date with school activities.', 'Track their child’s learning progress.', 'Get personalized recommendations to support learning.'],
  },
]

const platformFacts = [
  ['10 lakh+', 'User base'],
  ['15,000+', 'Schools connected'],
  ['4,000+', 'Daily active users'],
  ['4.2/5', 'App Store rating'],
]

const process = [
  { title: 'Initial sketches', file: '92780.png', alt: 'Hand-drawn sketches of the AI Didi interface.', width: 4096, height: 3072, arrow: 'f0774.svg' },
  { title: 'First wireframe', file: 'a39c3.png', alt: 'Low-fidelity mobile home screen with placeholder content.', width: 360, height: 800, arrow: 'b26cf.svg' },
  { title: 'Second wireframe', file: 'fa0ec.png', alt: 'Grayscale home screen with school updates and topic cards.', width: 360, height: 800, arrow: 'd20c6.svg' },
  { title: 'Final design', file: 'fa0ec.png', alt: 'Final home screen with school updates, topic cards, and the Let’s Talk button.', width: 360, height: 800 },
]

const iterations = [
  {
    title: 'Version 1',
    file: 'efcd8.png',
    alt: 'Early chat design with a purple voice button.',
    arrow: '93e69.svg',
    feedback: [['daf1e.svg', 'The layout lacked balance.'], ['efba2.svg', 'Elements occupied too much space.']],
  },
  {
    title: 'Version 2',
    file: '0f1d1.png',
    alt: 'Second chat design with a paler background and blue voice button.',
    arrow: 'bb2e4.svg',
    feedback: [['68072.svg', 'Too much white space.'], ['efba2.svg', 'The styling didn’t feel suited to children.']],
  },
  {
    title: 'Final',
    file: 'ca5d5.png',
    alt: 'Final chat design with school updates, the Didi character, and a microphone button.',
    feedback: [['68072.svg', 'Improved visual hierarchy.'], ['68072.svg', 'Added background doodles.']],
  },
]

export default function AiDidiMedia({ slot, alt, lazy }: { slot: 'cover' | keyof Project['study']; alt?: string; lazy?: boolean }) {
  if (slot === 'cover') {
    return (
      <div className="didi-cover" role="img" aria-label={alt}>
        {coverColumns.flatMap(([first, second, firstTop, secondTop], column) =>
          [first, second].map((file, row) => (
            <img
              key={`${column}-${row}`}
              src={asset(file)}
              alt=""
              loading={lazy ? 'lazy' : undefined}
              style={{
                left: `${((45 + 202.64 * column) / 1074) * 100}%`,
                top: `${((row === 0 ? firstTop : secondTop) / 577.52) * 100}%`,
              }}
            />
          )),
        )}
      </div>
    )
  }

  if (slot === 'audience') {
    return (
      <div className="didi-audience">
        <div className="didi-platform">
          <h3 className="eyebrow">Platform figures from the project brief</h3>
          <dl className="didi-facts">
            {platformFacts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
        <div className="didi-personas">
          {audiences.map(({ label, image, size, needs }, index) => (
            <article className="didi-persona" key={label}>
              <p className="eyebrow">USER TYPE / 0{index + 1}</p>
              <img src={asset(image)} alt="" width={size} height={size} loading="lazy" />
              <h3>{label}</h3>
              <ul>{needs.map((need) => <li key={need}>{need}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    )
  }

  if (slot === 'user-flow') {
    return (
      <figure className="didi-flow">
        <a href={asset('59cfe.png')} target="_blank" rel="noreferrer" aria-label="Open the full-size AI Didi user-flow diagram in a new tab">
          <img src={asset('59cfe.png')} alt="AI Didi user flow from entry and sign-up to learning features." width={4096} height={1130} loading="lazy" />
        </a>
        <figcaption className="eyebrow">AI Didi user flow · Select to open full size</figcaption>
      </figure>
    )
  }

  if (slot === 'design-process') {
    return (
      <div className="didi-sequence didi-sequence--process">
        {process.map(({ title, file, alt: description, width, height, arrow }, index) => (
          <figure className={`didi-stage didi-stage--${index + 1}`} key={title}>
            <div className="didi-stage-screen">
              <img src={asset(file)} alt={description} width={width} height={height} loading="lazy" />
              {arrow && <img src={asset(arrow)} alt="" className="didi-sequence-arrow" />}
            </div>
            <figcaption className="eyebrow">{title}</figcaption>
          </figure>
        ))}
      </div>
    )
  }

  if (slot === 'iterations') {
    return (
      <div className="didi-sequence didi-sequence--iterations">
        {iterations.map(({ title, file, alt: description, arrow, feedback }) => (
          <figure className="didi-stage" key={title}>
            <div className="didi-stage-screen">
              <img src={asset(file)} alt={description} width={360} height={800} loading="lazy" />
              {arrow && <img src={asset(arrow)} alt="" className="didi-sequence-arrow" />}
            </div>
            <figcaption>
              <p className="eyebrow">{title}</p>
              <ul>{feedback.map(([icon, note]) => <li key={note}><img src={asset(icon)} alt="" />{note}</li>)}</ul>
            </figcaption>
          </figure>
        ))}
      </div>
    )
  }

  if (slot === 'decisions') {
    return (
      <figure className="didi-final">
        <div>
          <img src={asset('f9fc0.png')} alt="Final AI Didi home screen with school updates and learning topics." width={360} height={800} loading="lazy" />
          <img src={asset('7cef6.png')} alt="Final AI Didi account options with font and background settings." width={360} height={800} loading="lazy" />
        </div>
        <figcaption className="eyebrow">Final home and account screens</figcaption>
      </figure>
    )
  }

  return null
}
