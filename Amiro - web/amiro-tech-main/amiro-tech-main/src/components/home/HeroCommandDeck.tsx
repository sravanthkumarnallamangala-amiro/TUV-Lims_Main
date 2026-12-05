import { useEffect, useState } from 'react'

type NodeKey = 'voice' | 'rag' | 'agents' | 'vpc'

const nodeDetails: Record<NodeKey, { title: string; latency: string; desc: string; payload: string; icon: string; color: string }> = {
  voice: {
    title: 'Conversational Voice AI Agent',
    latency: '260ms Speech-to-Speech',
    desc: 'Sub-300ms natural voice interactions for client booking, triage, and live CRM update.',
    payload: 'INBOUND_CALL: Dr. Patel Clinic → 260ms TTS → Booked 10:00 AM → SMS sent ✓',
    icon: '🎙️',
    color: '#3bc9db',
  },
  rag: {
    title: 'Enterprise Knowledge RAG Copilot',
    latency: '180ms Vector Retrieval',
    desc: 'Connects directly to private enterprise documents with strict zero-hallucination citations.',
    payload: 'QUERY: ISO17025 compliance audit → 14 sources verified → 99.8% match → Draft #REQ-889 ✓',
    icon: '🧠',
    color: '#a78bfa',
  },
  agents: {
    title: 'Autonomous Multi-Agent Pipeline',
    latency: '420ms Pipeline Sync',
    desc: 'Coordinates research, verification, approval gates, and automated ERP mutations.',
    payload: 'AGENT_SWARM: Triage → Verification → Security Gate → SAP Dispatched → Slack Notified ✓',
    icon: '⚡',
    color: '#e7a300',
  },
  vpc: {
    title: 'Private Enterprise VPC & Guardrails',
    latency: 'Zero Public Training',
    desc: 'Customer data and model weights remain strictly isolated within your private cloud.',
    payload: 'SECURITY_ENCLAVE: AWS/Azure Dedicated Tenant → RBAC Active → Zero External Egress ✓',
    icon: '🛡️',
    color: '#10b981',
  },
}

/* Streams text character-by-character */
function StreamingText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i >= text.length) { clearInterval(interval); return }
      setDisplayed(text.slice(0, ++i))
    }, 22)
    return () => clearInterval(interval)
  }, [text])

  return <>{displayed}<span className="stream-cursor" aria-hidden="true">▌</span></>
}

export function HeroCommandDeck() {
  const [activeNode, setActiveNode] = useState<NodeKey>('voice')
  const current = nodeDetails[activeNode]

  // Auto-cycle every 5s
  useEffect(() => {
    const keys: NodeKey[] = ['voice', 'rag', 'agents', 'vpc']
    const timer = setInterval(() => {
      setActiveNode((n) => {
        const idx = keys.indexOf(n)
        return keys[(idx + 1) % keys.length]
      })
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="hero-command-deck border-beam" aria-label="Amiro AI Interactive Architecture Deck">
      <div className="hero-deck__topbar">
        <div className="hero-deck__status">
          <span className="hero-deck__ping" />
          <span>AMIRO CORE ARCHITECTURE // CLUSTER: LIVE</span>
        </div>
        <span className="hero-deck__model-badge">MULTI-MODAL ENGINE</span>
      </div>

      <div className="hero-deck__stage">
        {/* Orbiting rings */}
        <div className="hero-deck__orbital-ring hero-deck__orbital-ring--1" aria-hidden="true" />
        <div className="hero-deck__orbital-ring hero-deck__orbital-ring--2" aria-hidden="true" />

        {/* Connection lines from pills to core */}
        <svg className="hero-deck__conn-lines" aria-hidden="true" viewBox="0 0 300 300">
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={current.color} stopOpacity="0.7" />
              <stop offset="100%" stopColor={current.color} stopOpacity="0" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {/* Top pill → center */}
          <line x1="150" y1="30" x2="150" y2="120" stroke="url(#lineGrad)" strokeWidth="1.5" filter="url(#glow)" className={activeNode === 'voice' ? 'conn-active' : 'conn-idle'} />
          {/* Right pill → center */}
          <line x1="270" y1="150" x2="180" y2="150" stroke="url(#lineGrad)" strokeWidth="1.5" filter="url(#glow)" className={activeNode === 'rag' ? 'conn-active' : 'conn-idle'} />
          {/* Bottom pill → center */}
          <line x1="150" y1="270" x2="150" y2="180" stroke="url(#lineGrad)" strokeWidth="1.5" filter="url(#glow)" className={activeNode === 'agents' ? 'conn-active' : 'conn-idle'} />
          {/* Left pill → center */}
          <line x1="30" y1="150" x2="120" y2="150" stroke="url(#lineGrad)" strokeWidth="1.5" filter="url(#glow)" className={activeNode === 'vpc' ? 'conn-active' : 'conn-idle'} />
        </svg>

        {/* Central Glowing AI Holographic Core */}
        <div
          className="hero-deck__core-sphere"
          style={{ '--core-glow': current.color } as React.CSSProperties}
          onClick={() => {
            const keys: NodeKey[] = ['voice', 'rag', 'agents', 'vpc']
            setActiveNode((n) => keys[(keys.indexOf(n) + 1) % keys.length])
          }}
          title="Click to cycle active AI capability"
        >
          <span>CORE</span>
          <strong>AMIRO</strong>
          <small>INTELLIGENCE</small>
        </div>

        {/* Node Pills */}
        {(['voice', 'rag', 'agents', 'vpc'] as NodeKey[]).map((key, i) => (
          <button
            key={key}
            type="button"
            className={`hero-deck__node-pill hero-deck__node-pill--${i + 1} ${activeNode === key ? 'is-active' : ''}`}
            style={{ '--pill-accent': nodeDetails[key].color } as React.CSSProperties}
            onClick={() => setActiveNode(key)}
          >
            <span className="hero-deck__node-icon">{nodeDetails[key].icon}</span>
            <div className="hero-deck__node-text">
              <strong>{key === 'voice' ? 'Voice AI' : key === 'rag' ? 'Grounded RAG' : key === 'agents' ? 'Agent Swarm' : 'Private VPC'}</strong>
              <small>{key === 'voice' ? '260ms Speech' : key === 'rag' ? 'Zero Hallucination' : key === 'agents' ? '4 Subagents' : 'Isolated Silo'}</small>
            </div>
          </button>
        ))}
      </div>

      {/* Telemetry bar with streaming output */}
      <div className="hero-deck__telemetry-bar">
        <div>
          <span>ACTIVE: </span>
          <strong style={{ color: current.color }}>{current.title}</strong>
          <span className="hero-deck__latency-pill">{current.latency}</span>
        </div>
        <code className="hero-deck__stream">
          <StreamingText key={current.payload} text={current.payload} />
        </code>
      </div>
    </div>
  )
}
