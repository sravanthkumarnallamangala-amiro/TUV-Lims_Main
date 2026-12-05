import { useState } from 'react'
import { Button, Container, Section } from '../components/common'
import { ServicesHeroVisual } from '../components/visuals'

interface ServiceItem {
  id: string
  number: string
  title: string
  icon: string
  tagline: string
  description: string
  capabilities: string[]
  sla: string
  contactParam: string
}

const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    number: '01',
    title: 'Custom Software & Enterprise Platforms',
    icon: '⌘',
    tagline: 'Platform Engineering',
    description:
      'We engineer mission-critical enterprise applications, SaaS platforms, and operational systems built around your unique organizational workflows.',
    capabilities: [
      'High-throughput SaaS & multi-tenant architectures',
      'Modern React 19, TypeScript & responsive interfaces',
      'Role-based access control (RBAC) & Enterprise SSO',
      'Event-driven microservices with Redis & PostgreSQL',
    ],
    sla: '99.99% Uptime Guarantee',
    contactParam: 'Custom Software',
  },
  {
    id: 'generative-ai',
    number: '02',
    title: 'AI & Generative AI Solutions',
    icon: '✦',
    tagline: 'Intelligence & Multi-Agent Mesh',
    description:
      'Production-grade generative AI, autonomous agent swarms, and enterprise RAG systems that query internal documents with zero public model training.',
    capabilities: [
      'Autonomous multi-agent orchestration & tool calling',
      'Private Enterprise RAG (Retrieval-Augmented Generation)',
      'High-precision document intelligence & OCR extraction',
      'Deterministic safety guardrails & automated PII redaction',
    ],
    sla: '240ms Inference SLA',
    contactParam: 'AI Solution',
  },
  {
    id: 'voice-ai',
    number: '03',
    title: 'Voice AI & Conversational Telephony',
    icon: '◉',
    tagline: 'Real-Time Voice Intelligence',
    description:
      'Ultra-low latency conversational agents for customer support, appointment scheduling, and automated field triage that integrate with existing PBX and CRM systems.',
    capabilities: [
      'Sub-300ms end-to-end voice latency via WebRTC',
      'Direct SIP / PSTN trunking & Twilio / Asterisk bridges',
      'Barge-in detection & adaptive background noise filtering',
      'Real-time CRM record mutations & warm agent handoff',
    ],
    sla: '< 280ms Voice Latency',
    contactParam: 'Voice AI',
  },
  {
    id: 'workflow-automation',
    number: '04',
    title: 'Autonomous Workflow & Business Automation',
    icon: '↯',
    tagline: 'Operations & Process Automation',
    description:
      'Intelligent digital workflows connecting approvals, invoice reconciliation, and ERP system triggers to eliminate repetitive manual work.',
    capabilities: [
      '3-way matching for POs, invoices, and delivery receipts',
      'Multi-level authorization chains & self-healing workflows',
      'Bi-directional synchronization across SAP, Oracle & Salesforce',
      'Complete regulatory audit logging and dispatch tracking',
    ],
    sla: '85% Manual Ops Reduction',
    contactParam: 'Automation',
  },
  {
    id: 'cloud-engineering',
    number: '05',
    title: 'Cloud & Platform Modernization',
    icon: '☁',
    tagline: 'Cloud Infrastructure',
    description:
      'Cloud-native architectures, container orchestration, and platform migrations engineered for zero downtime, low latency, and effortless horizontal scaling.',
    capabilities: [
      'Dedicated AWS & Azure Private VPC deployments',
      'Kubernetes (EKS/GKE) cluster provisioning & GitOps CI/CD',
      'GPU cluster optimization for local LLM serving (vLLM)',
      'Automated disaster recovery & point-in-time database backups',
    ],
    sla: '100% Private VPC Silo',
    contactParam: 'Cloud & Platform Engineering',
  },
  {
    id: 'data-engineering',
    number: '06',
    title: 'Data & Vector API Engineering',
    icon: '⇄',
    tagline: 'Data & Vector Pipelines',
    description:
      'Robust data pipelines, vector databases, and real-time streaming interfaces that turn unstructured business records into instant operational intelligence.',
    capabilities: [
      'Vector indexing with Pinecone, Qdrant & pgvector',
      'Real-time streaming pipelines with Kafka & Redis Streams',
      'Semantic hybrid search engines (dense vector + BM25 keyword)',
      'TLS 1.3 in-flight and AES-256 at-rest enterprise encryption',
    ],
    sla: '< 15ms Vector Query Time',
    contactParam: 'System Integration',
  },
]

const SPOTLIGHT_DATA = [
  {
    id: 'ai-agents',
    tabLabel: '✦ AI & Multi-Agent Systems',
    title: 'Enterprise AI & Autonomous Multi-Agent Swarms',
    description:
      'We build domain-specific AI agents that operate as autonomous digital coworkers. Rather than generic chatbots, our systems execute multi-step workflows, query private databases, and verify facts with deterministic safety guardrails.',
    outcomes: [
      'Zero model training on proprietary enterprise documents',
      'Sub-second context retrieval with hybrid vector search',
      'Deterministic verification prevents hallucination',
      'Deployed inside your private AWS/Azure VPC',
    ],
    flow: [
      { step: '1. Ingestion', desc: 'Secure document parsing & tokenization' },
      { step: '2. Private Vector Store', desc: 'Encrypted embeddings in pgvector/Pinecone' },
      { step: '3. Agent Consensus', desc: 'Multi-agent fact validation & guardrails' },
      { step: '4. Action Execution', desc: 'Sub-second API dispatch to ERP/CRM' },
    ],
    badge: '240ms Inference // 100% Private VPC',
    contactParam: 'AI Solution',
  },
  {
    id: 'voice-ai',
    tabLabel: '◉ Sub-300ms Voice Telephony',
    title: 'Real-Time Conversational Voice AI Platform',
    description:
      'Human conversations happen in under 300 milliseconds. Our low-latency voice pipeline combines streaming speech recognition, fast inference, and neural audio synthesis to hold natural, uninterrupted phone conversations.',
    outcomes: [
      'Seamless WebRTC and SIP telephony integration',
      'Zero awkward pauses with sub-280ms end-to-end response',
      'Automatic call summary & direct CRM note creation',
      'Supports high-volume concurrent calls without degradation',
    ],
    flow: [
      { step: '1. Audio Stream', desc: 'WebRTC voice ingestion (< 30ms)' },
      { step: '2. Streaming STT', desc: 'Real-time Whisper transcription (85ms)' },
      { step: '3. Agent Logic', desc: 'Intent resolution & tool trigger (95ms)' },
      { step: '4. Neural TTS', desc: 'Ultra-fast speech generation (58ms)' },
    ],
    badge: '< 280ms Total Latency // 24/7 Phone Triage',
    contactParam: 'Voice AI',
  },
  {
    id: 'custom-platform',
    tabLabel: '⌘ Custom Software & SaaS',
    title: 'Enterprise SaaS & Internal Platforms',
    description:
      'We design and engineer bespoke software platforms tailored to your core business processes. From customer-facing SaaS to internal operations cockpits, we deliver fast, scalable, and secure systems.',
    outcomes: [
      'Modular React 19 & TypeScript frontend architecture',
      'High-throughput Python/Node.js microservices',
      'Enterprise SSO, RBAC permissions, and comprehensive audit logs',
      'Production-ready MVP delivered in 4 to 6 weeks',
    ],
    flow: [
      { step: '1. Discovery', desc: 'Workflow mapping & architecture blueprint' },
      { step: '2. Rapid Sprint', desc: 'Modular microservice & UI engineering' },
      { step: '3. Security Audit', desc: 'Pen-testing, SSO & RBAC hardening' },
      { step: '4. Production Go-Live', desc: 'Zero-downtime deployment & monitoring' },
    ],
    badge: '99.99% Availability // 4-6 Wks Delivery',
    contactParam: 'Custom Software',
  },
  {
    id: 'automation',
    tabLabel: '↯ Autonomous Workflows',
    title: 'Autonomous Business Process Orchestration',
    description:
      'Eliminate manual operational bottlenecks. We orchestrate automated pipelines that ingest invoices, verify purchase orders against SAP/Oracle ledgers, route approvals, and update stakeholders automatically.',
    outcomes: [
      '85% reduction in repetitive operational hours',
      'Self-healing pipelines with automated exception handling',
      'Direct integration with existing accounting and CRM software',
      'Detailed audit trails for regulatory compliance',
    ],
    flow: [
      { step: '1. PO Ingress', desc: 'AI OCR extracts line items & amounts' },
      { step: '2. 3-Way Verification', desc: 'Cross-checks with ERP ledger' },
      { step: '3. Approval Gate', desc: 'Auto-approves within threshold' },
      { step: '4. Ledger Mutation', desc: 'Updates ERP & dispatches confirmation' },
    ],
    badge: '85% Manual Ops Saved // Error-Free',
    contactParam: 'Automation',
  },
]

const DELIVERY_PHASES = [
  {
    phase: 'Phase 01',
    duration: 'Week 1',
    title: 'Discover & Technical Blueprint',
    description: 'We audit your existing systems, data models, and operational bottlenecks to architect a high-clarity technical roadmap and SLA targets.',
  },
  {
    phase: 'Phase 02',
    duration: 'Weeks 2–3',
    title: 'Private Prototype & Benchmark',
    description: 'We stand up a functional prototype in a secure sandbox, validating latency benchmarks, model accuracy, and workflow integration.',
  },
  {
    phase: 'Phase 03',
    duration: 'Weeks 4–5',
    title: 'Security Hardening & Guardrails',
    description: 'We enforce deterministic safety guardrails, PII masking, RBAC permissions, and end-to-end encryption across all data pathways.',
  },
  {
    phase: 'Phase 04',
    duration: 'Week 6+',
    title: 'Dedicated VPC Launch & Telemetry',
    description: 'We deploy the platform into your dedicated AWS/Azure VPC with continuous telemetry, live alerting, and forward-deployed engineering support.',
  },
]

const ENTERPRISE_GUARANTEES = [
  {
    icon: '🛡️',
    title: '100% Dedicated Infrastructure',
    description: 'All code, models, and data are deployed inside your dedicated AWS or Azure VPC. We enforce zero shared tenancy and customer-managed encryption.',
  },
  {
    icon: '🔒',
    title: 'Zero Public Model Training',
    description: 'Your proprietary business data, customer audio streams, and documents are never used to train public LLMs or stored on shared endpoints.',
  },
  {
    icon: '⚡',
    title: 'Sub-300ms Spoken Latency SLA',
    description: 'Our real-time voice architectures operate under 280ms, eliminating unnatural conversational delays and delivering fluid customer experiences.',
  },
  {
    icon: '👥',
    title: 'Direct Engineer Collaboration',
    description: 'Work directly with dedicated AI architects and systems engineers from our Bangalore hub with zero middle-management bureaucracy.',
  },
]

export function ServicesPage() {
  const [activeSpotlightIdx, setActiveSpotlightIdx] = useState(0)
  const currentSpotlight = SPOTLIGHT_DATA[activeSpotlightIdx]

  return (
    <>
      {/* 1. HERO SECTION */}
      <Section className="services-page-hero services-premium-hero" spacing="spacious">
        <Container>
          <div className="services-premium-hero__layout">
            <div className="services-premium-hero__content">
              <p className="services-premium-hero__eyebrow">
                <span className="navbar__badge-dot" /> SPECIALIZED AI CAPABILITIES • BANGALORE LAB
              </p>

              <h1>
                <strong className="text-shimmer">Software &amp; Production AI Services</strong>
                <span>Engineered for Measurable Scale</span>
              </h1>

              <p className="services-premium-hero__description">
                We design, deploy, and scale custom software applications, autonomous multi-agent pipelines, and sub-300ms conversational voice platforms with dedicated private VPC security.
              </p>

              <div className="services-premium-hero__actions">
                <Button href="/contact?type=consultation" size="lg">
                  Talk to an AI Architect <span aria-hidden="true">→</span>
                </Button>
                <Button href="#service-domains" size="lg" variant="secondary">
                  Explore Capabilities ↓
                </Button>
              </div>

              {/* Clean, Non-Clumsy Trust Strip */}
              <div className="services-hero-trust-strip">
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>100% Dedicated Private VPC</span>
                </div>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>Zero Public Model Training</span>
                </div>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>Sub-300ms Voice Telephony</span>
                </div>
              </div>
            </div>

            {/* Modern Balanced Visualizer */}
            <ServicesHeroVisual />
          </div>
        </Container>
      </Section>

      {/* 2. CORE SERVICE DOMAINS (CLEAN 3x2 GRID) */}
      <Section className="services-clean-section" id="service-domains">
        <Container>
          <header className="services-clean-header">
            <div className="services-clean-header__badge">ENGINEERING DOMAINS</div>
            <h2>Full-Lifecycle Software &amp; AI Capabilities</h2>
            <p>From initial architecture to production operations, we deliver dependable software and intelligent agent platforms built to scale.</p>
          </header>

          <div className="services-cards-grid">
            {CORE_SERVICES.map((srv) => (
              <article className="services-clean-card border-beam" key={srv.id}>
                <div className="services-clean-card__top">
                  <span className="services-clean-card__icon">{srv.icon}</span>
                  <span className="services-clean-card__number">{srv.number}</span>
                </div>

                <span className="services-clean-card__tagline">{srv.tagline}</span>
                <h3>{srv.title}</h3>
                <p>{srv.description}</p>

                <ul className="services-clean-card__list">
                  {srv.capabilities.map((item) => (
                    <li key={item}>
                      <span className="services-check-mark">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="services-clean-card__footer">
                  <span className="services-clean-card__sla">{srv.sla}</span>
                  <a
                    href={`/contact?type=service&service=${encodeURIComponent(srv.contactParam)}`}
                    className="services-clean-card__link"
                  >
                    Discuss capability <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. INTERACTIVE ARCHITECTURE SPOTLIGHT (HIGH CLARITY) */}
      <Section className="services-spotlight-section" tone="soft">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">SYSTEM ARCHITECTURE</div>
            <h2>Interactive Engineering Spotlight</h2>
            <p>Select a core capability to review its production architecture, workflow flow, and enterprise security guarantees.</p>
          </header>

          {/* Spotlight Tab Controls */}
          <div className="services-spotlight-tabs">
            {SPOTLIGHT_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`services-spotlight-tab ${activeSpotlightIdx === idx ? 'services-spotlight-tab--active' : ''}`}
                onClick={() => setActiveSpotlightIdx(idx)}
              >
                {item.tabLabel}
              </button>
            ))}
          </div>

          {/* Spotlight Detail Card */}
          <div className="services-spotlight-panel">
            <div className="services-spotlight-panel__left">
              <span className="services-spotlight-badge">{currentSpotlight.badge}</span>
              <h3>{currentSpotlight.title}</h3>
              <p>{currentSpotlight.description}</p>

              <div className="services-spotlight-outcomes">
                <h4>ENTERPRISE DELIVERABLES:</h4>
                <ul>
                  {currentSpotlight.outcomes.map((out) => (
                    <li key={out}>
                      <span className="services-check-mark">✓</span>
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                href={`/contact?type=consultation&domain=${encodeURIComponent(currentSpotlight.contactParam)}`}
                size="md"
              >
                Schedule Architecture Review for this Domain →
              </Button>
            </div>

            {/* Visual Workflow Flow */}
            <div className="services-spotlight-panel__right">
              <div className="services-flow-header">
                <strong>PRODUCTION EXECUTION PIPELINE</strong>
                <span>Sub-Second Telemetry</span>
              </div>
              <div className="services-flow-steps">
                {currentSpotlight.flow.map((st, i) => (
                  <div className="services-flow-step" key={st.step}>
                    <div className="services-flow-step__indicator">
                      <span>{i + 1}</span>
                      {i < currentSpotlight.flow.length - 1 && <i className="services-flow-step__connector" />}
                    </div>
                    <div className="services-flow-step__content">
                      <strong>{st.step}</strong>
                      <p>{st.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. DISCIPLINED 4-PHASE DELIVERY FRAMEWORK */}
      <Section className="services-delivery-section">
        <Container>
          <header className="services-clean-header">
            <div className="services-clean-header__badge">DELIVERY METHODOLOGY</div>
            <h2>Disciplined 4-Phase Delivery Framework</h2>
            <p>From initial discovery to enterprise VPC go-live, our delivery path ensures alignment, security, and measurable outcomes at every stage.</p>
          </header>

          <div className="services-roadmap-grid">
            {DELIVERY_PHASES.map((ph) => (
              <div className="services-roadmap-card border-beam" key={ph.phase}>
                <div className="services-roadmap-card__top">
                  <span className="services-roadmap-card__phase">{ph.phase}</span>
                  <span className="services-roadmap-card__duration">{ph.duration}</span>
                </div>
                <h4>{ph.title}</h4>
                <p>{ph.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. ENTERPRISE GUARANTEES (CLEAN BENTO) */}
      <Section className="services-guarantees-section" tone="soft">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">ENTERPRISE STANDARDS</div>
            <h2>Built Around Security &amp; Measurable SLAs</h2>
            <p>We believe engineering choices only matter when they protect enterprise data and deliver undeniable business progress.</p>
          </header>

          <div className="services-guarantees-grid">
            {ENTERPRISE_GUARANTEES.map((g) => (
              <div className="services-guarantee-card" key={g.title}>
                <span className="services-guarantee-card__icon">{g.icon}</span>
                <h4>{g.title}</h4>
                <p>{g.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. FINAL CALL TO ACTION */}
      <Section className="services-final-cta">
        <Container>
          <div className="services-final-cta__panel">
            <div className="services-final-cta__content">
              <p>Start a Conversation</p>
              <h2>
                <span>Have a Business Challenge?</span>
                <span>Let&apos;s Architect the Right Solution.</span>
              </h2>
              <p className="services-final-cta__description">
                Our AI architects in Bangalore will evaluate your technical requirements and draft a clear implementation roadmap covering model selection, latency SLAs, and private cloud deployment.
              </p>
            </div>
            <div className="services-final-cta__actions">
              <Button href="/contact?type=consultation" size="lg">
                Book a Strategy Call <span>→</span>
              </Button>
              <Button href="/products" size="lg" variant="secondary">
                Explore Pre-Built Products
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
