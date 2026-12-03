import { useEffect, useState } from 'react'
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

function projectHref(project: Project) {
  return `?project=${encodeURIComponent(project.id)}`
}

function ProjectCard({ project }: { project: Project }) {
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
        <a className="project-open" href={projectHref(project)} aria-label={`View ${project.title} case study`}>
          <Icon name="diagonal" size={23} />
        </a>
      </div>
    </article>
  )
}

function CaseStudy({ project }: { project: Project }) {
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length]

  useEffect(() => {
    document.title = `${project.title} — Rishabh Negi`
  }, [project.title])

  return (
    <main id="main" className="case-page">
      <article className="wrap" aria-labelledby="case-title">
        <div className="case-bar">
          <a className="case-back" href="./#work"><Icon name="left" size={17} /> Back to work</a>
          <span className="eyebrow">CASE STUDY / {project.number}</span>
        </div>
        <header className="case-header">
          <p className="eyebrow">{project.type}</p>
          <h1 id="case-title">{project.title}</h1>
          <p>{project.summary}</p>
        </header>
        <figure className={`case-image case-image--${project.id}`}>
          <img src={project.image} alt={project.alt} width={project.width} height={project.height} />
          <figcaption className="eyebrow">Illustrative project mockup</figcaption>
        </figure>
        <div className="case-detail">
          <dl className="case-meta">
            <div><dt className="eyebrow">ROLE</dt><dd>{project.role}</dd></div>
            <div><dt className="eyebrow">FOCUS</dt><dd>{project.focus}</dd></div>
          </dl>
          <div>
            {project.chapters.map((chapter, index) => (
              <section className="case-chapter" key={chapter.title}>
                <span className="eyebrow" aria-hidden="true">0{index + 1} /</span>
                <div><h2>{chapter.title}</h2><p>{chapter.body}</p></div>
              </section>
            ))}
          </div>
        </div>
        <a className="case-next" href={projectHref(nextProject)}>
          <span><span className="eyebrow">NEXT PROJECT / {nextProject.number}</span><strong>{nextProject.title}</strong></span>
          <Icon name="right" size={29} />
        </a>
      </article>
    </main>
  )
}

function Experience() {
  return (
    <section id="experience" className="wrap experience-section" aria-labelledby="experience-title">
      <div className="experience-heading">
        <p className="eyebrow section-kicker"><span>03 //</span> DESIGN EXPERIENCE</p>
        <h2 id="experience-title">My <em>experience.</em></h2>
        <a className="primary-button" href={resume} download>Download résumé <span className="sr-only">(PDF)</span><Icon name="download" size={17} /></a>
      </div>
      <div className="experience-list">
        <article className="experience-entry">
          <p className="eyebrow experience-status"><span /> CURRENT ROLE</p>
          <h3>ECHO India</h3>
          <p><strong>UX Designer</strong> · Designing clear, user-focused digital experiences.</p>
        </article>
        <article className="experience-entry">
          <h3 className="eyebrow experience-label">OTHER TEAMS I’VE WORKED WITH</h3>
          <ul className="experience-teams">
            <li>DMG</li>
            <li>Brightpoint Infotech</li>
          </ul>
        </article>
      </div>
    </section>
  )
}

function Portfolio() {
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1))
    section?.scrollIntoView({ behavior: 'instant' })
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied to clipboard.')
    } catch {
      setCopyStatus('Couldn’t copy the address. You can select it above.')
    }
  }

  return (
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
            {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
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

        <Experience />

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div className="wrap contact-inner">
            <div>
              <p className="eyebrow section-kicker"><span>04 //</span> GET IN TOUCH</p>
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
  )
}

export default function App() {
  const projectId = new URLSearchParams(window.location.search).get('project')
  const project = projects.find(({ id }) => id === projectId)
  const home = project ? './' : ''

  return (
    <div id="top" className="site">
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a href={`${home}#top`} className="brand" aria-label="Rishabh Negi, home">
            <span className="brand-mark" aria-hidden="true">rn<span>.</span></span>
            <span className="brand-name">Rishabh Negi</span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href={`${home}#work`}>Work</a>
            <a href={`${home}#about`}>About</a>
            <a href={`${home}#experience`}>Experience</a>
            <a href={`${home}#contact`}>Contact</a>
          </nav>
          <a href={resume} download className="header-action">Download résumé <span className="sr-only">(PDF)</span><Icon name="download" size={15} /></a>
        </div>
      </header>
      {project ? <CaseStudy project={project} /> : <Portfolio />}
    </div>
  )
}
