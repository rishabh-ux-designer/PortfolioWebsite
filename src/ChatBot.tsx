import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { answer, starterSuggestions, welcome, type BotReply } from './botKnowledge'

type Message = { id: number; from: 'bot' | 'user'; reply?: BotReply; text: string }

export function ChatIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      <path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" strokeWidth="2.4" />
    </svg>
  )
}

export default function ChatBot({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'bot', text: welcome.text, reply: { ...welcome, followUps: starterSuggestions } }])
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const nextId = useRef(1)
  const timer = useRef<number | undefined>(undefined)
  const lastProject = useRef<string | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useLayoutEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  function send(text: string) {
    const question = text.trim()
    if (!question || typing) return

    setMessages((current) => [...current, { id: nextId.current++, from: 'user', text: question }])
    setDraft('')
    setTyping(true)
    const reply = answer(question, lastProject.current)
    if (reply.project) lastProject.current = reply.project
    timer.current = window.setTimeout(() => {
      setMessages((current) => [...current, { id: nextId.current++, from: 'bot', text: reply.text, reply }])
      setTyping(false)
    }, 700 + Math.min(reply.text.length * 4, 900))
  }

  const lastBotId = [...messages].reverse().find((message) => message.from === 'bot')?.id

  return (
    <section className="chatbot" data-open={open ? '' : undefined} role="dialog" aria-label="Chat with Rishabh's assistant" aria-hidden={!open} inert={!open}>
      <header className="chatbot-head">
        <span className="chatbot-avatar" aria-hidden="true">rn<span>.</span></span>
        <div>
          <p className="chatbot-title">Ask about Rishabh</p>
          <p className="chatbot-status"><i aria-hidden="true" /> Portfolio assistant</p>
        </div>
        <button type="button" className="chatbot-close" onClick={onClose} aria-label="Close chat">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </header>

      <div className="chatbot-log" ref={listRef} role="log" aria-live="polite">
        {messages.map((message) => (
          <div key={message.id} className="chatbot-row" data-from={message.from}>
            <p className="chatbot-bubble">{message.text}</p>
            {message.reply?.links && (
              <div className="chatbot-links">
                {message.reply.links.map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    {...(href.endsWith('.pdf') ? { download: 'Rishabh_Negi_Product_Designer_Resume.pdf' } : {})}
                  >
                    {label}
                  </a>
                ))}
              </div>
            )}
            {message.id === lastBotId && !typing && message.reply?.followUps && (
              <div className="chatbot-chips" aria-label="Suggested questions">
                {message.reply.followUps.map((suggestion) => (
                  <button type="button" key={suggestion} onClick={() => send(suggestion)}>{suggestion}</button>
                ))}
              </div>
            )}
          </div>
        ))}
        {typing && (
          <div className="chatbot-row" data-from="bot">
            <p className="chatbot-bubble chatbot-typing" aria-label="Assistant is typing"><i /><i /><i /></p>
          </div>
        )}
      </div>

      <form className="chatbot-form" onSubmit={(event: FormEvent) => { event.preventDefault(); send(draft) }}>
        <input ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Type your question..." aria-label="Type your question" maxLength={200} autoComplete="off" />
        <button type="submit" disabled={!draft.trim() || typing} aria-label="Send message">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
        </button>
      </form>
    </section>
  )
}
