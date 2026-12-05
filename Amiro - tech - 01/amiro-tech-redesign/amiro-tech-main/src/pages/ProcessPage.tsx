import { useState } from 'react'
import { Icon, type IconName } from '../components/brand/Icon'
import { Button, Container, Section, SectionHeader } from '../components/common'
import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'

type ProcessPhase = {
  num: string
  title: string
  icon: IconName
  duration: string
  focus: string
  description: string
  deliverables: string[]
  clientGate: string
}

const phases: ProcessPhase[] = [
  {
    num: '01',
    title: 'Discovery & Requirements',
    icon: 'search',
    duration: '1 – 2 Weeks',
    focus: 'De-risking the project before writing a single line of code.',
    description:
      'We conduct structured discovery sessions to understand your daily workflows, existing spreadsheets or legacy systems, user roles, security requirements, and clear success criteria.',
    deliverables: [
      'Comprehensive Solution Specification Document',
      'High-Level Architecture & Technical Feasibility Report',
      'Sprint Roadmap, Milestones & Fixed-Scope Timeline',
      'Defined Business Outcomes & ROI Benchmarks',
    ],
    clientGate: 'Scope & Architecture Sign-Off before build phase starts.',
  },
  {
    num: '02',
    title: 'Architecture & UI/UX Design',
    icon: 'layers',
    duration: '1 – 2 Weeks',
    focus: 'Crafting the blueprint for speed, usability, and scale.',
    description:
      'Our team crafts interactive Figma UI/UX prototypes and designs the complete database schemas, OpenAPI contracts, and AI/cloud orchestration pipeline.',
    deliverables: [
      'Interactive, Clickable High-Fidelity UI Prototypes',
      'Relational Database Schema & Entity Relationship Diagram',
      'REST API Contracts & Data Flow Specifications',
      'Cloud Infrastructure Topology (Azure / AWS / Hybrid)',
    ],
    clientGate: 'Design & Workflow Walkthrough Review with your key stakeholders.',
  },
  {
    num: '03',
    title: 'Agile Sprint Engineering',
    icon: 'code',
    duration: '4 – 8 Weeks',
    focus: 'Building production-grade software with rapid feedback loops.',
    description:
      'We work in focused 2-week agile sprints. You receive private access to a live staging environment and participate in bi-weekly demos to verify progress in real time.',
    deliverables: [
      'Clean, maintainable React 19 & Python/FastAPI codebase',
      'Automated CI/CD deployment pipelines to secure staging environment',
      'Unit, integration, and end-to-end automated test suites',
      'Bi-weekly live video demos & sprint progress reports',
    ],
    clientGate: 'Bi-Weekly Sprint Demo Checkpoint with direct developer feedback.',
  },
  {
    num: '04',
    title: 'QA, Security & UAT',
    icon: 'shield',
    duration: '1 – 2 Weeks',
    focus: 'Validating robustness, data integrity, and compliance.',
    description:
      'We subject the system to rigorous functional testing, cross-browser validation, edge-case simulations, role permission checks, and user acceptance testing (UAT).',
    deliverables: [
      'Full QA Test Matrix & Execution Sign-Off',
      'Security Hardening & OWASP Compliance Verification',
      'Administrator & User Onboarding Guides',
      'Staff Training Session & Video Walkthrough Recordings',
    ],
    clientGate: 'Formal User Acceptance Testing (UAT) Sign-Off.',
  },
  {
    num: '05',
    title: 'Deployment & SLA Evolution',
    icon: 'rocket',
    duration: 'Go-Live + Ongoing',
    focus: 'Flawless production launch and reliable long-term partnership.',
    description:
      'We manage production deployment, DNS setup, automated backup verification, and telemetry monitoring, backed by our 60-day post-launch warranty.',
    deliverables: [
      '100% Codebase & IP Handover with documentation',
      'Production Go-Live on your own cloud infrastructure',
      '60-Day Post-Launch Warranty for immediate bug fixes',
      'Optional ongoing SLA support, feature enhancements & monitoring',
    ],
    clientGate: 'Successful Production Go-Live & Verification.',
  },
]

const guarantees = [
  {
    icon: 'shield',
    title: '100% Code & IP Ownership',
    desc: 'You own every line of code, design asset, and database schema from day one. Zero proprietary vendor lock-in.',
  },
  {
    icon: 'users',
    title: 'Direct Senior Architect Access',
    desc: 'You collaborate directly with senior software architects and engineers who actually build your product—not account managers.',
  },
  {
    icon: 'clock',
    title: 'Fixed Timelines & Bi-Weekly Demos',
    desc: 'No black-box delivery. You see working software every 14 days on a private staging link with clear milestones.',
  },
  {
    icon: 'heart',
    title: '60-Day Post-Launch Warranty',
    desc: 'Every custom solution includes 60 days of complimentary post-launch support and stabilization to ensure complete adoption.',
  },
]

export function ProcessPage() {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0)
  const activePhase = phases[activePhaseIndex]

  return (
    <>
      <PageHero
        actions={
          <>
            <Button href="/contact?type=consultation" size="lg">
              Start discovery call <Icon name="arrow" />
            </Button>
            <Button href="/case-studies" size="lg" variant="secondary">
              See delivered projects
            </Button>
          </>
        }
        description="We eliminate ambiguity through a disciplined, 5-phase delivery model designed to turn business goals into high-performance, maintainable software and AI systems."
        eyebrow="Delivery Model"
        extra={
          <ul className="hero__trust">
            <li><Icon name="check" /> Transparent Sprints</li>
            <li><Icon name="check" /> 100% IP Ownership</li>
            <li><Icon name="check" /> 60-Day Warranty</li>
          </ul>
        }
        title={
          <>
            A transparent engineering process <span>built for business certainty</span>
          </>
        }
      />

      {/* Interactive 5-Phase Inspector */}
      <Section tone="soft">
        <Container>
          <SectionHeader
            align="center"
            description="Click any phase below to explore its specific milestones, deliverables, client review gates, and engineering cadence."
            eyebrow="Phase-by-Phase Execution"
            title="Interactive project delivery roadmap"
          />

          <div className="phase-selector reveal" role="tablist" aria-label="Delivery phase selector">
            {phases.map((phase, idx) => (
              <button
                key={phase.num}
                type="button"
                role="tab"
                aria-selected={activePhaseIndex === idx}
                className={['phase-btn', activePhaseIndex === idx ? 'phase-btn--active' : ''].filter(Boolean).join(' ')}
                onClick={() => setActivePhaseIndex(idx)}
              >
                <span className="phase-btn__num">{phase.num}</span>
                <span className="phase-btn__title">{phase.title}</span>
              </button>
            ))}
          </div>

          <div className="phase-detail-card reveal" role="tabpanel">
            <div className="phase-detail-grid">
              <div>
                <p className="eyebrow" style={{ marginBottom: '0.4rem' }}>
                  Phase {activePhase.num} · {activePhase.focus}
                </p>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{activePhase.title}</h2>
                <p className="lead" style={{ marginTop: '0.5rem', marginBottom: '1.25rem' }}>
                  {activePhase.description}
                </p>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 750, marginBottom: '0.75rem' }}>
                  Key Deliverables
                </h3>
                <ul className="phase-checklist">
                  {activePhase.deliverables.map((item) => (
                    <li key={item}>
                      <Icon name="check" /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
                <div className="phase-meta-box">
                  <div>
                    <dt>Typical Duration</dt>
                    <dd>{activePhase.duration}</dd>
                  </div>
                  <div>
                    <dt>Client Checkpoint</dt>
                    <dd style={{ color: 'var(--blue-700)', textAlign: 'right' }}>{activePhase.clientGate}</dd>
                  </div>
                  <div>
                    <dt>Codebase Status</dt>
                    <dd>Private Git Repo</dd>
                  </div>
                </div>

                <div
                  style={{
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-lg)',
                    background: 'var(--grad-ink)',
                    color: '#fff',
                    display: 'grid',
                    gap: '0.5rem',
                  }}
                >
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--amber-400)' }}>
                    <Icon name="shield" /> Amiro Tech Quality Guarantee
                  </strong>
                  <p style={{ fontSize: '0.88rem', color: '#c5d0ea', margin: 0 }}>
                    Every milestone is subject to code reviews, automated linting, and formal sign-off before advancing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Engineering Commitments & Guarantees */}
      <Section>
        <Container>
          <SectionHeader
            description="Our contracts, workflows, and culture are structured to protect your business interests and ensure smooth, predictable outcomes."
            eyebrow="Our Commitments"
            title="The standards we bring to every engagement"
          />

          <div className="card-grid card-grid--2">
            {guarantees.map((item) => (
              <article className="info-card reveal" key={item.title}>
                <span className="icon-tile icon-tile--soft">
                  <Icon name={item.icon as IconName} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        description="Tell us about your project goals. We'll outline a tailored phase-by-phase delivery plan and architecture recommendation within 24 hours."
        primary={{ href: '/contact?type=consultation', label: 'Book a discovery call' }}
        title="Ready to build with certainty and disciplined execution?"
      />
    </>
  )
}
