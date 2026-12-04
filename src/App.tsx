import { useEffect, useRef, useState, type PointerEvent } from 'react'
import AiDidiMedia from './AiDidiMedia'
import UoloCover from './UoloCover'
import { projects, type Project } from './projects'

const email = 'rrishabnegi567@gmail.com'
const resume = '/Rishabh-Negi-Resume.pdf'

const iconPaths = {
  diagonal: 'M5 19 19 5M7 5h12v12',
  down: 'M12 4v15m-6-6 6 6 6-6',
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
          {(inView || manualFlip === true) && <span className="about-card-back-label" aria-hidden="true">Back to name</span>}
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

function ProjectArtwork({ cover, lazy }: { cover: Project['cover']; lazy?: boolean }) {
  if (cover.kind !== 'image') return <UoloCover variant={cover.kind} alt={cover.alt} lazy={lazy} />

  return <img src={cover.src} alt={cover.alt} loading={lazy ? 'lazy' : undefined} width={cover.width} height={cover.height} />
}

function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <article className={`project-card project-card--${project.id}`} data-scroll-card={compact ? undefined : true}>
      <div className="project-image">
        <ProjectArtwork cover={project.cover} lazy />
      </div>
      <div className="project-info bg-[rgb(255,_255,_255)]">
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

function CaseStudy({ project }: { project: Project }) {
  const relatedProjects = projects.filter(({ id }) => id !== project.id).slice(0, 4)
  const isDidi = project.cover.kind === 'didi'
  const sections = caseSections.flatMap((section) => {
    const content = project.study[section.id]
    return content ? [{ ...section, content }] : []
  })

  return (
    <main id="main" className="case-page">
      <article className="wrap" aria-labelledby="case-title">
        <div className="case-bar">
          <a className="case-back" href="./#work"><Icon name="left" size={17} /> Back to work</a>
          <span className="eyebrow">CASE STUDY / {project.number}</span>
        </div>
        <header className="case-header">
          <div className="case-intro">
            <p className="eyebrow">{project.type}</p>
            <h1 id="case-title">{project.title}</h1>
            <p>{project.summary}</p>
          </div>
          <dl className="case-meta">
            <div><dt className="eyebrow">ROLE</dt><dd>{project.role}</dd></div>
            <div><dt className="eyebrow">FOCUS</dt><dd>{project.focus}</dd></div>
            {project.year && <div><dt className="eyebrow">YEAR</dt><dd>{project.year}</dd></div>}
            {project.timeframe && <div><dt className="eyebrow">TIMEFRAME</dt><dd>{project.timeframe}</dd></div>}
          </dl>
        </header>
        <figure className={`case-image case-image--${project.id}`}>
          <ProjectArtwork cover={project.cover} />
          <figcaption className="eyebrow"><span>FIG. 01</span> {project.imageCaption ?? 'Illustrative project mockup'}</figcaption>
        </figure>
        <div className="case-detail">
          <nav className="case-contents" aria-label="Case study contents">
            <p className="eyebrow">ON THIS PAGE</p>
            <ol>
              {sections.map(({ id, title }, index) => (
                <li key={id}><a href={`#${id}`}><span aria-hidden="true">0{index + 1}</span>{title}</a></li>
              ))}
            </ol>
          </nav>
          <div>
            {sections.map(({ id, title, content }, index) => {
              const showDecisionPanel = isDidi && id === 'decisions'

              return (
                <section className={`case-chapter${showDecisionPanel ? ' case-chapter--didi-decisions' : ''}`} id={id} key={id} aria-labelledby={`${id}-title`}>
                  <span className="eyebrow" aria-hidden="true">0{index + 1} /</span>
                  <div>
                    <h2 id={`${id}-title`}>{showDecisionPanel ? 'Key Design Decisions Based on Feedback' : title}</h2>
                    {showDecisionPanel ? <AiDidiMedia slot="decisions" decisions={project.study.decisions} /> : (
                      <>
                        {typeof content === 'string' ? <p>{content}</p> : (
                          <ul className="case-decisions">
                            {content.map(({ title, body }) => (
                              <li key={title}><h3>{title}</h3><p>{typeof body === 'string' ? body : body.join(' ')}</p></li>
                            ))}
                          </ul>
                        )}
                        {isDidi && <AiDidiMedia slot={id} />}
                      </>
                    )}
                  </div>
                </section>
              )
            })}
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
        <div>
          <p className="eyebrow section-kicker"><span>03 //</span> TEAMS I’VE WORKED WITH</p>
          <h3 className="text-[60px]" id="experience-title">My <em>experience.</em></h3>
        </div>
        <a className="primary-button" href={resume} download>Download résumé <span className="sr-only">(PDF)</span><Icon name="download" size={17} /></a>
      </div>
      <ul className="experience-list">
        {experience.map(({ company, role, period, current }) => (
          <li className={`experience-entry${current ? ' experience-entry--current' : ''}`} key={company} data-scroll-card>
            <p className="eyebrow experience-status">{current ? 'CURRENT ROLE' : 'PREVIOUS ROLE'}</p>
            <h4>{company}</h4>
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
      <main id="main" ref={mainRef}>
        <section className="wrap hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-label"><span className="label-dot" /> UX / PRODUCT DESIGNER <span className="label-divider" /> DELHI, INDIA</p>
            <h1 className="text-[60px]" id="hero-title">Design that<br />feels <em>human.</em></h1>
            <p className="hero-intro">Hey, I’m Rishabh. I’m a product designer who looks at how people use things, where they get stuck, and what would make the experience easier.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">Explore my work <Icon name="down" size={17} /></a>
            </div>
          </div>
          <HeroArtwork />
        </section>

        <section id="work" className="wrap work-section" aria-labelledby="work-title">
          <div className="section-head">
            <div>
              <p className="eyebrow section-kicker"><span>01 //</span> THE PORTFOLIO</p>
              <h2 className="text-[60px]" id="work-title">Selected <em>work.</em></h2>
            </div>
            <p>A few projects, from bringing doctors’ discussions into iECHO to helping households book reliable domestic help.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>

        <section id="about" className="about-section" aria-labelledby="about-title">
          <div className="wrap">
            <div className="about-grid">
              <AboutCard />
              <div className="about-copy">
                <p className="eyebrow section-kicker"><span>02 //</span> ABOUT ME</p>
                <h2 className="text-[60px]" id="about-title">Hey, I’m<br />Rishabh <em>Negi.</em></h2>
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
          <h2 className="text-[60px]" id="contact-title">Let’s make<br />something <em>good.</em></h2>
          <p className="contact-intro">I’m open to new projects, design conversations, or just a quick hello.</p>
          <div className="contact-actions">
            <a href={`mailto:${email}`}>{email} <Icon name="diagonal" /></a>
            <button className="copy-button" type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address"><Icon name="copy" size={17} /></button>
          </div>
          <p className="copy-status" role="status">{copyStatus}</p>
        </div>
        <div className="contact-stamp" aria-hidden="true">
          <span>GOOD DESIGN</span><PixelFlower /><span>GOOD COMPANY</span>
        </div>
      </div>
      <div className="wrap footer">
        <span>© {new Date().getFullYear()} Rishabh Negi</span>
        <a href="#top">Back to top <Icon name="up" size={15} /></a>
      </div>
    </footer>
  )
}

export default function App() {
  const projectId = new URLSearchParams(window.location.search).get('project')
  const project = projects.find(({ id }) => id === projectId)
  const home = project ? './' : ''
  const headerRef = useRef<HTMLElement>(null)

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
      idleTimer = window.setTimeout(revealHeader, 2000)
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
          <a href={resume} download className="header-action">Download résumé <span className="sr-only">(PDF)</span><Icon name="download" size={15} /></a>
        </div>
      </header>
      {project ? <CaseStudy project={project} /> : <Portfolio />}
      <ContactFooter />
    </div>
  )
}
