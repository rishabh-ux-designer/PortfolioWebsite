import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { didiStudy } from './AiDidiStudy'
import type { echoStudy as echoStudyData } from './EchoStudy'
import KivoCover from './KivoCover'
import ChatBot, { ChatIcon } from './ChatBot'
import WorkCard from './WorkShowcase'
import { kivoChapters } from './KivoStudy'
import { nbfcStudy } from './NbfcStudy'
import type { CaseChapter } from './StudyMedia'
import UoloCover from './UoloCover'
import { projects, type Project } from './projects'

const email = 'rrishabnegi567@gmail.com'
const linkedinUrl = 'https://www.linkedin.com/in/rishabh-negi-687949262/'
const behanceUrl = 'https://www.behance.net/rishabrajput1?tracking_source=search_users%7Crishab%20negi'
const resume = '/Rishabh-Negi-Resume.pdf'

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

function PixelFlower({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 128 128" fill="none" shapeRendering="crispEdges">
      <path
        fill="currentColor"
        d="M54 4h20v8h6v18h10v-8h10v-8h12v8h8v12h-8v10h-8v10h18v20h-18v10h8v10h8v12h-8v8h-12v-8H90v-8H80v18h-6v8H54v-8h-6V98H38v8H28v8H16v-8H8V94h8V84h8V74H6V54h18V44h-8V34H8V22h8v-8h12v8h10v8h10V12h6z"
      />
      <path fill="var(--flower-ink, #2025a3)" d="M45 51h8v12h-8zm30 0h8v12h-8zM45 72h8v7h22v-7h8v8h-7v7H52v-7h-7z" />
    </svg>
  )
}

const introProgressDuration = 3100
const introRevealDuration = 500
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

function PortfolioIntro({ onFinish }: { onFinish: (skipped?: boolean) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [progress, setProgress] = useState(0)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    dialog.showModal()

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const respectMotion = (event: MediaQueryListEvent) => { if (event.matches) onFinish() }
    motion.addEventListener('change', respectMotion)
    let start: number | undefined
    let finishTimer: number | undefined
    const tick = (now: number) => {
      start ??= now
      const percentage = Math.min(100, Math.floor((now - start) / introProgressDuration * 100))
      setProgress(percentage)

      if (percentage < 100) frame = window.requestAnimationFrame(tick)
      else finishTimer = window.setTimeout(onFinish, introRevealDuration)
    }
    let frame = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(finishTimer)
      motion.removeEventListener('change', respectMotion)
      dialog.close()
    }
  }, [onFinish])

  return (
    <dialog
      ref={dialogRef}
      data-portfolio-intro=""
      aria-labelledby="intro-title"
      onCancel={(event) => { event.preventDefault(); onFinish(true) }}
      style={{ animationDuration: progress === 100 ? `${introRevealDuration}ms` : undefined }}
      className={`fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-auto border-0 bg-(--paper) p-0 text-(--ink) backdrop:bg-transparent${progress === 100 ? ' motion-safe:animate-[intro-reveal_ease-out_both]' : ''}`}
    >
      <div className="relative grid min-h-full place-items-center px-4 py-16">
        <p id="intro-title" className="sr-only">Opening Rishabh Negi’s portfolio</p>
        <div role="progressbar" aria-labelledby="intro-title" aria-valuenow={progress} className="relative grid size-[clamp(136px,24vw,172px)] place-items-center">
          <svg aria-hidden="true" viewBox="0 0 144 144" className="absolute inset-0 size-full" fill="none">
            <circle cx="72" cy="72" r="63" stroke="var(--line)" strokeWidth="3" />
            {progress > 0 && <circle cx="72" cy="72" r="63" pathLength="100" stroke="var(--blue)" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${progress} 100`} transform="rotate(-90 72 72)" />}
            <g transform={`rotate(${progress * 3.6} 72 72)`}>
              <circle cx="72" cy="9" r="4" fill="var(--blue)" className="opacity-70 [filter:blur(3px)]" />
              <circle cx="72" cy="9" r="3.25" fill="var(--blue)" />
              <circle cx="72" cy="9" r="1.25" fill="white" />
            </g>
          </svg>
          <span aria-hidden="true" className="text-3xl leading-none font-medium tracking-tight tabular-nums">{progress}%</span>
        </div>
        <button type="button" onClick={() => onFinish(true)} className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] inline-flex min-h-11 items-center gap-2 rounded-sm px-3 font-[family-name:var(--mono)] text-xs text-(--muted) underline-offset-4 hover:text-(--blue) hover:underline">Skip intro <Icon name="right" size={14} /></button>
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

function HeroArtwork() {
  function moveFlower({ currentTarget, pointerType, clientX, clientY }: PointerEvent<HTMLDivElement>) {
    if (pointerType === 'touch') return

    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    if (!width || !height) return

    const x = Math.max(-1, Math.min(1, ((clientX - left) / width) * 2 - 1))
    const y = Math.max(-1, Math.min(1, ((clientY - top) / height) * 2 - 1))
    currentTarget.style.setProperty('--flower-x', `${x * 23}px`)
    currentTarget.style.setProperty('--flower-y', `${y * 16}px`)
    currentTarget.style.setProperty('--flower-angle', `${-10 + x * 14 - y * 4}deg`)
  }

  function resetFlower({ currentTarget }: PointerEvent<HTMLDivElement>) {
    currentTarget.style.removeProperty('--flower-x')
    currentTarget.style.removeProperty('--flower-y')
    currentTarget.style.removeProperty('--flower-angle')
  }

  return (
    <figure className="hero-figure" aria-label="A smiling lime-green pixel flower in a cobalt-blue desktop window">
      <div className="art-window" aria-hidden="true" onPointerEnter={moveFlower} onPointerMove={moveFlower} onPointerLeave={resetFlower} onPointerCancel={resetFlower}>
        <div className="window-bar">
          <div className="window-lights"><i /><i /><i /></div>
          <span>human_by_design.exe</span>
          <Icon name="close" size={14} />
        </div>
        <div className="window-canvas">
          <span className="canvas-label">FIG. 01<br />THE HUMAN ELEMENT</span>
          <span className="canvas-coordinates">X: 064<br />Y: 064</span>
          <svg className="canvas-guides" viewBox="0 0 500 350" preserveAspectRatio="none" fill="none">
            <rect x="18" y="18" width="464" height="314" />
            <ellipse cx="250" cy="175" rx="174" ry="109" transform="rotate(-14 250 175)" strokeDasharray="4 5" />
            <ellipse cx="250" cy="175" rx="174" ry="109" transform="rotate(19 250 175)" />
            <path d="M250 18v314M18 175h464M13 18h10m-5-5v10m459-5h10m-5-5v10M13 332h10m-5-5v10m459-5h10m-5-5v10" />
            <path className="guide-sparks" d="M110 106v26m-13-13h26m-21-8 16 16m0-16-16 16m293 106v26m-13-13h26m-21-8 16 16m0-16-16 16M374 83v16m-8-8h16" />
          </svg>
          <div className="canvas-flower"><PixelFlower /></div>
          <span className="canvas-render"><i /> SYSTEM: CURIOUS</span>
        </div>
      </div>
      <figcaption className="art-note"><span>01 / 01</span><span>A LITTLE MORE HUMAN <Icon name="spark" size={12} /></span></figcaption>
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
      <div className="project-image">
        <ProjectArtwork cover={project.cover} lazy />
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

const lightboxImages = ".case-page article img:not(button img, .project-card img, [aria-hidden='true'] img)"

function ImageLightbox({ image, onClose }: { image: { src: string; alt: string }; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.showModal()
    return () => dialog.close()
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
  return { default: ({ project }: { project: Project }) => <CaseStudy project={project} echoStudy={echoStudy} /> }
})

function CaseStudy({ project, echoStudy }: { project: Project; echoStudy?: typeof echoStudyData }) {
  const relatedProjects = projects.filter(({ id }) => id !== project.id).slice(0, 4)
  const study = project.study
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (echoStudy) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [echoStudy])

  const openImage = (target: EventTarget | null) => {
    // Images inside links (diagrams, screenshots) open here instead of in a new tab.
    const image = target instanceof HTMLImageElement ? target : target instanceof Element ? target.closest('a')?.querySelector<HTMLImageElement>('img') : null
    if (!image || !image.matches(lightboxImages) || image.width < 120) return false
    setLightbox({ src: image.currentSrc || image.src, alt: image.alt })
    return true
  }

  // Make article images reachable and operable from the keyboard.
  useEffect(() => {
    const images = [...(mainRef.current?.querySelectorAll<HTMLImageElement>(lightboxImages) ?? [])].filter((img) => img.width >= 120 || !img.complete)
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
      if (list && link && list.scrollWidth > list.clientWidth) list.scrollTo({ left: link.offsetLeft - list.clientWidth / 2 + link.offsetWidth / 2, behavior: 'smooth' })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      nav.removeAttribute('data-stuck')
    }
  }, [project])

  const isEcho = project.id === 'iecho-feature'
  const fullStudy = study === 'didi' ? didiStudy : study === 'nbfc' ? nbfcStudy : undefined
  const featuredStudy = isEcho ? echoStudy : fullStudy
  const sections: CaseChapter[] = featuredStudy?.chapters ?? (typeof study === 'string' ? kivoChapters : caseSections.flatMap<CaseChapter>(({ id, title }) => {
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
      <article className={`wrap case-article${isEcho ? ' echo-article' : ''}`} aria-labelledby="case-title">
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
          <figcaption className="eyebrow"><span>FIG. 01</span> {featuredStudy?.caption ?? project.imageCaption ?? 'Illustrative project mockup'}</figcaption>
        </figure>
        <div className="case-detail">
          <nav className="case-contents" aria-label="Case study contents">
            <p className="eyebrow">ON THIS PAGE</p>
            <ul role="list">
              {sections.map(({ id, title, navTitle }) => (
                <li key={id}><a href={`#${id}`}>{navTitle ?? title}</a></li>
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
            {project.sourceUrl && (
              <a className="case-source" href={project.sourceUrl}>View the original case study <Icon name="diagonal" size={16} /></a>
            )}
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

function Experience() {
  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title">
      <div className="section-head experience-heading">
        <h2 id="experience-title">My <em>experience.</em></h2>
        <a className="primary-button" href={resume} download>Download résumé <span className="sr-only">(PDF)</span><Icon name="download" size={17} /></a>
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

function Portfolio() {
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
              <a className="primary-button" href={resume} download>Download CV <span className="sr-only">(PDF)</span><Icon name="download" size={17} /></a>
            </div>
          </div>
          <HeroArtwork />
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
function ContactBall() {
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
      <span>GOOD DESIGN</span><PixelFlower /><span>GOOD COMPANY</span>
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

function ContactFooter() {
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
      <ContactBall />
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
  const [showIntro, setShowIntro] = useState(shouldPlayIntro)
  const focusOnReveal = useRef(false)
  const [chatOpen, setChatOpen] = useState(false)
  const closeChat = useCallback(() => setChatOpen(false), [])
  useScrollMotion(!showIntro, project?.id)
  const finishIntro = useCallback((skipped = false) => {
    focusOnReveal.current = skipped
    setShowIntro(false)
  }, [])

  useLayoutEffect(() => {
    if (!showIntro && focusOnReveal.current) document.getElementById('main')?.focus({ preventScroll: true })
  }, [showIntro])

  useEffect(() => {
    if (project) document.title = `${project.title} — Rishabh Negi`
    const section = document.getElementById(window.location.hash.slice(1))
    section?.scrollIntoView({ behavior: 'instant' })
  }, [project])

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    let idleTimer: number | undefined
    const revealHeader = () => header.removeAttribute('data-scroll-hidden')

    const handleScroll = () => {
      window.clearTimeout(idleTimer)
      if (window.scrollY <= 0) {
        revealHeader()
        return
      }

      header.toggleAttribute('data-scroll-hidden', true)
      idleTimer = window.setTimeout(revealHeader, 1000)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.clearTimeout(idleTimer)
      revealHeader()
    }
  }, [])

  return (
    <div id="top" className="site">
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header" ref={headerRef}>
        <div className="wrap header-inner">
          <a href={`${home}#top`} className="brand" aria-label="Rishabh Negi, home">
            <span className="brand-mark" aria-hidden="true">rn<span>.</span></span>
            <span className="brand-name">Rishabh Negi</span>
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
            <a href={resume} download className="header-action">Download résumé <span className="sr-only">(PDF)</span><Icon name="download" size={15} /></a>
          </div>
        </div>
      </header>
      {project?.id === 'iecho-feature' ? (
        <Suspense fallback={<main id="main" className="wrap py-20" aria-busy="true"><h1>Echo India</h1></main>}>
          <EchoCaseStudy project={project} />
        </Suspense>
      ) : project ? <CaseStudy project={project} /> : <Portfolio />}
      <ContactFooter />
      <ChatBot open={chatOpen} onClose={closeChat} />
      {showIntro && <PortfolioIntro onFinish={finishIntro} />}
    </div>
  )
}
