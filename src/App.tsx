import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { didiStudy } from './AiDidiStudy'
import type { echoStudy as echoStudyData } from './EchoStudy'
import KivoCover from './KivoCover'
import CharacterCard from './CharacterCard'
import ChatBot, { ChatIcon } from './ChatBot'
import WorkCard, { WorkArtwork } from './WorkShowcase'
import { kivoChapters } from './KivoStudy'
import { nbfcStudy } from './NbfcStudy'
import type { CaseChapter } from './StudyMedia'
import UoloCover from './UoloCover'
import { projects, type Project } from './projects'

const email = 'rrishabnegi567@gmail.com'
const linkedinUrl = 'https://www.linkedin.com/in/rishabh-negi-687949262/'
const behanceUrl = 'https://www.behance.net/rishabrajput1?tracking_source=search_users%7Crishab%20negi'
const resume = '/Rishabh-Negi-Resume.pdf'
const resumeFilename = 'Rishabh_Negi_Product_Designer_Resume.pdf'

const iconPaths = {
  diagonal: 'M5 19 19 5M7 5h12v12',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  up: 'M12 20V5m-6 6 6-6 6 6',
  right: 'M4 12h15m-6-6 6 6-6 6',
  left: 'M20 12H5m6-6-6 6 6 6',
  close: 'm6 6 12 12M18 6 6 18',
  copy: 'M8 8h12v12H8zM16 8V4H4v12h4',
  spark: 'M12 3v18M3 12h18M6 6l12 12M18 6 6 18',
} as const

function Icon({ name, size = 18 }: { name: keyof typeof iconPaths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={iconPaths[name]} />
    </svg>
  )
}

function PixelFlower({ className, showFace = true }: { className?: string; showFace?: boolean }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 128 128" fill="none" shapeRendering="crispEdges">
      <path
        fill="currentColor"
        d="M54 4h20v8h6v18h10v-8h10v-8h12v8h8v12h-8v10h-8v10h18v20h-18v10h8v10h8v12h-8v8h-12v-8H90v-8H80v18h-6v8H54v-8h-6V98H38v8H28v8H16v-8H8V94h8V84h8V74H6V54h18V44h-8V34H8V22h8v-8h12v8h10v8h10V12h6z"
      />
      {showFace && <path fill="var(--flower-ink, #2025a3)" d="M45 51h8v12h-8zm30 0h8v12h-8zM45 72h8v7h22v-7h8v8h-7v7H52v-7h-7z" />}
    </svg>
  )
}

const assetPathPrefix = '/assets'
const imgLineGradient = `${assetPathPrefix}/0c4356b9816fad1c.png`
const imgGlowDarkBlue = `${assetPathPrefix}/84f542e2dedbf915.png`
const imgWhiteOverlay = `${assetPathPrefix}/31197d6b7eb20cb2.png`
const imgGlowCircle = `${assetPathPrefix}/f4cbcb4992351c1e.png`
const imgGlowWhite = `${assetPathPrefix}/206241fe7314374d.svg`

const introDelay = 200
const introProgressDuration = 3000
const introRevealDuration = 400
const introSeenKey = 'rn-portfolio-intro-seen'

// Plays once per browser session, and only on the home page.
function shouldPlayIntro() {
  if (new URLSearchParams(window.location.search).has('project') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    if (sessionStorage.getItem(introSeenKey) === '1') return false
    sessionStorage.setItem(introSeenKey, '1')
  } catch {
    // Without storage the intro simply plays on home loads.
  }
  return true
}

function PortfolioIntro({ onFinish, caseTitle, ready = true }: { onFinish: () => void; caseTitle?: string; ready?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [fading, setFading] = useState(false)
  const delay = caseTitle ? 0 : introDelay
  const progressDuration = caseTitle ? 600 : introProgressDuration
  const revealDuration = caseTitle ? 180 : introRevealDuration

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    dialog.showModal()
    return () => dialog.close()
  }, [])

  useEffect(() => {
    if (!ready) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const respectMotion = (event: MediaQueryListEvent) => { if (event.matches && !caseTitle) onFinish() }
    motion.addEventListener('change', respectMotion)

    const hold = motion.matches ? 200 : delay + progressDuration
    const fadeTimer = window.setTimeout(() => setFading(true), hold)
    const finishTimer = window.setTimeout(onFinish, hold + (motion.matches ? 0 : revealDuration))

    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(finishTimer)
      motion.removeEventListener('change', respectMotion)
    }
  }, [caseTitle, delay, onFinish, progressDuration, ready, revealDuration])

  return (
    <dialog
      ref={dialogRef}
      data-portfolio-intro=""
      aria-labelledby="intro-title"
      onCancel={(event) => event.preventDefault()}
      style={{ animationDuration: fading ? `${revealDuration}ms` : undefined }}
      className={`fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-black p-0 text-white backdrop:bg-transparent${fading ? ' motion-safe:animate-[intro-reveal_ease-out_both]' : ''}`}
    >
      <div className="relative grid min-h-full place-items-center px-4">
        <p id="intro-title" className="sr-only">{caseTitle ? `Opening case study: ${caseTitle}` : 'Opening Rishabh Negi’s portfolio'}</p>
        <div className="flex flex-col items-center justify-center">
          <p aria-hidden="true" className="font-['Poppins:ExtraBold_Italic'] italic leading-[normal] text-[52px] text-white whitespace-nowrap mb-[-20px]">
            RN
          </p>
          <div className="h-[121px] overflow-hidden relative w-[286px]" role="progressbar" aria-labelledby="intro-title">
            <div className="absolute bg-[#191919] inset-[49.59%_0_48.76%_0]" />
            <div className="rn-loader-fill absolute h-[120px] left-0 top-0 w-px motion-reduce:w-full" style={{ animationDelay: `${delay}ms`, animationDuration: `${progressDuration}ms` }}>
              <div className="absolute h-[2px] left-0 right-0 top-[60px]">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLineGradient} />
              </div>
              <div className="absolute blur-[4px] h-[10px] left-0 right-0 top-[56px]">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGlowDarkBlue} />
              </div>
              <div className="absolute h-[4px] right-0 top-[59px] w-[128px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGlowWhite} />
              </div>
              <div className="absolute h-[2px] left-0 mix-blend-overlay right-0 top-[60px]">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWhiteOverlay} />
              </div>
              <div className="absolute blur-[24px] right-0 rounded-[99px] size-[16px] top-[52px]">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[99px] size-full" src={imgGlowCircle} />
              </div>
              <div className="absolute bg-[#ffffff66] blur-[24px] mix-blend-overlay right-0 rounded-[99px] size-[16px] top-[52px]" />
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}

function AboutCard() {
  const name = 'Rishabh Negi'
  const cardRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [manualFlip, setManualFlip] = useState<boolean | null>(null)
  const flipped = manualFlip ?? (inView || hovered)

  useEffect(() => {
    const card = cardRef.current
    if (!card || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      // Separate thresholds prevent repeated flips near the viewport edge.
      if (entry.intersectionRatio >= 0.5) {
        setInView(true)
      } else if (entry.intersectionRatio <= 0.15) {
        setInView(false)
        setHovered(false)
        setManualFlip(null)
      }
    }, { threshold: [0.15, 0.5] })

    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  function endHover(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === 'touch') return
    setHovered(false)
  }

  return (
    <div className="about-card" ref={cardRef} data-flipped={flipped}>
      <div className="about-card-turn">
        <div className="about-card-face about-card-front" aria-hidden="true">
          <div className="about-card-top"><span>FIELD NOTES</span><span>RN / 01</span></div>
          <div className="about-card-art"><PixelFlower /></div>
          <div className="about-card-bottom"><span className="about-card-name">{name}</span><Icon name="diagonal" size={26} /></div>
        </div>
        <div className="about-card-face about-card-back" aria-hidden={!flipped}>
          <img src="/rishabh-negi.webp" alt={`Portrait of ${name}`} width={900} height={900} decoding="async" />
        </div>
      </div>
      {/* Keep the hover target stationary while the card turns. */}
      <button
        type="button"
        className="about-card-trigger"
        aria-label={`${name} — profile photo`}
        aria-pressed={flipped}
        onPointerEnter={(event) => {
          if (event.pointerType === 'touch') return
          setHovered(true)
          setManualFlip((current) => current === false ? null : current)
        }}
        onPointerLeave={endHover}
        onPointerCancel={endHover}
        onClick={() => setManualFlip(!flipped)}
        onBlur={() => setManualFlip(null)}
      >
        <span aria-hidden="true">{name}</span>
      </button>
    </div>
  )
}

const characterMessages = [
  'hii',
  'Welcome to my portfolio!',
  'Scroll to explore more work.',
  'Check out “Ask AI”!',
] as const

const firstCharacterMessage = { index: 0, length: 1, visible: true }
const speechBubblePath = 'M44 8 216 17Q227 18 226 32L223 75Q222 91 208 91H45Q29 102 5 104 24 94 29 80L25 28Q24 8 44 8Z'

function CharacterCloud({ introComplete }: { introComplete: boolean }) {
  const cloudRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [message, setMessage] = useState(firstCharacterMessage)
  const text = characterMessages[message.index]

  useEffect(() => {
    const cloud = cloudRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReducedMotion(motion.matches)
    motion.addEventListener('change', updateMotion)

    const observer = cloud && 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.6 })
      : null
    if (observer && cloud) observer.observe(cloud)
    else setInView(true)

    let leftTop = window.scrollY > 48
    const onScroll = () => {
      if (window.scrollY > 48) leftTop = true
      if (window.scrollY <= 4 && leftTop) {
        leftTop = false
        setMessage({ ...firstCharacterMessage })
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer?.disconnect()
      motion.removeEventListener('change', updateMotion)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const typing = message.visible && !reducedMotion && message.length < text.length

  useEffect(() => {
    if (!introComplete || !inView || (!message.visible && message.index === characterMessages.length - 1)) return

    const [next, delay] = !message.visible
      ? [{ index: message.index + 1, length: 1, visible: true }, 1500] as const
      : typing
        ? [{ ...message, length: message.length + 1 }, 58] as const
        : [{ ...message, visible: false }, message.index === 0 ? 2100 : 2800] as const
    const timer = window.setTimeout(() => setMessage(next), delay)

    return () => window.clearTimeout(timer)
  }, [inView, introComplete, message, typing])

  return (
    <figcaption ref={cloudRef} className="pointer-events-none absolute top-[2%] right-0 z-10 aspect-[234/112] w-[56%] min-w-36 max-w-56 text-(--ink)">
      <div aria-hidden="true" className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-150 ${message.visible ? 'opacity-100' : 'opacity-0'}`}>
        <svg viewBox="0 0 234 112" className="absolute inset-0 h-full w-full overflow-visible" strokeLinejoin="round">
          <path d={speechBubblePath} transform="translate(3 4)" className="fill-(--blue)" />
          <path d={speechBubblePath} className="fill-(--card-surface) stroke-current" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="absolute top-[14%] right-[9%] left-[16%] grid h-[66%] place-items-center text-center font-[family-name:var(--mono)] text-sm leading-tight font-medium">
          <span>{reducedMotion ? text : text.slice(0, message.length)}{typing && <span className="ml-px inline-block h-[0.95em] w-px translate-y-[0.12em] bg-(--blue)" />}</span>
        </p>
      </div>
      <span className="sr-only">{characterMessages.join(' ')}</span>
    </figcaption>
  )
}

function HeroArtwork({ introComplete }: { introComplete: boolean }) {
  return (
    <figure className="hero-figure relative min-[721px]:mt-9 min-[721px]:self-start">
      <CharacterCloud introComplete={introComplete} />
      <div className="w-[74%] max-[720px]:mx-auto max-[720px]:pt-10 min-[1200px]:w-[86%]">
        <CharacterCard />
      </div>
    </figure>
  )
}

function projectHref(project: Project) {
  return `?project=${encodeURIComponent(project.id)}`
}

function ProjectArtwork({ cover, lazy, full }: { cover: Project['cover']; lazy?: boolean; full?: boolean }) {
  if (cover.kind === 'kivo') return <KivoCover alt={cover.alt} lazy={lazy} full={full} />
  if (cover.kind !== 'image') return <UoloCover variant={cover.kind} alt={cover.alt} lazy={lazy} />

  return <img src={cover.src} alt={cover.alt} loading={lazy ? 'lazy' : undefined} width={cover.width} height={cover.height} />
}

function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <article className={`project-card project-card--${project.id}`} data-scroll-card={compact ? undefined : true}>
      <div className="project-image project-image--home">
        <WorkArtwork id={project.id} label={project.cover.alt}>
          <ProjectArtwork cover={project.cover} lazy />
        </WorkArtwork>
      </div>
      <div className="project-info bg-(--card-surface)">
        <div className="project-topline eyebrow">
          <span className="project-index">{project.number} /</span>
          <span>{project.type}</span>
        </div>
        <div className="project-copy">
          <h3>{project.title}</h3>
          {!compact && <p className="project-description">{project.summary}</p>}
        </div>
        <a className="project-open" href={projectHref(project)} aria-label={`Read case study: ${project.title}`}>
          Read case study
          <span className="project-arrow" aria-hidden="true">
            {project.id === 'iecho-feature' ? <img src="/assets/c56f1.svg" alt="" /> : <Icon name="diagonal" size={19} />}
          </span>
        </a>
      </div>
    </article>
  )
}

const caseSections = [
  { id: 'overview', title: 'Overview' },
  { id: 'challenge', title: 'The challenge' },
  { id: 'audience', title: 'Who I designed for' },
  { id: 'approach', title: 'The approach' },
  { id: 'user-flow', title: 'User flow' },
  { id: 'design-process', title: 'Design process' },
  { id: 'iterations', title: 'Design iterations' },
  { id: 'decisions', title: 'Design decisions' },
  { id: 'next-steps', title: 'What I’d test next' },
] as const

const lightboxImages = ".case-page article img[alt]:not([alt=''], button img, .project-card img, [aria-hidden='true'] img)"

function ImageLightbox({ image, onClose }: { image: { src: string; alt: string }; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={image.alt || 'Image preview'}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target !== event.currentTarget.querySelector('img')) onClose() }}
    >
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close image"><Icon name="close" size={20} /></button>
      <img src={image.src} alt={image.alt} />
    </dialog>
  )
}

const EchoCaseStudy = lazy(async () => {
  const { echoStudy } = await import('./EchoStudy')
  return { default: ({ project, onReady }: { project: Project; onReady: () => void }) => <CaseStudy project={project} echoStudy={echoStudy} onReady={onReady} /> }
})

const HelpRCaseStudy = lazy(async () => {
  const { helpRChapters } = await import('./HelpRStudy')
  return { default: ({ project, onReady }: { project: Project; onReady: () => void }) => <CaseStudy project={project} customChapters={helpRChapters} onReady={onReady} /> }
})

function CaseStudy({ project, echoStudy, customChapters, onReady }: { project: Project; echoStudy?: typeof echoStudyData; customChapters?: CaseChapter[]; onReady?: () => void }) {
  const relatedProjects = projects.filter(({ id }) => id !== project.id).slice(0, 4)
  const study = project.study
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    onReady?.()
  }, [onReady])

  const openImage = (target: EventTarget | null) => {
    // Images inside links (diagrams, screenshots) open here instead of in a new tab.
    const image = target instanceof HTMLImageElement ? target : target instanceof Element ? target.closest('a')?.querySelector<HTMLImageElement>('img') : null
    if (!image || !image.matches(lightboxImages) || image.naturalWidth < 120) return false
    setLightbox({ src: image.currentSrc || image.src, alt: image.alt })
    return true
  }

  // Make article images reachable and operable from the keyboard.
  useEffect(() => {
    const images = [...(mainRef.current?.querySelectorAll<HTMLImageElement>(lightboxImages) ?? [])].filter((img) => img.naturalWidth >= 120 || !img.complete)
    for (const img of images) {
      img.dataset.zoomable = ''
      // Linked images are already keyboard reachable through their link.
      if (img.closest('a')) continue
      img.tabIndex = 0
      img.setAttribute('role', 'button')
      img.setAttribute('aria-label', `View full screen${img.alt ? `: ${img.alt}` : ''}`)
    }
  }, [project])
  // Pin the contents bar as an overlay and highlight the section being read.
  useEffect(() => {
    const nav = mainRef.current?.querySelector<HTMLElement>('.case-contents')
    if (!nav) return
    const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
    const targets = links.map((link) => document.getElementById(link.hash.slice(1)))
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const detail = nav.parentElement
    let frame = 0
    let active = -1

    const update = () => {
      frame = 0
      const stickyTop = parseFloat(getComputedStyle(nav).top) || 0
      nav.toggleAttribute('data-stuck', nav.getBoundingClientRect().top <= stickyTop + 1 && window.scrollY > 0)

      const line = nav.getBoundingClientRect().bottom + 40
      let current = -1
      targets.forEach((target, index) => { if (target && target.getBoundingClientRect().top <= line) current = index })
      if (current === active) return
      active = current
      links.forEach((link, index) => {
        if (index === current) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
      const list = links[current]?.closest('ul')
      const link = links[current]
      if (list && link && list.scrollWidth > list.clientWidth && !list.contains(document.activeElement)) {
        const item = link.getBoundingClientRect()
        const viewport = list.getBoundingClientRect()
        if (item.left < viewport.left || item.right > viewport.right) {
          list.scrollTo({
            left: list.scrollLeft + item.left - viewport.left + (item.width - list.clientWidth) / 2,
            behavior: motion.matches ? 'instant' : 'smooth',
          })
        }
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const measure = () => {
      detail?.style.setProperty('--case-nav-height', `${nav.offsetHeight}px`)
      schedule()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    measure()

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      nav.removeAttribute('data-stuck')
      detail?.style.removeProperty('--case-nav-height')
    }
  }, [project])

  const isEcho = project.id === 'iecho-feature'
  const fullStudy = study === 'didi' ? didiStudy : study === 'nbfc' ? nbfcStudy : undefined
  const featuredStudy = isEcho ? echoStudy : fullStudy
  const sections: CaseChapter[] = customChapters ?? featuredStudy?.chapters ?? (typeof study === 'string' ? kivoChapters : caseSections.flatMap<CaseChapter>(({ id, title }) => {
    const content = study[id]
    if (!content) return []

    return [{
      id,
      title,
      body: (
        <>
          {typeof content === 'string' ? <p>{content}</p> : (
            <ul className="case-decisions">
              {content.map(({ title, body }) => (
                <li key={title}><h3>{title}</h3><p>{typeof body === 'string' ? body : body.join(' ')}</p></li>
              ))}
            </ul>
          )}
        </>
      ),
    }]
  }))

  return (
    <main
      id="main"
      ref={mainRef}
      className="case-page"
      tabIndex={-1}
      onClick={(event) => { if (openImage(event.target)) event.preventDefault() }}
      onKeyDown={(event) => { if ((event.key === 'Enter' || event.key === ' ') && openImage(event.target)) event.preventDefault() }}
    >
      {lightbox && <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />}
      <article className={`case-article${isEcho ? ' echo-article' : ''}`} aria-labelledby="case-title">
        <div className="case-bar">
          <a className="case-back" href="./#work"><Icon name="left" size={17} /> Back to work</a>
          <span className="eyebrow">CASE STUDY / {project.number}</span>
        </div>
        <header className="case-header">
          <div className="case-intro">
            <p className="eyebrow">{project.type}</p>
            <h1 id="case-title">{featuredStudy?.title ?? project.title}</h1>
            <p className="case-lead">{featuredStudy?.tagline ?? project.summary}</p>
            {fullStudy && <p className="case-summary" id="overview">{fullStudy.intro}</p>}
          </div>
          <dl className="case-meta">
            <div><dt className="eyebrow">ROLE</dt><dd>{project.role}</dd></div>
            {isEcho ? <>
              <div><dt className="eyebrow">TEAM</dt><dd>ECHO India</dd></div>
              <div><dt className="eyebrow">TIMELINE</dt><dd>{project.timeframe}</dd></div>
              <div><dt className="eyebrow">PLATFORM</dt><dd>Mobile and web</dd></div>
            </> : <>
              <div><dt className="eyebrow">FOCUS</dt><dd>{project.focus}</dd></div>
              {project.year && <div><dt className="eyebrow">YEAR</dt><dd>{project.year}</dd></div>}
              {project.timeframe && <div><dt className="eyebrow">TIMEFRAME</dt><dd>{project.timeframe}</dd></div>}
            </>}
          </dl>
        </header>
        <figure className={`case-image case-image--${project.id}`}>
          {featuredStudy?.hero ?? <ProjectArtwork cover={project.cover} full />}
        </figure>
        <div className={`case-detail${customChapters ? ' case-detail--helpr' : ''}`}>
          <nav className="case-contents" aria-label="Case study contents">
            <ul role="list" className="case-contents-inner">
              {sections.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            {sections.map(({ id, title, className, body }) => (
              <section className={className ? `case-chapter ${className}` : 'case-chapter'} id={id} key={id} aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`}>{title}</h2>
                {body}
              </section>
            ))}
          </div>
        </div>
      </article>
      <section className="wrap case-related" aria-labelledby="case-related-title">
        <p className="eyebrow">MORE WORK</p>
        <h2 id="case-related-title">Explore more case studies</h2>
        <div className="case-related-grid">
          {relatedProjects.map((relatedProject) => <ProjectCard key={relatedProject.id} project={relatedProject} compact />)}
        </div>
      </section>
    </main>
  )
}

const experience = [
  { company: 'Uolo Etech', role: 'Product Designer', period: 'Sep 2025 – Present', current: true },
  { company: 'W3villa Tech', role: 'Junior UI/UX Designer', period: 'Mar 2025 – Sep 2025' },
  { company: 'ECHO India', role: 'UX Designer', period: 'Aug 2024 – Mar 2025' },
]

const creativeDesigns = [
  ['atom-dashboard', 'Atom dashboard in light and dark mode', 1435, 1123],
  ['starclinch', 'StarClinch UX audit', 1650, 990],
  ['no-names', 'No Names UX audit', 1650, 942],
  ['kivo-resignation', 'Kivo.ai resignation feature', 1650, 952],
  ['real-estate', 'Commercial real estate landing page', 1650, 923],
  ['financial-products', 'Financial products landing page', 1650, 813],
  ['appinventiv', 'Appinventiv landing page', 1650, 826],
] as const

function CreativeGallery() {
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{ pointer: number; x: number; start: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const idleUntil = useRef(0)
  const [dragging, setDragging] = useState(false)
  const repeatStart = useRef<HTMLAnchorElement>(null)

  const loopWidth = () => {
    const first = track.current?.firstElementChild
    const repeat = repeatStart.current
    return first instanceof HTMLElement && repeat?.offsetWidth ? repeat.offsetLeft - first.offsetLeft : 0
  }

  useEffect(() => {
    const row = track.current
    if (!row) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    observer.observe(row)
    let frame = 0
    let last = 0
    let remainder = 0
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const elapsed = Math.min(40, now - (last || now))
      last = now
      if (!visible || document.hidden || motion.matches || drag.current || row.querySelector(':focus-visible') || now < idleUntil.current) return
      remainder += elapsed * 0.032
      const step = Math.floor(remainder)
      if (!step) return
      remainder -= step
      const distance = loopWidth()
      if (distance > 0) row.scrollLeft = (row.scrollLeft + step) % distance
    }
    frame = requestAnimationFrame(tick)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  const defer = () => { idleUntil.current = performance.now() + 3500 }
  const move = (direction: number) => {
    defer()
    const row = track.current
    if (!row) return
    const repeat = loopWidth()
    const tiles = Array.from(row.querySelectorAll<HTMLAnchorElement>('a')).filter((tile) => tile.offsetWidth > 0)
    const firstOffset = tiles[0]?.offsetLeft ?? 0
    const offsets = tiles.map((tile) => tile.offsetLeft - firstOffset)
    if (repeat > 0) row.scrollLeft %= repeat
    if (repeat > 0 && direction < 0 && row.scrollLeft <= 2) row.scrollLeft += repeat
    const current = row.scrollLeft
    const next = direction > 0 ? offsets.find((offset) => offset > current + 2) : offsets.slice().reverse().find((offset) => offset < current - 2)
    row.scrollTo({
      left: next ?? (direction > 0 ? row.scrollWidth - row.clientWidth : 0),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <section className="wrap border-t border-(--line) py-12 sm:py-20" aria-labelledby="creative-title">
      <div className="section-head mb-5 flex-wrap gap-4">
        <div>
          <h2 id="creative-title">Creative <em>UI designs.</em></h2>
          <p className="mt-3 text-sm text-(--muted)">Drag or swipe to browse. Open any design to visit my Behance.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="grid size-11 place-items-center rounded-full border border-(--line) hover:bg-(--card-surface)" aria-label="Previous designs" onClick={() => move(-1)}><Icon name="left" /></button>
          <button type="button" className="grid size-11 place-items-center rounded-full border border-(--line) hover:bg-(--card-surface)" aria-label="Next designs" onClick={() => move(1)}><Icon name="right" /></button>
        </div>
      </div>
      <div
        ref={track}
        className={`relative flex select-none gap-4 overflow-x-auto overscroll-x-contain px-2 py-2 [scrollbar-width:none] ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onPointerDown={(event) => {
          defer()
          suppressClick.current = false
          if (event.pointerType === 'touch' || event.button !== 0) return
          drag.current = { pointer: event.pointerId, x: event.clientX, start: event.currentTarget.scrollLeft, moved: false }
        }}
        onPointerMove={(event) => {
          const gesture = drag.current
          if (!gesture || gesture.pointer !== event.pointerId) return
          const distance = event.clientX - gesture.x
          if (!gesture.moved && Math.abs(distance) < 5) return
          if (!gesture.moved) {
            gesture.moved = true
            event.currentTarget.setPointerCapture(event.pointerId)
            setDragging(true)
          }
          event.currentTarget.scrollLeft = gesture.start - distance
        }}
        onPointerUp={(event) => {
          if (drag.current?.pointer === event.pointerId) suppressClick.current = drag.current.moved
          drag.current = null
          setDragging(false)
          defer()
        }}
        onPointerCancel={() => { drag.current = null; setDragging(false) }}
        onPointerLeave={() => { if (!drag.current?.moved) drag.current = null }}
        onLostPointerCapture={() => { drag.current = null; setDragging(false) }}
        onClickCapture={(event) => {
          if (event.detail && suppressClick.current) {
            event.preventDefault()
            suppressClick.current = false
          }
        }}
        onTouchMove={defer}
        onWheel={defer}
      >
        {[...creativeDesigns, ...creativeDesigns].map(([file, title, width, height], index) => (
          <a key={`${file}-${index}`} ref={index === creativeDesigns.length ? repeatStart : undefined} className={`group relative grid h-[clamp(9rem,25vw,19rem)] shrink-0 cursor-inherit overflow-hidden rounded-xl border border-(--line) bg-(--card-surface) ${index >= creativeDesigns.length ? 'motion-reduce:hidden' : ''}`} style={{ aspectRatio: `${width} / ${height}` }} href={behanceUrl} target="_blank" rel="noreferrer" aria-label={`${title} — open Behance in a new tab`} aria-hidden={index >= creativeDesigns.length || undefined} tabIndex={index >= creativeDesigns.length ? -1 : undefined} draggable={false}>
            <span className="absolute inset-0 grid place-items-center p-5 text-center text-sm text-(--muted)">{title}</span>
            <img className="relative size-full min-h-0 min-w-0 bg-(--card-surface) object-contain" src={`/work/creative/${file}.webp`} alt="" width={width} height={height} loading="lazy" draggable={false} onError={(event) => { event.currentTarget.hidden = true }} />
          </a>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title">
      <div className="section-head experience-heading">
        <h2 id="experience-title">My <em>experience.</em></h2>
        <a className="primary-button" href={resume} download={resumeFilename}>Download résumé <span className="sr-only">(PDF)</span><Icon name="download" size={17} /></a>
      </div>
      <ul className="experience-list">
        {experience.map(({ company, role, period, current }) => (
          <li className={`experience-entry${current ? ' experience-entry--current' : ''}`} key={company} data-scroll-card>
            <p className="eyebrow experience-status">{current ? 'CURRENT ROLE' : 'PREVIOUS ROLE'}</p>
            <h3>{company}</h3>
            <p className="experience-role">{role} · {period}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Portfolio({ introComplete }: { introComplete: boolean }) {
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!mainRef.current || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cards = [...mainRef.current.querySelectorAll<HTMLElement>('[data-scroll-card]')]
      .filter((card) => card.getBoundingClientRect().top >= window.innerHeight)
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.setAttribute('data-reveal', 'shown')
        observer.unobserve(target)
      }
    }, { rootMargin: '0px 0px -24px 0px' })

    for (const card of cards) {
      card.setAttribute('data-reveal', 'pending')
      observer.observe(card)
    }

    return () => {
      observer.disconnect()
      for (const card of cards) card.removeAttribute('data-reveal')
    }
  }, [])

  return (
      <main id="main" ref={mainRef} tabIndex={-1}>
        <section className="wrap hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-label"><span className="label-dot" /> UX / PRODUCT DESIGNER <span className="label-divider" /> DELHI, INDIA</p>
            <h1 id="hero-title">Designing Experiences That <em>Matter.</em></h1>
            <p className="hero-intro">Hey, I’m Rishabh. I’m a product designer who looks at how people use things, where they get stuck, and what would make the experience easier.</p>
            <div className="hero-actions">
              <a className="primary-button" href={resume} download={resumeFilename}>Download CV <span className="sr-only">(PDF)</span><Icon name="download" size={17} /></a>
            </div>
          </div>
          <HeroArtwork introComplete={introComplete} />
        </section>

        <section id="work" className="wrap work-section" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">Selected <em>work.</em></h2>
            <p>Here are some real-world projects I've worked on, where I identified usability problems and improved the overall user experience.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <WorkCard
                key={project.id}
                id={project.id}
                fallbackTitle={project.title}
                fallbackSubtitle={project.type}
                fallbackDescription={project.summary}
                role={project.role}
                scope={project.focus}
                year={project.year}
                href={projectHref(project)}
                alt={project.cover.alt}
                arrow={<Icon name="diagonal" size={17} />}
                art={<ProjectArtwork cover={project.cover} lazy />}
              />
            ))}
          </div>
        </section>

        <CreativeGallery />

        <section id="about" className="about-section" aria-labelledby="about-title">
          <div className="wrap">
            <div className="about-grid">
              <AboutCard />
              <div className="about-copy">
                <h2 id="about-title">Hey, I’m<br />Rishabh <em>Negi.</em></h2>
                <p>I’m a product designer based in Delhi, India, currently at <strong>Uolo Etech</strong>. I have over three years of experience designing digital products around what people need.</p>
                <p>I start by talking to users and defining the problem, then explore ideas, build prototypes, and test them. Earlier in my career, I worked as a UI Designer at DMG and a Graphic Designer at Bright Point Infotech.</p>
                <ul className="skill-list" aria-label="Design disciplines">
                  {['User research', 'Wireframing', 'Prototyping', 'Usability testing'].map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            </div>
            <Experience />
          </div>
        </section>

      </main>
  )
}

// A draggable, throwable ball that bounces around inside the blue contact section.
function ContactBall({ showFlowerFace }: { showFlowerFace: boolean }) {
  const ballRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ball = ballRef.current
    const area = ball?.parentElement
    if (!ball || !area) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const gravity = 1900
    const bounce = 0.78
    let size = ball.offsetWidth
    let x = 0, y = 0, vx = 0, vy = 0, angle = 0
    let placed = false
    let dragging = false
    let visible = true
    let restFor = 0
    let frame = 0
    let last = 0
    let pointer = { id: -1, dx: 0, dy: 0 }
    let trail: { x: number; y: number; t: number }[] = []

    const draw = () => { ball.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}rad)` }
    const clamp = () => {
      const maxX = area.clientWidth - size
      const maxY = area.clientHeight - size
      x = Math.min(Math.max(x, 0), Math.max(maxX, 0))
      y = Math.min(Math.max(y, 0), Math.max(maxY, 0))
    }
    const place = () => {
      size = ball.offsetWidth
      if (!placed) {
        x = area.clientWidth - size - Math.min(area.clientWidth * 0.08, 90)
        y = 24
        placed = true
      }
      clamp()
      draw()
    }

    const step = (now: number) => {
      frame = 0
      if (!visible || dragging) return
      const dt = Math.min((now - (last || now)) / 1000, 1 / 30)
      last = now
      const maxX = area.clientWidth - size
      const maxY = area.clientHeight - size

      vy += gravity * dt
      x += vx * dt
      y += vy * dt
      angle += (vx * dt) / (size / 2)

      if (x < 0) { x = 0; vx = Math.abs(vx) * bounce }
      else if (x > maxX) { x = maxX; vx = -Math.abs(vx) * bounce }
      if (y < 0) { y = 0; vy = Math.abs(vy) * bounce }
      if (y > maxY) {
        y = maxY
        vy = -Math.abs(vy) * bounce
        vx *= 0.92
        if (Math.abs(vy) < 260) {
          vy = 0
          restFor += dt
          // Keep the ball alive: hop again after a short rest.
          if (restFor > 0.35) { vy = -(820 + Math.random() * 380); vx += (Math.random() - 0.5) * 160; restFor = 0 }
        }
      }
      draw()
      frame = requestAnimationFrame(step)
    }
    const start = () => { if (!still && !frame && visible && !dragging) { last = 0; frame = requestAnimationFrame(step) } }

    const onDown = (event: globalThis.PointerEvent) => {
      dragging = true
      cancelAnimationFrame(frame); frame = 0
      ball.setPointerCapture(event.pointerId)
      const rect = ball.getBoundingClientRect()
      pointer = { id: event.pointerId, dx: event.clientX - rect.left, dy: event.clientY - rect.top }
      trail = [{ x: event.clientX, y: event.clientY, t: performance.now() }]
      vx = vy = 0
      ball.dataset.grabbed = ''
    }
    const onMove = (event: globalThis.PointerEvent) => {
      if (!dragging || event.pointerId !== pointer.id) return
      const rect = area.getBoundingClientRect()
      x = event.clientX - rect.left - pointer.dx
      y = event.clientY - rect.top - pointer.dy
      clamp()
      draw()
      const t = performance.now()
      trail.push({ x: event.clientX, y: event.clientY, t })
      trail = trail.filter((point) => t - point.t < 100)
    }
    const onUp = (event: globalThis.PointerEvent) => {
      if (!dragging || event.pointerId !== pointer.id) return
      dragging = false
      delete ball.dataset.grabbed
      const first = trail[0]
      const lastPoint = trail[trail.length - 1]
      const span = first && lastPoint ? (lastPoint.t - first.t) / 1000 : 0
      if (span > 0.016 && performance.now() - lastPoint.t < 80) {
        vx = Math.max(-3200, Math.min(3200, (lastPoint.x - first.x) / span))
        vy = Math.max(-3200, Math.min(3200, (lastPoint.y - first.y) / span))
      }
      restFor = 0
      start()
    }

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start() })
    const resize = new ResizeObserver(place)
    observer.observe(area)
    resize.observe(area)
    ball.addEventListener('pointerdown', onDown)
    ball.addEventListener('pointermove', onMove)
    ball.addEventListener('pointerup', onUp)
    ball.addEventListener('pointercancel', onUp)
    place()
    start()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      ball.removeEventListener('pointerdown', onDown)
      ball.removeEventListener('pointermove', onMove)
      ball.removeEventListener('pointerup', onUp)
      ball.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <div ref={ballRef} className="contact-ball" role="img" aria-label="A playful ball you can drag and throw around">
      <span>GOOD DESIGN</span><PixelFlower showFace={showFlowerFace} /><span>GOOD COMPANY</span>
    </div>
  )
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.dataset.theme = next ? 'dark' : 'light'
    try { localStorage.setItem('rn-theme', next ? 'dark' : 'light') } catch { /* theme still applies for this visit */ }
  }

  return (
    <button type="button" className="theme-toggle" role="switch" aria-checked={dark} onClick={toggle}>
      <span className="theme-track" aria-hidden="true"><span className="theme-thumb">
        {dark ? (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" /></svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="4" fill="currentColor" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" /></svg>
        )}
      </span></span>
      {dark ? 'Night mode' : 'Day mode'}
    </button>
  )
}

function ContactFooter({ showFlowerFace }: { showFlowerFace: boolean }) {
  const [copyStatus, setCopyStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied to clipboard.')
    } catch {
      setCopyStatus('Couldn’t copy the address. You can select it above.')
    }
  }

  return (
    <footer id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div>
          <p className="eyebrow section-kicker"><span>04 //</span> GET IN TOUCH</p>
          <h2 id="contact-title">Let’s make<br />something <em>good.</em></h2>
          <p className="contact-intro">I’m open to new projects, design conversations, or just a quick hello.</p>
          <div className="contact-actions">
            <a href={`mailto:${email}`}>{email} <Icon name="diagonal" /></a>
            <button className="copy-button" type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address"><Icon name="copy" size={17} /></button>
            <a className="copy-button social-button" href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="Rishabh on LinkedIn (opens in a new tab)" title="LinkedIn">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.54h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.55 4.77 5.87V21h-4v-5.1c0-1.22-.02-2.78-1.8-2.78-1.8 0-2.08 1.32-2.08 2.69V21h-4V9.75Z" /></svg>
            </a>
            <a className="copy-button social-button" href={behanceUrl} target="_blank" rel="noreferrer" aria-label="Rishabh on Behance (opens in a new tab)" title="Behance">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.2 5.5c1.9 0 3.3.3 4.2 1 .9.6 1.3 1.6 1.3 2.8 0 1.3-.7 2.3-1.9 2.8 1.7.4 2.7 1.7 2.7 3.5 0 2.6-2.1 4.4-5.3 4.4H1V5.5h7.2Zm-.5 4.8c1.2 0 1.9-.5 1.9-1.4 0-.9-.6-1.3-1.8-1.3H4.4v2.7h3.3Zm.3 5.3c1.4 0 2.1-.5 2.1-1.6 0-1-.7-1.6-2.1-1.6H4.4v3.2H8Zm8.9-8.4h5v1.4h-5V7.2Zm2.6 3c3 0 4.5 2.2 4.5 5.1v.6h-6.4c.1 1.2.8 1.9 2 1.9.9 0 1.5-.3 1.8-1h2.4c-.5 1.9-2.1 3.1-4.3 3.1-2.9 0-4.6-1.9-4.6-4.9 0-2.9 1.8-4.8 4.6-4.8Zm-2 4h4c0-1.2-.7-1.9-2-1.9-1.2 0-1.9.7-2 1.9Z" /></svg>
            </a>
          </div>
          <p className="copy-status" role="status">{copyStatus}</p>
        </div>
      </div>
      <ContactBall showFlowerFace={showFlowerFace} />
      <div className="wrap footer">
        <span>© {new Date().getFullYear()} Rishabh Negi</span>
        <ThemeToggle />
        <a href="#top">Back to top <Icon name="up" size={15} /></a>
      </div>
    </footer>
  )
}

const motionTargets = [
  'h1', 'h2', 'h3', 'p', 'figure', 'li', 'img:not(figure img)', 'video:not(figure video)',
  '.project-card', '.case-chapter > *', '.about-card', '.primary-button', '.copy-button',
].map((selector) => `:is(main, footer) ${selector}`).join(', ')

// Gives every content element a soft rise-in as it scrolls into view.
function useScrollMotion(active: boolean, resetKey: unknown) {
  useEffect(() => {
    if (!active || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = [...document.querySelectorAll<HTMLElement>(motionTargets)]
      .filter((el) => !el.closest('[data-scroll-card], nav, [data-motion]') && !el.parentElement?.closest('[data-motion]'))
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
      visible.forEach(({ target }, index) => {
        const el = target as HTMLElement
        el.style.setProperty('--motion-delay', `${Math.min(index, 5) * 80}ms`)
        el.setAttribute('data-motion', 'shown')
        observer.unobserve(el)
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })

    for (const el of targets) {
      el.setAttribute('data-motion', 'pending')
      observer.observe(el)
    }

    return () => {
      observer.disconnect()
      for (const el of targets) {
        el.removeAttribute('data-motion')
        el.style.removeProperty('--motion-delay')
      }
    }
  }, [active, resetKey])
}

export default function App() {
  const projectId = new URLSearchParams(window.location.search).get('project')
  const project = projects.find(({ id }) => id === projectId)
  const home = project ? './' : ''
  const headerRef = useRef<HTMLElement>(null)
  const [showIntro, setShowIntro] = useState(() => Boolean(project) || shouldPlayIntro())
  const [caseReady, setCaseReady] = useState(project?.id !== 'iecho-feature' && project?.id !== 'helpr')
  const markCaseReady = useCallback(() => setCaseReady(true), [])
  const focusOnReveal = useRef(false)
  const [chatOpen, setChatOpen] = useState(false)
  const closeChat = useCallback(() => setChatOpen(false), [])
  useScrollMotion(!showIntro, project?.id)
  const finishIntro = useCallback(() => {
    focusOnReveal.current = Boolean(project)
    setShowIntro(false)
  }, [project])

  useLayoutEffect(() => {
    if (!showIntro && focusOnReveal.current) document.getElementById('main')?.focus({ preventScroll: true })
  }, [showIntro])

  useEffect(() => {
    if (project) document.title = `${project.title} — Rishabh Negi`
    if (project && showIntro) return
    const section = document.getElementById(window.location.hash.slice(1))
    section?.scrollIntoView({ behavior: 'instant' })
  }, [project, showIntro])

  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return

    const site = header.parentElement
    const measure = () => site?.style.setProperty('--case-header-height', `${header.offsetHeight}px`)
    const observer = project ? new ResizeObserver(measure) : undefined
    if (observer) {
      measure()
      observer.observe(header)
    }

    let idleTimer: number | undefined
    const revealHeader = () => header.removeAttribute('data-scroll-hidden')

    const handleScroll = () => {
      window.clearTimeout(idleTimer)
      if (window.scrollY <= 0) {
        revealHeader()
        return
      }

      header.setAttribute('data-scroll-hidden', '')
      idleTimer = window.setTimeout(revealHeader, 1300)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.clearTimeout(idleTimer)
      observer?.disconnect()
      if (observer) site?.style.removeProperty('--case-header-height')
      revealHeader()
    }
  }, [project])

  return (
    <div id="top" className="site">
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header" ref={headerRef}>
        <div className="wrap header-inner">
          <a href={`${home}#top`} className="brand" aria-label="Rishabh Negi, home">
            <span className="brand-mark" aria-hidden="true">RN</span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href={`${home}#work`}>Work</a>
            <a href={`${home}#about`}>About</a>
            <a href={`${home}#experience`}>Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="header-tools">
            <button type="button" className="header-action chat-trigger" aria-label="Ask AI about Rishabh" aria-expanded={chatOpen} onClick={() => setChatOpen((open) => !open)}>
              <ChatIcon size={16} /><span>Ask AI</span>
            </button>
            <a href={resume} download={resumeFilename} className="header-action download-action" aria-label="Download résumé (PDF)"><span className="download-label">Download résumé</span><Icon name="download" size={15} /></a>
          </div>
        </div>
      </header>
      {project?.id === 'iecho-feature' || project?.id === 'helpr' ? (
        <Suspense fallback={<main id="main" aria-busy="true" />}>
          {project.id === 'helpr' ? <HelpRCaseStudy project={project} onReady={markCaseReady} /> : <EchoCaseStudy project={project} onReady={markCaseReady} />}
        </Suspense>
      ) : project ? <CaseStudy project={project} /> : <Portfolio introComplete={!showIntro} />}
      <ContactFooter showFlowerFace={Boolean(project)} />
      <ChatBot open={chatOpen} onClose={closeChat} />
      {showIntro && <PortfolioIntro onFinish={finishIntro} caseTitle={project?.title} ready={caseReady} />}
    </div>
  )
}
