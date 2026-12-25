import { useLayoutEffect, useRef, useState, type ComponentType } from 'react'
import { EchoCover, EchoFindingScreens, EchoFinalScreens, EchoNewScreens, EchoOldScreens, EchoPostingScreens, EchoReadingScreens } from './EchoArtwork'
import type { CaseChapter } from './StudyMedia'

function ScreenPreview({ label, Artwork, desktop = false }: { label: string; Artwork: ComponentType; desktop?: boolean }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    if (!open || !dialog.current) return
    const element = dialog.current
    element.showModal()
    return () => {
      element.close()
      trigger.current?.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <div className="case-media-first min-w-0" data-scroll-card>
      <div className={`echo-preview relative rounded-lg${desktop ? '' : ' mx-auto w-full max-w-[760px]'}`}>
        <div aria-hidden="true" className="echo-stage pointer-events-none"><Artwork /></div>
        <button ref={trigger} type="button" className="absolute inset-0 cursor-zoom-in rounded-lg" aria-haspopup="dialog" aria-label={`Enlarge ${label}`} onClick={() => setOpen(true)} />
      </div>
      {open && (
        <dialog ref={dialog} className="lightbox echo-lightbox" aria-label={label}
          onCancel={(event) => { event.preventDefault(); setOpen(false) }}
          onClick={(event) => { if (event.target === event.currentTarget) setOpen(false) }}>
          <button type="button" className="lightbox-close" aria-label="Close image" onClick={() => setOpen(false)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
          <div className="echo-preview echo-preview-expanded w-full max-w-[1080px] overflow-auto rounded-lg overscroll-contain" tabIndex={0} aria-label="Scrollable design preview">
            <div aria-hidden="true" className="echo-stage"><Artwork /></div>
          </div>
        </dialog>
      )}
    </div>
  )
}

type Detail = readonly [title: string, description: string]

function DetailCards({ items, numbered = false }: { items: readonly Detail[]; numbered?: boolean }) {
  return (
    <ul role="list" className={`grid gap-5 ${items.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
      {items.map(([title, description], index) => (
        <li key={title} className="grid content-start gap-2.5 rounded-lg border border-(--line) bg-(--card-surface) p-5 sm:p-6">
          {numbered && <span className="eyebrow echo-accent">{String(index + 1).padStart(2, '0')}</span>}
          <h3 className="text-[15px] leading-snug font-bold">{title}</h3>
          <p className="text-[14px] leading-relaxed text-(--muted)">{description}</p>
        </li>
      ))}
    </ul>
  )
}

const legacySteps = [
  ['Open Echo & select a program', 'Pick one specific program upfront before seeing any activity.'],
  ['Open a session', 'Drill down another level to reach discussions.'],
  ['Create a post', 'Writing is gated behind multiple clicks and page loads.'],
  ['Check comments & replies', 'Manually re-enter each session to check replies.'],
  ['Back out & switch program', 'Exit and restart the journey for every other program.'],
] as const

const newSteps = [
  ['Open Conversations', 'Tap Conversations from the main navigation to view all posts, announcements, and replies on one screen.'],
  ['Select program & write', 'Tap the top composer, choose the target Program (and optional Session), and write the post or announcement.'],
  ['Publish & follow replies', 'Post instantly with clear Program and Session tags; view and answer comments inline.'],
] as const

function Flow({ legacy = false }: { legacy?: boolean }) {
  const steps = legacy ? legacySteps : newSteps
  return (
    <div className={`rounded-xl p-4 sm:p-6 ${legacy ? 'bg-(--echo-panel)' : 'bg-(--echo-tint)'}`}>
      <ol className={`grid gap-4 ${legacy ? 'lg:grid-cols-5' : 'md:grid-cols-3'}`}>
        {steps.map(([title, description], index) => (
          <li key={title} className="relative grid content-start gap-2.5 rounded-lg bg-(--card-surface) p-4 sm:p-5">
            <span className="eyebrow echo-accent">{String(index + 1).padStart(2, '0')}</span>
            <h3 className="text-[15px] leading-snug font-bold">{title}</h3>
            <p className="text-[14px] leading-relaxed text-(--muted)">{description}</p>
            {index < steps.length - 1 && (
              <span aria-hidden="true" className={`echo-accent absolute top-1/2 -right-4 hidden w-4 -translate-y-1/2 text-center ${legacy ? 'lg:block' : 'md:block'}`}>→</span>
            )}
          </li>
        ))}
      </ol>
      {legacy && (
        <>
          <div className="hidden h-8 justify-end pr-[7%] lg:flex" aria-hidden="true">
            <img src="/assets/echo-study/70041891c36ebdd7.svg" alt="" className="max-w-full" />
          </div>
          <p className="mt-4 rounded-lg bg-(--card-surface) px-4 py-3 text-[14px] font-semibold">↶ Step 05 → Step 02: Repeat the entire loop for every program and session.</p>
        </>
      )}
    </div>
  )
}

const comparisons = [
  { title: 'Finding conversations', Artwork: EchoFindingScreens, caption: 'Before: inside a program, under Discussions. After: one tap from the bottom bar.' },
  { title: 'Creating a post', Artwork: EchoPostingScreens, caption: 'Before: go into each program to post. After: pick the program while posting.' },
  { title: 'Reading comments', Artwork: EchoReadingScreens, caption: 'Before: check comments program by program. After: reach every post from one feed.' },
]

const beforeAfter = [
  ['Visibility', 'Inside each program, under Discussions', 'Conversations tab in the bottom bar'],
  ['Browsing', 'Open each program, then repeat', 'All posts and comments on one screen'],
  ['Posting', 'Difficult and time-consuming', 'Select program and publish in a few clicks'],
  ['Experience', 'A list inside a program page', 'A familiar social feed'],
]

const chapters: CaseChapter[] = [
  { id: 'overview', title: 'Overview', body: <p>Echo is a learning app. Expert doctors teach doctors who work in rural areas. Each program has many sessions, with discussions and real cases.</p> },
  {
    id: 'challenge', title: 'The problem', body: <>
      <p>Echo had conversations and announcements, but they sat inside each program under a Discussions tab. Doctors used WhatsApp because posting in Echo was slow.</p>
      <DetailCards items={[
        ['For doctors', 'Discussions and learning material lived in different places, spread across many groups.'],
        ['For the platform', 'Engagement dropped, and knowledge shared in chats was not captured alongside the sessions.'],
      ]} />
      <aside className="grid gap-2.5 rounded-lg bg-(--blue) p-6 text-white sm:p-8">
        <span className="eyebrow text-(--lime)">How might we</span>
        <blockquote className="max-w-[54ch] text-base leading-relaxed font-semibold sm:text-lg">Let doctors post or announce to the right program in Echo as quickly as they do on WhatsApp?</blockquote>
      </aside>
    </>,
  },
  {
    id: 'old-flow', title: 'Old flow', body: <>
      <p>Posting took many clicks, and doctors had to repeat them for every program.</p>
      <Flow legacy />
      <ScreenPreview label="old discussion screens" Artwork={EchoOldScreens} />
    </>,
  },
  { id: 'insight', title: 'Key insight', body: <p>Doctors wanted to talk. They already did it on WhatsApp. The real problem was that Echo made it hard.</p> },
  {
    id: 'approach', title: 'How we solved it', body: <>
      <p>We added a Conversations tab to the bottom bar, with one simple feed for all programs, like LinkedIn.</p>
      <DetailCards numbered items={[
        ['Conversations up front', 'A Conversations tab in the bottom bar, with a badge for new activity.'],
        ['One screen for all posts', 'Every post is clearly labelled with its program and session.'],
        ['Direct posting', 'Select program and group, write, attach a file and publish.'],
        ['Familiar feed', 'A social pattern that needs little or no training.'],
      ]} />
    </>,
  },
  {
    id: 'user-flow', title: 'New flow', body: <>
      <p>Now doctors read, post and reply in one place.</p>
      <Flow />
      <p><strong>Result:</strong> WhatsApp-like posting speed combined with Echo’s structured program and session context.</p>
      <DetailCards items={[
        ['Old flow', '5+ steps · Nested per session · Repeated for every program · High drop-off to WhatsApp'],
        ['New flow', '3 steps · Unified single screen · Instant program tagging · Inline comments and updates'],
      ]} />
      <ScreenPreview label="new Conversations screens" Artwork={EchoNewScreens} />
    </>,
  },
  {
    id: 'ui-comparison', title: 'Old UI vs new UI', body: <>
      <p>The same task, shown side by side.</p>
      {comparisons.map(({ title, Artwork, caption }) => (
        <figure key={title} className="mt-2 grid gap-4">
          <h3 className="text-sm leading-snug font-bold">{title}</h3>
          <ScreenPreview label={`${title.toLowerCase()} comparison`} Artwork={Artwork} />
          <figcaption className="text-[14px] leading-relaxed text-(--muted)">{caption}</figcaption>
        </figure>
      ))}
    </>,
  },
  {
    id: 'before-and-after', title: 'Before and after', body: (
      <div className="overflow-hidden rounded-lg border border-(--line) bg-(--card-surface)">
        <table className="w-full table-fixed border-collapse text-left text-[14px]">
          <thead className="bg-(--echo-panel)"><tr>
            <th scope="col" className="w-[25%] p-3 sm:p-5">Area</th>
            <th scope="col" className="p-3 sm:p-5">Before</th>
            <th scope="col" className="p-3 sm:p-5">After</th>
          </tr></thead>
          <tbody>{beforeAfter.map(([area, before, after]) => (
            <tr key={area} className="border-t border-(--line) align-top break-words">
              <th scope="row" className="p-3 sm:p-5">{area}</th>
              <td className="p-3 text-(--muted) sm:p-5">{before}</td>
              <td className="p-3 sm:p-5">{after}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    ),
  },
  {
    id: 'final-design', title: 'Final design', body: <>
      <p>Key screens of the redesigned conversation experience.</p>
      <ScreenPreview label="final Conversations screens" Artwork={EchoFinalScreens} />
    </>,
  },
  {
    id: 'impact', title: 'Expected impact', body: <>
      <p>We expect faster posting, less use of WhatsApp and all knowledge in one place. We still need to measure this.</p>
      <DetailCards items={[
        ['Activity', 'Posts and replies per program'],
        ['Adoption', 'Share of doctors active in conversations each month'],
        ['Speed', 'Time to create a first post'],
      ]} />
    </>,
  },
  { id: 'learnings', title: 'What I learned', body: <p>Having a feature is not enough. It must be as easy as what people already use.</p> },
]

export const echoStudy = {
  title: 'Echo India',
  tagline: 'Redesigning peer-to-peer clinical discussions into a unified, low-friction social feed to replace fragmented WhatsApp groups.',
  hero: <ScreenPreview label="Echo India desktop Conversations design" Artwork={EchoCover} desktop />,
  caption: 'Echo India · Unified Conversations on desktop',
  chapters,
}
