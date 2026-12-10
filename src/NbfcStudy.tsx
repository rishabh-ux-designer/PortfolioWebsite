import { teamIconLayers } from './nbfcTeamIcon'
import StudyArtwork, { StudyDiagram, StudyPersonas, type FullStudy } from './StudyMedia'

const asset = (name: string) => `/assets/nbfc-study/${name}`

const people = [
  {
    title: 'Field Employees (Mobile App)',
    art: <img src={asset('33e66d91751740eb.svg')} alt="" loading="lazy" />,
    needs: [
      'Visit schools to collect applicant information.',
      'Fill out school and applicant details.',
      'Capture and upload KYC documents and financial records.',
      'Submit collected data for internal assessment.',
    ],
  },
  {
    title: 'Internal Team (Web Portal)',
    art: <div className="nbfc-team-icon">
      {teamIconLayers.map(([file, inset, width, height]) => (
        <span key={`${file}:${inset}`} style={{ inset }}><img src={asset(file)} alt="" loading="lazy" style={{ width, height }} /></span>
      ))}
    </div>,
    needs: [
      'Review submitted school and applicant details.',
      'Verify KYC documents and credit scores.',
      'Use AI to analyze financial records and assess loan eligibility.',
      'Review applications and forward eligible cases to NBFCs for approval.',
    ],
  },
]

const architecture = [
  {
    title: 'Mobile App',
    items: ['School information', 'KYC verification', 'Document capture', 'Add members', 'Financial document upload', 'Live location sharing', 'Loan application submission', 'Status tracking'],
  },
  {
    title: 'Web Dashboard',
    items: ['Manage and edit applications', 'Approve or reject applications', 'School information', 'Document verification', 'AI financial insights', 'Approval workflow', 'Status tracking', 'Download all documents'],
  },
]

const mobileScreens = [
  ['16ea3ce8ad4282bd.png', 'Application queue with KYC and Verification tabs.', 1602],
  ['ce8358bdc433b04f.png', 'Verification queue showing document review progress by application.', 1602],
  ['5b9c202ef5362b12.png', 'KYC details with applicant status and an option to add a person.', 1600],
] as const

const feedback = [
  ['Field Executive', 'Now I can collect all applicant and school information in one app and submit it directly to the internal team. The automatic receipt capture saves time and eliminates manual paperwork.'],
  ['Operations Manager', 'AI analyzes thousands of school fee receipts in one click, allowing us to review applications and make approval decisions much faster.'],
]

export const nbfcStudy: FullStudy = {
  title: 'Sofia NBFC',
  tagline: 'AI-powered loan processing platform for an NBFC',
  intro: 'Designed an AI-powered loan processing platform for an NBFC that provides financial services to schools. The platform combines a mobile app for field employees with a centralized web dashboard to manage applicant onboarding, KYC verification, credit score checks, school document collection, and financial assessment. AI helps analyze previous-year fee receipts to estimate school revenue and support loan amount calculations.',
  hero: <StudyArtwork label="Sofia NBFC web dashboard showing the application queue and a document review workspace" height={578} layers={[
    { src: asset('7bd7420e0dfb1087.png'), box: [496, 161, 524, 455], className: 'nbfc-dashboard nbfc-dashboard--back' },
    { src: asset('f22a943a50585efd.png'), box: [61.59, 54.05, 630.02, 589.87], className: 'nbfc-dashboard' },
  ]} />,
  caption: 'Sofia NBFC · Application tracking and document verification',
  chapters: [
    {
      id: 'challenge', title: 'Challenge',
      body: <p>The loan assessment process involved multiple manual steps, including KYC verification, credit score checks, document collection, and financial analysis. Field employees spent significant time reviewing fee receipts to calculate school income and turnover, making loan processing slow and application tracking difficult for both employees and management.</p>,
    },
    {
      id: 'audience', title: 'Who I Designed For',
      body: <><p>The mobile app and web portal were designed for two teams that work on the same loan application.</p><StudyPersonas people={people} /></>,
    },
    {
      id: 'information-architecture', title: 'Information Architecture',
      body: <div className="study-pair">
        {architecture.map(({ title, items }) => (
          <section className="study-panel" key={title}>
            <h3>{title}</h3>
            <ul className="study-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        ))}
      </div>,
    },
    {
      id: 'user-flow', title: 'Field Employee Flow', navTitle: 'Mobile Flow',
      body: <>
        <p>Field employees create loan applications, collect school details and documents, and submit them to the internal team for further processing.</p>
        <StudyDiagram src={asset('eab63491940faf6a.png')} alt="Field employee flow from application creation and school details through KYC, document collection and submission." width={4096} height={1253} caption="Field employee flow" />
      </>,
    },
    {
      id: 'team-flow', title: 'Internal Team Flow', navTitle: 'Web Flow',
      body: <>
        <p>The internal team reviews KYC, then verifies school, borrower, and guarantor documents in the web portal. If something needs correcting, the field employee can fix it in the mobile app and resubmit it for review.</p>
        <StudyDiagram src={asset('3f1e694f6becd007.png')} alt="Internal team flow from the applications list through KYC, document review, and approval or rejection with a resubmission loop." width={4096} height={1176} caption="Internal team flow" />
      </>,
    },
    {
      id: 'design-process', title: 'Design Process',
      body: <>
        <p>I explored the design for the platform in low-fidelity wireframes, then high-fidelity explorations, before landing on the final shipped design.</p>
        <div className="study-panel study-sequence nbfc-comparison">
          <figure>
            <img src={asset('211ab2001855b458.png')} alt="Low-fidelity wireframe for the web document review dashboard." width="2160" height="1494" loading="lazy" />
            <figcaption className="study-label eyebrow">Wireframe</figcaption>
          </figure>
          <img src={asset('ef11a72adcf58182.svg')} alt="" className="study-sequence-arrow" loading="lazy" />
          <figure>
            <img src={asset('3dd11bd2f0b5786d.png')} alt="Final dashboard with review actions, document thumbnails, and approval status." width="2160" height="1494" loading="lazy" />
            <figcaption className="study-label study-label--final eyebrow">Final Design</figcaption>
          </figure>
        </div>
      </>,
    },
    {
      id: 'mobile-experience', title: 'Mobile Experience',
      body: <figure className="study-panel">
        <div className="nbfc-mobile-screens">
          {mobileScreens.map(([file, alt, height]) => (
            <div key={file}><img src={asset(file)} alt={alt} width="750" height={height} loading="lazy" /></div>
          ))}
        </div>
        <figcaption className="eyebrow">Mobile experience · Field executive workflows</figcaption>
      </figure>,
    },
    {
      id: 'feedback', title: 'Colleague Feedback',
      body: <>
        <p>I received feedback from both field and internal employees I collaborated with on the project, which was shared during performance reviews.</p>
        <div className="study-pair">
          {feedback.map(([role, quote]) => (
            <figure className="study-panel nbfc-quote" key={role}>
              <img src={asset('4bf0777fea998660.svg')} alt="" loading="lazy" />
              <blockquote><p>{quote}</p></blockquote>
              <figcaption><strong>— {role}</strong><span className="eyebrow">Uolo Etech</span></figcaption>
            </figure>
          ))}
        </div>
      </>,
    },
    {
      id: 'gallery', title: 'Product Screens',
      body: <StudyArtwork label="Sofia NBFC screens for document verification, fee receipt analysis, KYC, borrower details, and rejected uploads" height={606} lazy layers={[
        { src: asset('6f3cb1993b2fa8dd.png'), box: [31, 374.46, 391, 297] },
        { src: asset('16ea3ce8ad4282bd.png'), box: [450.28, -110, 174, 377], className: 'study-artwork-phone nbfc-phone' },
        { src: asset('3f27ba4952e2fb7f.png'), box: [450.28, 295.28, 174, 377], className: 'study-artwork-phone nbfc-phone' },
        { src: asset('a3984377475621c3.png'), box: [652.92, 38.73, 174, 377], className: 'study-artwork-phone nbfc-phone' },
        { src: asset('2d9dcef9037c88d9.png'), box: [652.92, 444.01, 174, 377], className: 'study-artwork-phone nbfc-phone' },
        { src: asset('86b7a8ef6509a5f2.png'), box: [855.56, -80.25, 174, 377], className: 'study-artwork-phone nbfc-phone' },
        { src: asset('a986e2639f24f8b8.png'), box: [855.56, 325.28, 174, 377], className: 'study-artwork-phone nbfc-phone' },
        { src: asset('24cf718067e01733.png'), box: [31, 29.46, 391, 317] },
      ]} />,
    },
  ],
}
