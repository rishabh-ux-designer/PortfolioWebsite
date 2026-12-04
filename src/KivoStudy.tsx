const assetPathPrefix = '/assets/kivo'

const dimensions = {
  '1b586.png': [4096, 1373],
  '7e9b5.png': [4096, 1557],
  '2c90b.png': [3842, 2100],
  '239af.png': [3842, 2344],
  'd405b.png': [3842, 2706],
  'f8fa6.png': [3842, 2162],
  '87c35.png': [3426, 4096],
  '20cff.png': [1840, 1136],
  'ea8b1.png': [3842, 2162],
  'df987.png': [3426, 4096],
  '7afcb.png': [1758, 1658],
  '077cb.png': [3056, 642],
} as const

type Screen = keyof typeof dimensions

function ScreenImage({ file, alt, className }: { file: Screen; alt: string; className?: string }) {
  const [width, height] = dimensions[file]
  return <img className={className} src={`${assetPathPrefix}/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
}

function Decoration({ file, className }: { file: string; className?: string }) {
  return <img className={className} src={`${assetPathPrefix}/${file}`} alt="" loading="lazy" />
}

type ShotProps = {
  file: Screen
  alt: string
  ratio?: number
  top?: boolean
  overlay?: Screen
  mode?: 'request' | 'modal' | 'receipt'
}

function Shot({ file, alt, ratio, top, overlay, mode }: ShotProps) {
  return (
    <div className={`kivo-shot${top ? ' kivo-shot--top' : ''}${mode ? ` kivo-shot--${mode}` : ''}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <ScreenImage file={file} alt={alt} className="kivo-shot-base" />
      {overlay && <ScreenImage file={overlay} alt="" className="kivo-shot-overlay" />}
    </div>
  )
}

const problems = [
  'No structured system for business travel approvals and expense claims.',
  'Employees submitted verbal or informal travel requests.',
  'Fake bills or unnecessary reimbursements were common due to lack of visibility.',
  'HR had to manually check and track expenses via email or spreadsheets.',
  'No central platform to verify or audit trip purposes and actual expenses.',
]

const goals = [
  'Enable employees to submit travel plans and upload expenses directly inside Kivo.ai.',
  'Prevent unverified or inflated reimbursements.',
  'Build a simple, fast, and mobile-friendly UI.',
  'Give RMs/HR the ability to approve or reject with transparency.',
  'Improve employee accountability and financial control.',
  'Maintain a clear audit trail for all trips and claims.',
]

const stages = [
  { title: 'Discover', base: '21b4a.svg', image: '81d75.png', size: 86 },
  { title: 'User Research', base: '1d8ca.svg', image: 'f54ce.png', size: 93 },
  { title: 'Ideate', base: '21b4a.svg', image: '6d8f5.png', size: 103 },
  { title: 'UI Design', base: '21b4a.svg', image: '72eca.png', size: 81 },
]

const approach = [
  ['User-Centered:', 'Designed flows separately for employees, RMs, and HR to match their roles.'],
  ['Modular Layout:', 'Tabs and sections for Travel Requests, Expense Claims, and History.'],
  ['Status Transparency:', 'Colored labels and real-time updates ("Pending", "Approved", "Rejected", "Claimed").'],
  ['Bill Upload Simplicity:', 'Quick upload for food, hotel, and transport receipts (JPEG, PDF, etc.)'],
  ['Error Prevention:', 'Block submission without documents or mandatory fields.'],
]

const gallery: ShotProps[] = [
  { file: '2c90b.png', alt: 'HR travel request queue.', ratio: 713 / 390 },
  { file: '239af.png', alt: 'Travel request and bill upload screen.', ratio: 640.41 / 390 },
  { file: 'd405b.png', alt: 'Kivo.ai travel details screen.', ratio: 694 / 390, top: true },
  { file: 'f8fa6.png', alt: 'Employee travel request list.', ratio: 713 / 401 },
  { file: '87c35.png', alt: 'Travel and expense details view.', ratio: 731 / 399, top: true },
  { file: 'f8fa6.png', alt: 'Raise Request form over the employee travel request list.', ratio: 713 / 401.603, overlay: '20cff.png', mode: 'modal' },
  { file: 'ea8b1.png', alt: 'Travel and expense list with status labels.', ratio: 713 / 401 },
  { file: 'df987.png', alt: 'Travel Expense Report showing submitted trip details and bills.', ratio: 712.41 / 400.913, top: true },
  { file: 'df987.png', alt: 'Receipt preview over the Travel Expense Report.', ratio: 714.237 / 401.941, top: true, overlay: '7afcb.png', mode: 'receipt' },
]

function ProcessSteps() {
  return (
    <ol className="kivo-process" role="list">
      {stages.map(({ title, base, image, size }, index) => (
        <li key={title}>
          <div className="kivo-process-icon">
            <Decoration file={base} />
            <img src={`${assetPathPrefix}/${image}`} alt="" width={size} height={size} loading="lazy" />
          </div>
          <span>{title}</span>
          {index < stages.length - 1 && <Decoration file="05394.svg" className="kivo-process-arrow" />}
        </li>
      ))}
    </ol>
  )
}

function InterfaceComparison() {
  return (
    <div className="kivo-comparison">
      <figure>
        <figcaption>Employee Screen</figcaption>
        <Shot file="f8fa6.png" alt="Employee travel requests dashboard." ratio={587 / 331} />
      </figure>
      <figure>
        <figcaption>HR Screen</figcaption>
        <div className="kivo-annotated kivo-tracking">
          <Shot file="2c90b.png" alt="HR dashboard for monitoring and approving employee travel requests." ratio={606 / 331} />
          <div className="kivo-annotation-stage kivo-tracking-lines" aria-hidden="true">
            <Decoration file="69a5c.svg" className="kivo-line-start" />
            <Decoration file="9b2a1.svg" className="kivo-line-end" />
          </div>
        </div>
        <p className="kivo-annotation-label">Live Tracking Status</p>
      </figure>
    </div>
  )
}

function ApplyingForTravel() {
  return (
    <div className="kivo-application">
      <figure>
        <figcaption>Raise Request</figcaption>
        <Shot file="f8fa6.png" alt="Raise Request dialog showing dates, destination, travel details, and a submit button." ratio={1037 / 584.748} overlay="20cff.png" mode="request" />
      </figure>
      <figure>
        <figcaption>Upload Bills</figcaption>
        <div className="kivo-annotated kivo-upload">
          <Shot file="239af.png" alt="Travel request details with fields for transport and bill attachments." ratio={1037 / 633.389} />
          <p className="kivo-annotation-label">Upload Bills</p>
          <Shot file="077cb.png" alt="Attachment area for reviewing and adding supporting bills." ratio={1036 / 218} />
          <div className="kivo-annotation-stage kivo-upload-lines" aria-hidden="true">
            <Decoration file="ef560.svg" className="kivo-line-start" />
            <Decoration file="e5bc6.svg" className="kivo-line-end" />
          </div>
        </div>
      </figure>
    </div>
  )
}

const chapterClass = 'case-chapter--kivo'

export const kivoChapters = [
  {
    id: 'overview', title: 'Project Overview', className: chapterClass,
    body: (
      <div className="kivo-study kivo-overview">
        <p>I designed a Travel &amp; Expense Management feature for Kivo.ai to streamline how <strong>employees request business travel and claim related expenses.</strong></p>
        <p>The feature allows employees to submit travel requests, get approvals from RMs and HR, and upload actual bills for reimbursement. It ensures transparency, <strong>reduces fake claims</strong>, and helps HR manage and verify expenses efficiently — all within a single, trackable system.</p>
      </div>
    ),
  },
  {
    id: 'challenge', title: 'The Problem', className: chapterClass,
    body: (
      <div className="kivo-study kivo-panel kivo-panel--dark kivo-problems">
        <p><strong>This created issues such as:</strong></p>
        <ul>{problems.map(problem => <li key={problem}>{problem}</li>)}</ul>
      </div>
    ),
  },
  {
    id: 'objectives', title: 'Objectives & Goals', className: chapterClass,
    body: <ul className="kivo-study kivo-goals" role="list">{goals.map(goal => <li key={goal}><Decoration file="31bfe.svg" />{goal}</li>)}</ul>,
  },
  { id: 'process', title: 'Our Process', className: chapterClass, body: <div className="kivo-study kivo-panel"><ProcessSteps /></div> },
  {
    id: 'research', title: 'User Research (key insights included)', navTitle: 'User Research', className: chapterClass,
    body: (
      <div className="kivo-study kivo-research">
        <p>I conducted user interviews with RM , HR professionals who actively use Kivo HRMS. Key insights included:</p>
        <section>
          <h3>HR Managers:</h3>
          <div className="kivo-arrow-notes">
            <Decoration file="bcf04.svg" />
            <ul role="list">
              <li>HR has to check every single detail of employee travel expenses.</li>
              <li>They prefer to avoid email for internal actions</li>
            </ul>
          </div>
        </section>
        <section>
          <h3>Reporting Managers</h3>
          <div className="kivo-arrow-notes"><Decoration file="5f2bc.svg" /><p>Approvals happen in WhatsApp. There’s no log or control.</p></div>
        </section>
      </div>
    ),
  },
  {
    id: 'approach', title: 'Design Approach', className: chapterClass,
    body: (
      <div className="kivo-study kivo-panel kivo-panel--dark">
        <p>I created a dedicated “Trvaveling” section under the Employee tab for HRs. It includes:</p>
        <div className="kivo-arrow-notes">
          <Decoration file="cab3c.svg" />
          <ul role="list">{approach.map(([title, text]) => <li key={title}><strong>{title}</strong> {text}</li>)}</ul>
        </div>
      </div>
    ),
  },
  {
    id: 'user-flow', title: 'User Flow', className: chapterClass,
    body: (
      <div className="kivo-study kivo-flows">
        <a className="kivo-shot" href={`${assetPathPrefix}/1b586.png`} target="_blank" rel="noreferrer"><ScreenImage file="1b586.png" alt="Employee travel request and expense claim flow. Open full-size diagram." /></a>
        <a className="kivo-shot" href={`${assetPathPrefix}/7e9b5.png`} target="_blank" rel="noreferrer"><ScreenImage file="7e9b5.png" alt="Reporting manager and HR approval flow. Open full-size diagram." /></a>
      </div>
    ),
  },
  { id: 'screens', title: 'UI Screens', className: `${chapterClass} case-chapter--kivo-ui`, body: <div className="kivo-study kivo-panel"><InterfaceComparison /></div> },
  { id: 'application', title: 'Applying for Travelling', className: `${chapterClass} case-chapter--kivo-ui`, body: <div className="kivo-study"><ApplyingForTravel /></div> },
  {
    id: 'gallery', title: 'All UI Screens', className: `${chapterClass} case-chapter--kivo-ui`,
    body: <div className="kivo-study kivo-panel kivo-gallery">{gallery.map((shot, index) => <Shot key={index} {...shot} />)}</div>,
  },
]
