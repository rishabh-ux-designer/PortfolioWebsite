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

type ArtworkLayer = {
  src: string
  box: [left: number, top: number, width: number, height: number]
  className?: string
}

export default function StudyArtwork({ label, height, layers, lazy = false }: {
  label: string
  height: number
  layers: ArtworkLayer[]
  lazy?: boolean
}) {
  return (
    <div className="study-artwork" style={{ aspectRatio: `1074 / ${height}` }} role="img" aria-label={label}>
      <div className="study-artwork-stage" aria-hidden="true">
        {layers.map(({ src, box: [left, top, width, height], className }) => (
          <div className={className} style={{ left, top, width, height }} key={`${left}:${top}`}>
            <img src={src} alt="" loading={lazy ? 'lazy' : undefined} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function StudyDiagram({ src, alt, width, height, caption }: {
  src: string; alt: string; width: number; height: number; caption: string
}) {
  return (
    <figure className="study-diagram">
      <a href={src} target="_blank" rel="noreferrer" aria-label={`Open ${caption.toLowerCase()} at full size in a new tab`}>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </a>
      <figcaption className="eyebrow">{caption} · Open full size</figcaption>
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
