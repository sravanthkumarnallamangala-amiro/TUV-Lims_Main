import { useState, useRef, useEffect, type FormEvent } from 'react'

interface Message {
  id: string
  sender: 'ai' | 'user'
  text: string
  time: string
  action?: {
    label: string
    href: string
  }
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 'm-1',
    sender: 'ai',
    text: "Hello! I am Amiro's Enterprise AI Assistant. How can I help you explore our AI solutions, Voice AI platform, NDT Lab compliance system, or custom software services today?",
    time: 'Just now',
    action: {
      label: 'Explore Services →',
      href: '/services',
    },
  },
]

const QUICK_PROMPTS = [
  '✦ What AI solutions do you build?',
  '⚡ How does Voice AI achieve sub-300ms?',
  '🔬 Tell me about NDT Lab Compliance',
  '👥 What features does Smart HRMS offer?',
  '🛡️ How do you ensure enterprise data privacy?',
  '📞 How do I book an AI consultation?',
]

function getAiResponse(userText: string): { text: string; action?: { label: string; href: string } } {
  const query = userText.toLowerCase()

  if (query.includes('voice') || query.includes('sub-300ms') || query.includes('call') || query.includes('audio') || query.includes('speech')) {
    return {
      text: 'Our Amiro Voice AI Platform delivers ultra-low latency conversational agents running under 280ms. It uses streaming speech-to-text, low-overhead neural synthesis, and direct CRM/telephony bridges for customer support, appointment scheduling, and automated qualification.',
      action: {
        label: 'View Voice AI Details →',
        href: '/products#voice-ai',
      },
    }
  }

  if (query.includes('ndt') || query.includes('lab') || query.includes('compliance') || query.includes('17025') || query.includes('ims') || query.includes('calibration')) {
    return {
      text: 'Our NDT Laboratory IMS is an end-to-end laboratory information and compliance system built specifically for ISO/IEC 17025 standards. It automates apparatus calibration tracking, consumables expiry, automated audit reporting, and role-based laboratory workflows.',
      action: {
        label: 'See NDT IMS Platform →',
        href: '/products#ndt-ims',
      },
    }
  }

  if (query.includes('hr') || query.includes('hrms') || query.includes('attendance') || query.includes('biometric') || query.includes('employee') || query.includes('payroll')) {
    return {
      text: 'Amiro Smart HRMS is an enterprise workforce management platform featuring biometric & geofenced attendance sync, automated leave policies, digital document vaults, and one-click payroll calculation reports.',
      action: {
        label: 'Explore Smart HRMS →',
        href: '/products#hrms',
      },
    }
  }

  if (query.includes('privacy') || query.includes('security') || query.includes('data') || query.includes('on-prem') || query.includes('vpc') || query.includes('training')) {
    return {
      text: 'Enterprise security is built into our core foundation. We operate on a strict Zero Public Model Training policy. All client architectures are deployed in dedicated private VPCs (AWS / Azure) or air-gapped on-premise infrastructure with AES-256 encryption and SOC2-aligned governance.',
      action: {
        label: 'Review Architecture →',
        href: '/services#architecture',
      },
    }
  }

  if (query.includes('book') || query.includes('consultation') || query.includes('contact') || query.includes('call') || query.includes('demo') || query.includes('talk')) {
    return {
      text: 'Our AI Solutions Architects in Bangalore are ready to review your technical requirements and prepare a custom proof-of-concept roadmap. You can book an introductory strategy session right now.',
      action: {
        label: 'Book Strategy Call →',
        href: '/contact?type=consultation',
      },
    }
  }

  if (query.includes('product') || query.includes('suite') || query.includes('platform') || query.includes('software')) {
    return {
      text: 'We offer 4 production-grade AI platforms: Amiro Voice AI (sub-300ms telephony), NDT Lab IMS (ISO 17025 compliance), Smart HRMS (biometric workforce management), and Autonomous Business Ops (multi-system ERP orchestration).',
      action: {
        label: 'View All Products →',
        href: '/products',
      },
    }
  }

  if (query.includes('service') || query.includes('build') || query.includes('ai') || query.includes('develop') || query.includes('custom') || query.includes('rag')) {
    return {
      text: 'Amiro specializes in Custom Enterprise Software, Generative AI & Agentic Pipelines, Sub-second Voice AI, Workflow Automation, Cloud Modernization, and Data Engineering. We turn complex operational bottlenecks into fast, production-grade digital platforms.',
      action: {
        label: 'Explore Services →',
        href: '/services',
      },
    }
  }

  if (query.includes('bangalore') || query.includes('location') || query.includes('office') || query.includes('where')) {
    return {
      text: 'Amiro Tech Solutions is headquartered in Bangalore, India, with global cloud infrastructure and client deployments across North America, Europe, and Asia-Pacific.',
      action: {
        label: 'Contact Bangalore HQ →',
        href: '/contact',
      },
    }
  }

  return {
    text: "Thank you for asking! At Amiro, we engineer custom AI agents, voice telephony pipelines, and enterprise software systems designed for measurable business outcomes and zero public data retention. Would you like to see our products or schedule a technical consultation?",
    action: {
      label: 'Schedule a Consultation →',
      href: '/contact?type=consultation',
    },
  }
}

interface AiChatBoxProps {
  isOpen?: boolean
  onClose?: () => void
  showTrigger?: boolean
}

export function AiChatBox({ isOpen: controlledIsOpen, onClose, showTrigger = true }: AiChatBoxProps = {}) {
  const [internalIsOpen, setInternalIsOpen] = useState(false)
  const isControlled = controlledIsOpen !== undefined
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen

  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [hasUnread, setHasUnread] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const idCounterRef = useRef(100)

  function handleClose() {
    if (isControlled) {
      onClose?.()
    } else {
      setInternalIsOpen(false)
    }
  }

  function handleToggleOpen() {
    if (isControlled) {
      if (isOpen) {
        onClose?.()
      }
    } else {
      setInternalIsOpen(!internalIsOpen)
      if (!internalIsOpen) {
        setHasUnread(false)
      }
    }
  }

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
      const timer = setTimeout(() => inputRef.current?.focus(), 150)
      return () => clearTimeout(timer)
    }
  }, [isOpen, messages, isTyping])

  function handleSend(textToSend?: string) {
    const text = (textToSend || inputText).trim()
    if (!text || isTyping) return

    idCounterRef.current += 1
    const currentId = idCounterRef.current
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    const userMessage: Message = {
      id: `u-${currentId}`,
      sender: 'user',
      text,
      time: now,
    }

    setMessages((prev) => [...prev, userMessage])
    setInputText('')
    setIsTyping(true)

    // Simulate intelligent streaming response with authentic latency
    setTimeout(() => {
      idCounterRef.current += 1
      const responseData = getAiResponse(text)
      const aiMessage: Message = {
        id: `ai-${idCounterRef.current}`,
        sender: 'ai',
        text: responseData.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        action: responseData.action,
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsTyping(false)
    }, 700)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    handleSend()
  }

  function handleReset() {
    setMessages(INITIAL_MESSAGES)
  }

  return (
    <>
      {/* Floating AI Chat Trigger Button (only if not integrated into dock) */}
      {showTrigger && (
        <button
          type="button"
          className={`ai-chat-trigger ${isOpen ? 'ai-chat-trigger--active' : ''}`}
          onClick={handleToggleOpen}
          aria-label="Open Amiro AI Chatbox"
          title="Open Amiro AI Assistant"
        >
          <span className="ai-chat-trigger__pulse-ring" />
          <span className="ai-chat-trigger__glow" />
          <span className="ai-chat-trigger__icon">
            {isOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10a9.96 9.96 0 0 1-4.78-1.21L2 22l1.21-5.22A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2z" />
                <circle cx="8.5" cy="11.5" r="1.5" fill="currentColor" />
                <circle cx="12" cy="11.5" r="1.5" fill="currentColor" />
                <circle cx="15.5" cy="11.5" r="1.5" fill="currentColor" />
              </svg>
            )}
          </span>
          <span className="ai-chat-trigger__label">
            <strong>Amiro AI</strong>
            <small>Sub-300ms Online</small>
          </span>
          {hasUnread && !isOpen && (
            <span className="ai-chat-trigger__unread-badge">1</span>
          )}
        </button>
      )}

      {/* Floating AI Chatbox Window */}
      {isOpen && (
        <div className="ai-chat-window" role="dialog" aria-modal="true" aria-label="Amiro AI Assistant">
          {/* Header */}
          <div className="ai-chat-window__header">
            <div className="ai-chat-window__avatar">
              <span className="ai-chat-window__avatar-core">✦</span>
              <span className="ai-chat-window__avatar-status" />
            </div>
            <div className="ai-chat-window__info">
              <div className="ai-chat-window__title-row">
                <h3>Amiro AI Assistant</h3>
                <span className="ai-chat-window__latency-pill">240ms Latency</span>
              </div>
              <p>Autonomous Agent Mesh • Zero Public Training</p>
            </div>
            <div className="ai-chat-window__actions">
              <button
                type="button"
                className="ai-chat-window__icon-btn"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
              >
                ↺
              </button>
              <button
                type="button"
                className="ai-chat-window__icon-btn"
                onClick={handleClose}
                title="Close chat"
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Prompt chips bar */}
          <div className="ai-chat-window__chips">
            <span className="ai-chat-window__chips-label">Quick topics:</span>
            <div className="ai-chat-window__chips-scroll">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="ai-chat-chip"
                  onClick={() => handleSend(prompt)}
                  disabled={isTyping}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Messages list */}
          <div className="ai-chat-window__body">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`ai-chat-bubble-row ${msg.sender === 'user' ? 'ai-chat-bubble-row--user' : 'ai-chat-bubble-row--ai'}`}
              >
                {msg.sender === 'ai' && (
                  <span className="ai-chat-bubble__avatar">✦</span>
                )}
                <div className="ai-chat-bubble">
                  <div className="ai-chat-bubble__text">{msg.text}</div>
                  {msg.action && (
                    <a
                      href={msg.action.href}
                      className="ai-chat-bubble__action-btn"
                      onClick={handleClose}
                    >
                      {msg.action.label}
                    </a>
                  )}
                  <div className="ai-chat-bubble__time">{msg.time}</div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="ai-chat-bubble-row ai-chat-bubble-row--ai">
                <span className="ai-chat-bubble__avatar">✦</span>
                <div className="ai-chat-bubble ai-chat-bubble--typing">
                  <span className="ai-chat-dot" />
                  <span className="ai-chat-dot" />
                  <span className="ai-chat-dot" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input */}
          <form className="ai-chat-window__footer" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="ai-chat-input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about AI models, Voice engine, NDT lab..."
              aria-label="Message to Amiro AI"
              disabled={isTyping}
            />
            <button
              type="submit"
              className="ai-chat-send-btn"
              disabled={!inputText.trim() || isTyping}
              aria-label="Send message"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
          <div className="ai-chat-window__disclaimer">
            <span>🛡️ 100% Private VPC Sandbox</span> • <span>Zero data retention</span>
          </div>
        </div>
      )}
    </>
  )
}
