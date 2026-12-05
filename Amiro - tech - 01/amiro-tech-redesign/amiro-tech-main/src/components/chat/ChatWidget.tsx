import { type FormEvent, useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '../brand/Icon'
import { LogoMark } from '../brand/Logo'
import { type ChatReply, localAnswer, welcomeReply } from './chatKnowledge'

type Message = { id: number; role: 'user' | 'assistant'; text: string; reply?: ChatReply }

/** Any component can open the assistant: window.dispatchEvent(new CustomEvent('amiro:open-chat')) */
export const OPEN_CHAT_EVENT = 'amiro:open-chat'
export function openChat(prompt?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }))
}

// Set VITE_CHAT_API=true to route questions to /api/chat (an LLM-backed endpoint).
// Without it, the assistant answers from the site's own content in the browser.
const useRemoteChat = import.meta.env.VITE_CHAT_API === 'true'

async function remoteAnswer(history: Message[]): Promise<ChatReply> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: history.slice(-10).map(({ role, text }) => ({ role, content: text })) }),
    signal: AbortSignal.timeout(20000),
  })
  const result = await response.json()
  if (!response.ok || typeof result.reply !== 'string') throw new Error('Chat unavailable')
  return {
    text: result.reply,
    actions: [{ label: 'Talk to our team', href: '/contact?type=consultation' }],
  }
}

let nextId = 1

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ id: 0, role: 'assistant', text: welcomeReply.text, reply: welcomeReply }])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const [nudge, setNudge] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const messagesRef = useRef(messages)
  useEffect(() => { messagesRef.current = messages }, [messages])

  const send = useCallback(async (raw: string) => {
    const text = raw.trim().slice(0, 500)
    if (!text) return
    const userMessage: Message = { id: nextId++, role: 'user', text }
    const history = [...messagesRef.current, userMessage]
    setMessages(history)
    setDraft('')
    setTyping(true)
    const started = Date.now()
    let reply: ChatReply
    try {
      reply = useRemoteChat ? await remoteAnswer(history) : localAnswer(text)
    } catch {
      reply = localAnswer(text)
    }
    // A short natural pause so the reply does not feel abrupt.
    const wait = Math.max(0, 650 - (Date.now() - started))
    window.setTimeout(() => {
      setMessages(current => [...current, { id: nextId++, role: 'assistant', text: reply.text, reply }])
      setTyping(false)
    }, wait)
  }, [])

  useEffect(() => {
    const onOpen = (event: Event) => {
      const prompt = (event as CustomEvent<{ prompt?: string }>).detail?.prompt
      setOpen(true)
      setNudge(false)
      if (prompt) void send(prompt)
    }
    window.addEventListener(OPEN_CHAT_EVENT, onOpen)
    const timer = window.setTimeout(() => setNudge(true), 6000)
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpen)
      window.clearTimeout(timer)
    }
  }, [send])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        launcherRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  function submit(event: FormEvent) {
    event.preventDefault()
    void send(draft)
  }

  const lastAssistant = [...messages].reverse().find(message => message.role === 'assistant')

  return (
    <div className="chat">
      {open && (
        <section aria-label="Amiro AI assistant" className="chat__panel" id="amiro-chat" role="dialog">
          <header className="chat__header">
            <span className="chat__avatar"><LogoMark /></span>
            <div className="chat__title">
              <strong>Amiro AI Assistant</strong>
              <span><i aria-hidden="true" /> Online · replies instantly</span>
            </div>
            <button aria-label="Close chat" className="chat__icon-button" onClick={() => { setOpen(false); launcherRef.current?.focus() }} type="button">
              <Icon name="close" />
            </button>
          </header>

          <div aria-live="polite" className="chat__messages" ref={listRef} role="log">
            {messages.map(message => (
              <div className={`chat__row chat__row--${message.role}`} key={message.id}>
                <div className="chat__bubble">{message.text}</div>
                {message.role === 'assistant' && message.reply?.actions && (
                  <div className="chat__actions">
                    {message.reply.actions.map(action => (
                      <a href={action.href} key={action.label} rel={action.href.startsWith('http') ? 'noopener noreferrer' : undefined} target={action.href.startsWith('http') ? '_blank' : undefined}>
                        {action.label} <Icon name="arrow" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="chat__row chat__row--assistant">
                <div aria-label="Amiro AI is typing" className="chat__bubble chat__typing"><i /><i /><i /></div>
              </div>
            )}
          </div>

          {!typing && lastAssistant?.reply?.suggestions && (
            <div aria-label="Suggested questions" className="chat__suggestions">
              {lastAssistant.reply.suggestions.map(suggestion => (
                <button key={suggestion} onClick={() => void send(suggestion)} type="button">{suggestion}</button>
              ))}
            </div>
          )}

          <form className="chat__form" onSubmit={submit}>
            <input
              aria-label="Type your question"
              autoComplete="off"
              maxLength={500}
              onChange={event => setDraft(event.target.value)}
              placeholder="Ask about services, products, careers…"
              ref={inputRef}
              value={draft}
            />
            <button aria-label="Send message" disabled={!draft.trim() || typing} type="submit"><Icon name="send" /></button>
          </form>
          <p className="chat__note">
            AI assistant · may not be perfect. Please don’t share passwords or confidential data.
          </p>
        </section>
      )}

      <button
        aria-controls="amiro-chat"
        aria-expanded={open}
        aria-label={open ? 'Close Amiro AI assistant' : 'Open Amiro AI assistant'}
        className={['chat__launcher', open ? 'is-open' : ''].filter(Boolean).join(' ')}
        onClick={() => { setOpen(value => !value); setNudge(false) }}
        ref={launcherRef}
        type="button"
      >
        <span className="chat__launcher-icon"><Icon name={open ? 'close' : 'sparkle'} /></span>
        {!open && <span className="chat__launcher-label">Ask Amiro AI</span>}
        {!open && nudge && <span aria-hidden="true" className="chat__ping" />}
      </button>
    </div>
  )
}
