import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from './projects'

const email = 'rrishabnegi567@gmail.com'

const iconPaths = {
  diagonal: 'M5 19 19 5M7 5h12v12',
  down: 'M12 4v15m-6-6 6 6 6-6',
  up: 'M12 20V5m-6 6 6-6 6 6',
  right: 'M4 12h15m-6-6 6 6-6 6',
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

function HeroArtwork() {
  return (
    <figure className="hero-figure" aria-label="A smiling lime-green pixel flower in a cobalt-blue desktop window">
      <div className="art-window" aria-hidden="true">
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

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className={`project-card project-card--${project.id}`}>
      <div className="project-image">
        <img src={project.image} alt={project.alt} loading="lazy" width={project.width} height={project.height} />
        <span className="project-index">/ {project.number}</span>
      </div>
      <div className="project-info">
        <div className="project-copy">
          <p className="eyebrow project-type">{project.type}</p>
          <h3>{project.title}</h3>
          <p className="project-description">{project.summary}</p>
        </div>
        <button className="project-open" onClick={onOpen} aria-label={`View ${project.title} case study`}>
          <Icon name="diagonal" size={23} />
        </button>
      </div>
    </article>
  )
}

export default function App() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [copyStatus, setCopyStatus] = useState('')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const hasSelection = selected !== null

  useEffect(() => {
    if (hasSelection && !dialogRef.current?.open) dialogRef.current?.showModal()
  }, [hasSelection])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied to clipboard.')
    } catch {
      setCopyStatus('Couldn’t copy the address. You can select it above.')
    }
  }

  return (
    <div id="top" className="site">
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a href="#top" className="brand" aria-label="Rishabh Negi, home">
            <span className="brand-mark" aria-hidden="true">rn<span>.</span></span>
            <span className="brand-name">Rishabh Negi</span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a href={`mailto:${email}`} className="header-action">Let’s talk <Icon name="diagonal" size={15} /></a>
        </div>
      </header>

      <main id="main">
        <section className="wrap hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-label"><span className="label-dot" /> UX / UI DESIGNER <span className="label-divider" /> BASED IN INDIA</p>
            <h1 id="hero-title">Design that<br />feels <em>human.</em></h1>
            <p className="hero-intro">Hey, I’m Rishabh. I design digital experiences that make everyday things a little easier, clearer, and more meaningful.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">Explore my work <Icon name="down" size={17} /></a>
            </div>
          </div>
          <HeroArtwork />
        </section>

        <aside className="collaborators" aria-label="Teams I’ve worked with">
          <div className="wrap collaborators-inner">
            <p className="eyebrow">A FEW TEAMS I’VE<br /> WORKED WITH <span aria-hidden="true">↘</span></p>
            <div className="team-list">
              <span className="team-echo">ECHO<span>INDIA</span></span>
              <span className="team-dmg">dmg<span>.</span></span>
              <span className="team-bright">BRIGHT<span>POINT</span><small>INFOTECH</small></span>
            </div>
          </div>
        </aside>

        <section id="work" className="wrap work-section" aria-labelledby="work-title">
          <div className="section-head">
            <div>
              <p className="eyebrow section-kicker"><span>01 //</span> THE PORTFOLIO</p>
              <h2 id="work-title">Selected <em>work.</em></h2>
            </div>
            <p>A few projects, from untangling everyday tasks to making time at the airport a little less stressful.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={() => setSelected(project)} />)}
          </div>
        </section>

        <section id="about" className="about-section" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <div className="about-card" aria-hidden="true">
              <div className="about-card-top"><span>FIELD NOTES</span><span>RN / 01</span></div>
              <div className="about-card-art"><PixelFlower /></div>
              <div className="about-card-bottom"><span>STAY CURIOUS.<br />MAKE IT CLEAR.</span><Icon name="diagonal" size={26} /></div>
            </div>
            <div className="about-copy">
              <p className="eyebrow section-kicker"><span>02 //</span> ABOUT ME</p>
              <h2 id="about-title">Hey, I’m<br />Rishabh <em>Negi.</em></h2>
              <p>I’m a UX designer based in India, currently designing at <strong>ECHO India</strong>. I’m drawn to the messy space between what a product does and what someone actually needs from it.</p>
              <p>I like making complicated things feel simple without sanding away their personality. That means asking better questions, prototyping early, and paying attention to the little details that make an interface feel considered.</p>
              <ul className="skill-list" aria-label="Design disciplines">
                {['Product design', 'User experience', 'Prototyping', 'Visual design'].map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div className="wrap contact-inner">
            <div>
              <p className="eyebrow section-kicker"><span>03 //</span> GET IN TOUCH</p>
              <h2 id="contact-title">Let’s make<br />something <em>good.</em></h2>
              <p className="contact-intro">Have a project in mind or just want to say hello? I’d love to hear from you.</p>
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
          <footer className="wrap footer">
            <span>© {new Date().getFullYear()} Rishabh Negi</span>
            <a href="#top">Back to top <Icon name="up" size={15} /></a>
          </footer>
        </section>
      </main>

      <dialog
        ref={dialogRef}
        className="case-dialog"
        aria-labelledby="case-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close()
        }}
      >
        {selected && (
          <article className="case-content">
            <div className="case-bar">
              <span className="eyebrow">FIELD NOTES / {selected.number}</span>
              <button className="case-close" aria-label="Close case study" onClick={() => dialogRef.current?.close()}><Icon name="close" size={22} /></button>
            </div>
            <div className="case-header">
              <p className="eyebrow">{selected.type}</p>
              <h2 id="case-title">{selected.title}</h2>
              <p>{selected.summary}</p>
            </div>
            <figure className={`case-image case-image--${selected.id}`}>
              <img src={selected.image} alt={selected.alt} width={selected.width} height={selected.height} />
              <figcaption className="eyebrow">Illustrative project mockup</figcaption>
            </figure>
            <div className="case-detail">
              <dl className="case-meta">
                <div><dt className="eyebrow">ROLE</dt><dd>{selected.role}</dd></div>
                <div><dt className="eyebrow">FOCUS</dt><dd>{selected.focus}</dd></div>
              </dl>
              {selected.chapters.map((chapter, index) => (
                <div className="case-chapter" key={chapter.title}>
                  <span className="eyebrow">0{index + 1} /</span>
                  <div><h3>{chapter.title}</h3><p>{chapter.body}</p></div>
                </div>
              ))}
              <button className="case-next" onClick={() => {
                setSelected(projects[(projects.indexOf(selected) + 1) % projects.length])
                if (dialogRef.current) {
                  dialogRef.current.scrollTop = 0
                  dialogRef.current.querySelector<HTMLButtonElement>('.case-close')?.focus()
                }
              }}>Next project <Icon name="right" /></button>
            </div>
          </article>
        )}
      </dialog>
    </div>
  )
}
