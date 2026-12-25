import { useLayoutEffect, useRef, useState, type ComponentType, type PointerEvent, type ReactNode } from 'react'
import DidiCollage from './cards/DidiCollage'
import EchoCollage from './cards/EchoCollage'
import HelprCollage from './cards/HelprCollage'
import NbfcCollage from './cards/NbfcCollage'

type CardContent = {
  title: string
  subtitle: string
  description: string
  years: string
  role: string
  scope: string
  /** Which side the collage sits on at desktop widths. */
  collage: 'left' | 'right'
  Collage?: ComponentType
}

// Short copy for each work card, matching the case-study content.
const cards: Record<string, CardContent> = {
  'iecho-feature': {
    title: 'Echo India',
    subtitle: 'Conversation Platform Feature',
    description: 'Designed the end-to-end Discussion feature for doctors and patients across mobile and desktop. Conversations became a feed so doctors’ discussions stay on the platform instead of WhatsApp, shaped by user research, card sorting and usability testing.',
    years: '2024–2025',
    role: 'UX Designer',
    scope: 'Research, UI/UX Design, Usability testing',
    collage: 'left',
    Collage: EchoCollage,
  },
  helpr: {
    title: 'Help R',
    subtitle: 'Connecting homeowners directly with domestic helpers.',
    description: 'Helpr is an innovative solution aimed at connecting homeowners with reliable domestic helpers such as maids, helpers, and cooks. The app facilitates seamless booking of domestic helpers on a monthly basis, ensuring continuity of service and customer satisfaction.',
    years: '2024',
    role: 'Product Designer',
    scope: 'Problem thinking, Problem solving, User research, User flow',
    collage: 'left',
    Collage: HelprCollage,
  },
  nbfc: {
    title: 'NBFC',
    subtitle: 'Non-Banking Financial Company',
    description: 'Designed an AI-powered loan processing platform for an NBFC that provides financial services to schools. The platform combines a mobile app for field employees with a centralized web dashboard to manage applicant onboarding, KYC verification, credit score checks, school document collection, and financial assessment.',
    years: '2025-2026',
    role: 'Product Designer',
    scope: 'Strategy, UI/UX Design, User flow',
    collage: 'right',
    Collage: NbfcCollage,
  },
  'ai-didi': {
    title: 'AI DIDI',
    subtitle: 'The 24/7 Smart Companion & Educator',
    description: 'AI Didi is an intelligent, AI-powered learning companion that supports students 24/7. It provides personalized, curriculum-aligned guidance based on classroom learning. From resolving doubts to explaining homework through videos, AI Didi makes learning more engaging and accessible. With interactive educational games and friendly mentorship, it helps students learn smarter and build confidence.',
    years: '2026',
    role: 'Product Designer',
    scope: 'Strategy, UI/UX Design, Research',
    collage: 'right',
    Collage: DidiCollage,
  },
}

const stage = { width: 774, height: 782 }

// Scales the fixed-size collage artwork to whatever width its column gets.
function ScaledStage({ children, label }: { children: ReactNode; label: string }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const update = () => setScale(Math.min(1, frame.clientWidth / stage.width))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={frameRef} className="work-stage" role="img" aria-label={label} style={{ height: stage.height * scale }}>
      <div aria-hidden="true" className="work-stage-inner" style={{ width: stage.width, height: stage.height, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}

export function WorkArtwork({ id, label, children, homepage = false }: { id: string; label: string; children: ReactNode; homepage?: boolean }) {
  const Collage = cards[id]?.Collage
  return Collage
    ? <ScaledStage label={label}>{Collage === EchoCollage ? <EchoCollage zeroSelectedImagePadding={homepage} /> : <Collage />}</ScaledStage>
    : <div className="work-frame">{children}</div>
}

type WorkCardProps = {
  id: string
  fallbackTitle: string
  fallbackSubtitle: string
  fallbackDescription: string
  role: string
  scope: string
  year?: number
  href: string
  alt: string
  /** Artwork used when a project has no hand-built collage. */
  arrow: ReactNode
  art: ReactNode
}

function followPointer({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLElement>) {
  if (pointerType === 'touch') return
  const bounds = currentTarget.getBoundingClientRect()
  currentTarget.style.setProperty('--drift-x', `${(clientX - bounds.left) / bounds.width - 0.5}`)
  currentTarget.style.setProperty('--drift-y', `${(clientY - bounds.top) / bounds.height - 0.5}`)
}

function resetPointer({ currentTarget }: PointerEvent<HTMLElement>) {
  currentTarget.style.removeProperty('--drift-x')
  currentTarget.style.removeProperty('--drift-y')
}

export default function WorkCard({ id, fallbackTitle, fallbackSubtitle, fallbackDescription, role, scope, year, href, alt, art, arrow }: WorkCardProps) {
  const content = cards[id]
  const meta = [
    ['Years', content?.years ?? String(year ?? '')],
    ['Role', content?.role ?? role],
    ['Scope', content?.scope ?? scope],
  ]

  return (
    <article className="work-card" onPointerMove={followPointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer} data-scroll-card data-collage={content?.collage ?? 'left'} aria-labelledby={`work-${id}-title`}>
      <div className="work-copy">
        <div className="work-intro">
          <header>
            <h3 id={`work-${id}-title`}>{content?.title ?? fallbackTitle}</h3>
            <p className="work-subtitle eyebrow">{content?.subtitle ?? fallbackSubtitle}</p>
          </header>
          <p className="case-summary">{content?.description ?? fallbackDescription}</p>
        </div>
        <dl className="case-meta work-meta">
          {meta.filter(([, value]) => value).map(([term, value]) => (
            <div key={term}><dt className="eyebrow">{term}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <a className="primary-button work-link" href={href} aria-label={`View case study: ${fallbackTitle}`}>
          View Case Study
          {arrow}
        </a>
      </div>
      <div className="work-art">
        <WorkArtwork id={id} label={alt} homepage>{art}</WorkArtwork>
      </div>
    </article>
  )
}
