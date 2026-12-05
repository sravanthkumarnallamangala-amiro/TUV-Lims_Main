import { useEffect, useRef, useState } from 'react'
import { Button, Container, Section } from '../common'
import { HeroCommandDeck } from './HeroCommandDeck'

const TYPEWRITER_PHRASES = [
  'Autonomous AI Agents',
  'Voice AI Receptionists',
  'Enterprise Copilots',
  'RAG Knowledge Engines',
  'Production AI Systems',
]

function TypewriterText() {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [paused, setPaused] = useState(false)
  const phraseRef = useRef(TYPEWRITER_PHRASES[0])

  useEffect(() => {
    phraseRef.current = TYPEWRITER_PHRASES[phraseIdx]
  }, [phraseIdx])

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => setPaused(false), 1400)
      return () => clearTimeout(t)
    }

    const target = phraseRef.current
    let timer: ReturnType<typeof setTimeout>

    if (!deleting && displayed.length < target.length) {
      timer = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 48)
    } else if (!deleting && displayed.length === target.length) {
      setPaused(true)
      setDeleting(true)
    } else if (deleting && displayed.length > 0) {
      timer = setTimeout(() => setDisplayed(target.slice(0, displayed.length - 1)), 28)
    } else if (deleting && displayed.length === 0) {
      timer = setTimeout(() => {
        setDeleting(false)
        setPhraseIdx((i) => (i + 1) % TYPEWRITER_PHRASES.length)
      }, 80)
    }

    return () => clearTimeout(timer)
  }, [displayed, deleting, paused])

  return (
    <span className="hero-typewriter">
      {displayed}
      <span className="hero-typewriter__cursor" aria-hidden="true" />
    </span>
  )
}

/* Floating particles — 40 tiny dots with randomised positions / delays */
function ParticleField() {
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: (i * 2.5 + 3) % 100,
    y: (i * 3.7 + 7) % 100,
    size: 1 + (i % 3),
    delay: (i * 0.23) % 6,
    dur: 4 + (i % 5),
    opacity: 0.15 + (i % 5) * 0.07,
  }))

  return (
    <div className="hero-particles" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="hero-particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  )
}

export function HeroSection({ className }: { className?: string }) {
  return (
    <Section className={['home-hero', 'premium-hero', 'hero-animated-deck', className].filter(Boolean).join(' ')} spacing="spacious">
      {/* Blueprint grid lines */}
      <div aria-hidden="true" className="home-hero__blueprint">
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* Floating particle field */}
      <ParticleField />

      {/* Aurora glow blobs */}
      <div className="hero-aurora" aria-hidden="true">
        <span className="hero-aurora__blob hero-aurora__blob--1" />
        <span className="hero-aurora__blob hero-aurora__blob--2" />
        <span className="hero-aurora__blob hero-aurora__blob--3" />
      </div>

      <Container>
        <div className="premium-hero__layout">
          <div className="premium-hero__content">
            <p className="premium-hero__eyebrow">
              <span className="navbar__badge-dot" />
              <span className="premium-hero__eyebrow-text">✦ AMIRO // PRODUCTION AI &amp; SYSTEMS ENGINEERING</span>
            </p>

            <h1>
              <strong className="text-shimmer">We Build</strong>
              <span className="hero-typewriter-line">
                <TypewriterText />
              </span>
              <span className="hero-h1-sub">That Drive Real Business Growth</span>
            </h1>

            <p className="premium-hero__description">
              Amiro Tech is an enterprise AI engineering partner headquartered in Bangalore. We embed with forward-thinking teams to design, build, and operate autonomous agents, sub-300ms Voice AI, custom copilots, and mission-critical software platforms.
            </p>

            <div className="premium-hero__actions">
              <Button href="/contact?type=ai-solution" size="lg">
                Talk to an AI Architect <span aria-hidden="true">→</span>
              </Button>
              <Button href="/#ai-studio" size="lg" variant="secondary">
                ⚡ Launch Live AI Studio
              </Button>
            </div>

            <ul className="premium-hero__trust" aria-label="Amiro core capabilities">
              <li><span aria-hidden="true">✓</span> Sub-300ms Voice AI</li>
              <li><span aria-hidden="true">✓</span> Zero-Hallucination RAG</li>
              <li><span aria-hidden="true">✓</span> Forward-Deployed Engineers</li>
              <li><span aria-hidden="true">✓</span> 100% Private VPC Silos</li>
            </ul>
          </div>

          {/* Interactive Holographic AI Command Console */}
          <HeroCommandDeck />
        </div>
      </Container>
    </Section>
  )
}
