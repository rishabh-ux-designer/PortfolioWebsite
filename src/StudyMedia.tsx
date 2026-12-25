import type { ReactNode } from 'react'

export type CaseChapter = { id: string; title: string; navTitle?: string; className?: string; body: ReactNode }

export type FullStudy = {
  title: string
  tagline: string
  intro: string
  hero: ReactNode
  caption: string
  chapters: CaseChapter[]
}

export default function StudyArtwork({ label, screens, layout, lazy, background }: {
  label: string
  screens: ReadonlyArray<readonly [src: string, alt: string]>
  layout: 'phone' | 'desktop'
  lazy?: boolean
  background?: string
}) {
  return (
    <div role="group" aria-label={label} style={background ? { backgroundColor: background } : undefined} className={`grid items-start gap-3 rounded-xl border border-(--line) bg-(--card-surface) p-3 sm:gap-5 sm:p-5 ${layout === 'phone' ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'}`}>
      {screens.map(([src, alt]) => (
        <a href={src} key={src} className="block min-w-0 rounded-lg" aria-label={`Enlarge ${alt}`}>
          <img src={src} alt={alt} className="block h-auto w-full rounded-lg object-contain" loading={lazy ? 'lazy' : undefined} decoding="async" />
        </a>
      ))}
    </div>
  )
}

export function StudyDiagram({ src, alt, width, height, caption }: {
  src: string; alt: string; width: number; height: number; caption: string
}) {
  return (
    <figure className="study-diagram">
      <a href={src} target="_blank" rel="noreferrer" aria-label={`View ${caption.toLowerCase()} full screen`}>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </a>
    </figure>
  )
}

export function StudyPersonas({ people }: { people: { title: string; art: ReactNode; needs: string[] }[] }) {
  return (
    <div className="study-pair study-personas">
      {people.map(({ title, art, needs }, index) => (
        <section className="study-panel study-persona" key={title}>
          <p className="eyebrow">User type {index + 1}</p>
          <div className="study-persona-art" aria-hidden="true">{art}</div>
          <h3>{title}</h3>
          <ul className="study-list">{needs.map((need) => <li key={need}>{need}</li>)}</ul>
        </section>
      ))}
    </div>
  )
}
