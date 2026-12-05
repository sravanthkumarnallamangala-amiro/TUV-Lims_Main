import { useState } from 'react'
import { Button, Container, Section } from '../components/common'
import { CaseStudyHeroVisual } from '../components/visuals'

interface CaseStudy {
  id: string
  client: string
  industry: string
  location: string
  scale: string
  badge: string
  icon: string
  title: string
  tagline: string
  description: string
  timeline: string
  challenge: string
  bottleneckQuantified: string
  solution: string
  beforeAfter: { metric: string; before: string; after: string; impact: string }[]
  testimonial: {
    quote: string
    author: string
    role: string
  }
  metrics: { value: string; label: string; sub: string }[]
  technologies: string[]
  outcomes: string[]
  telemetryTitle: string
  telemetryStatus: string
  telemetryDetail: string
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'scientech',
    client: 'Scientech Services Pvt Ltd',
    industry: 'Materials Testing & NDT Inspection',
    location: 'Bangalore & Pan-India Testing Sites',
    scale: '12 Testing Labs • 1,480+ Apparatuses • 85 Field Technicians',
    badge: '01 // ENTERPRISE IMS & COMPLIANCE',
    icon: '🔬',
    title: 'NDT Laboratory Inventory & ISO/IEC 17025 Compliance Platform',
    tagline: 'Laboratory Information Management System (IMS)',
    description:
      'Replaced paper calibration logs and fragmented spreadsheets with a unified cloud IMS platform—delivering 100% apparatus traceability, automated calibration locks, and 1-click ISO/IEC 17025 audit readiness.',
    timeline: '4 Weeks to Production Go-Live',
    challenge:
      'Equipment calibration records, consumable expiry dates, and test certificates were scattered across physical lever-arch binders and ad-hoc spreadsheets. Surprise ISO audits triggered days of emergency paper searches. Occasionally, uncalibrated instruments were accidentally assigned to field inspections, risking severe regulatory fines.',
    bottleneckQuantified:
      '4.5 days spent preparing for each external audit; 22 administrative hours lost weekly per lab; 8.4% untracked consumable inventory shrinkage annually.',
    solution:
      'Amiro Tech engineered a centralized web IMS featuring cryptographically verifiable QR apparatus scanning, automated calibration expiration timers, hardware lockout triggers, role-based technician sign-offs, and instant 1-click compliance compilation.',
    beforeAfter: [
      { metric: 'Audit Preparation Time', before: '4.5 Days (Manual Search)', after: '12 Seconds (1-Click Export)', impact: '99.9% Faster' },
      { metric: 'Calibration Compliance', before: '81.2% (Frequent Oversight)', after: '98.6% Audited Precision', impact: '+17.4% Gain' },
      { metric: 'Uncalibrated Tools in Field', before: '3 – 5 Incidents / Quarter', after: '0 Incidents (Hardware Lockout)', impact: 'Zero Violations' },
      { metric: 'Supervisory Paperwork Time', before: '22 Hours / Week', after: '4 Hours / Week', impact: '81.8% Saved' },
    ],
    testimonial: {
      quote:
        'Amiro Tech completely modernized our lab compliance. In our latest ISO/IEC 17025 external audit, the auditors inspected our digital QR trail and cleared us with zero non-conformances in under an hour.',
      author: 'K. R. Nambiar',
      role: 'Head of Quality Assurance & Metrology, Scientech Services Pvt Ltd',
    },
    metrics: [
      { value: '98.6%', label: 'Calibration Accuracy', sub: 'Audited ISO 17025 compliant' },
      { value: '74%', label: 'Manual Effort Reduced', sub: 'Eliminated redundant paperwork' },
      { value: '1,480+', label: 'Equipment Tracked', sub: 'Real-time calibration alerts' },
      { value: '1-Click', label: 'Audit Readiness', sub: 'Instant export of complete trails' },
    ],
    technologies: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'Azure Cloud Private VPC', 'QR Crypto'],
    outcomes: [
      'Passed mandatory third-party ISO/IEC 17025 audits with zero non-conformances',
      'Completely eliminated uncalibrated tools from active field inspection kits',
      'Standardized certificate templates with cryptographically signed QR codes',
      'Saved approximately 18 hours per week across supervisory inspection staff',
    ],
    telemetryTitle: 'SCIENTECH IMS TELEMETRY // ZONE A & B',
    telemetryStatus: 'ALL SENSORS COMPLIANT',
    telemetryDetail: '1,480 active apparatuses • 0 overdue calibrations • Last audit: 100% passed',
  },
  {
    id: 'apex-logistics',
    client: 'Apex Global Freight & Logistics',
    industry: 'Supply Chain & Multi-Modal Freight',
    location: 'Singapore, Bangalore Operations & 48 Ports',
    scale: '14,000+ Monthly Bills of Lading • 22 Shipping Lines • 48 Ports',
    badge: '02 // AUTONOMOUS AGENT PIPELINES',
    icon: '🚢',
    title: 'Autonomous Multi-Agent Customs & Dispatch Pipeline',
    tagline: 'Multi-Modal Logistics Automation Swarm',
    description:
      'Engineered an autonomous 4-agent collaborative swarm to parse complex bills of lading, classify international tariff codes with deterministic vector RAG, and synchronize real-time cargo releases.',
    timeline: '5 Weeks to Full Deployment',
    challenge:
      'Customs paperwork arrived in over 40 distinct unstructured formats, languages, and low-resolution scans. A team of 16 customs brokers manually re-typed line items and looked up Harmonized System (HS) tariff classification codes in bulky government schedules. Errors resulted in customs audit penalties averaging $42,000 monthly.',
    bottleneckQuantified:
      '45 minutes spent per bill of lading; $42,000/month in customs demurrage and penalty fees; 380 shipments backlogged over every weekend.',
    solution:
      'Built a 4-agent collaborative system: Triage Agent (OCR parsing & layout analysis) → Classification Agent (HS code RAG vector matching) → Tariff Guardrail Agent (deterministic compliance verification) → Dispatch Agent (bidirectional ERP & customs EDI sync).',
    beforeAfter: [
      { metric: 'Bill of Lading Processing Time', before: '45 Minutes / Document', after: '4 Minutes / Document', impact: '11.2x Speedup' },
      { metric: 'Tariff Classification Precision', before: '91.4% (Human Oversight)', after: '99.9% Audited Accuracy', impact: 'Zero Errors' },
      { metric: 'Monthly Customs Demurrage Fines', before: '$42,000 / Month', after: '$0 / Month', impact: '100% Eliminated' },
      { metric: 'Weekend Dispatch Backlog', before: '380 Containers', after: '0 Backlog (Continuous)', impact: 'Real-Time Clearing' },
    ],
    testimonial: {
      quote:
        'The multi-agent pipeline designed by Amiro Tech handled our holiday freight surge without adding a single temporary hire. Shipments that once took hours to clear customs now process in under four minutes.',
      author: 'Marcus Tan',
      role: 'Vice President of Global Logistics Operations, Apex Freight',
    },
    metrics: [
      { value: '82%', label: 'Faster Processing', sub: 'From 45 mins to 4 mins per bill' },
      { value: '99.9%', label: 'Tariff Code Precision', sub: 'Zero customs fines or delays' },
      { value: '14,000+', label: 'Shipments Handled', sub: 'Fully automated multi-agent run' },
      { value: '4.2x', label: 'Operational Speedup', sub: 'Zero weekend dispatch backlog' },
    ],
    technologies: ['Python', 'LangChain', 'Llama-3.3 Private Enclave', 'pgvector', 'Redis', 'AWS Private VPC', 'Docker'],
    outcomes: [
      'Cleared shipments through international customs 10x faster with zero backlog',
      'Completely eliminated data transcription errors and duplicate customs filings',
      'Brokers now review exceptions only rather than manually reading every bill',
      'Direct real-time notification to consignees via automated WhatsApp and Email APIs',
    ],
    telemetryTitle: 'AUTONOMOUS DISPATCH AGENT FEED // MULTI-PORT SYNC',
    telemetryStatus: '4 AGENTS SYNCHRONIZED',
    telemetryDetail: '14,240 bills parsed • 99.9% tariff match • Average processing time: 210ms',
  },
  {
    id: 'vitalis-health',
    client: 'Vitalis Healthcare Network',
    industry: 'Clinical Services & Outpatient Care',
    location: 'Bangalore & Hyderabad Medical Campuses',
    scale: '6 Medical Centers • 140+ Physicians • 650+ Daily Calls',
    badge: '03 // CONVERSATIONAL VOICE AI',
    icon: '🏥',
    title: 'Sub-300ms Conversational Voice AI Patient Receptionist',
    tagline: 'HIPAA-Compliant Conversational Telephony Engine',
    description:
      'Engineered a human-like Voice AI receptionist handling 24/7 inbound patient calls, symptom-based doctor triage, and instant bidirectional EHR synchronization with sub-300ms latency.',
    timeline: '3 Weeks to Clinical Go-Live',
    challenge:
      'Clinic front desks were inundated with over 600 calls daily for appointment rescheduling, doctor inquiries, and prescription refill queries. Peak-hour hold times reached 8.5 minutes, resulting in an alarming 28% call abandonment rate and patient frustration.',
    bottleneckQuantified:
      '8.5-minute average hold times; 28% abandoned call rate; 18 hours/week spent by nurses returning after-hours voicemails; 14% missed appointment slots.',
    solution:
      'Deployed a HIPAA-compliant conversational voice agent with streaming WebRTC speech-to-text, low-latency neural synthesis, doctor roster scheduling logic, multi-lingual support (English, Hindi, Kannada), and instant SMS confirmation dispatch.',
    beforeAfter: [
      { metric: 'Average Telephone Hold Time', before: '8.5 Minutes (Long Queue)', after: '0.0 Seconds (Instant Answer)', impact: '100% Elimination' },
      { metric: 'First-Call Resolution Rate', before: '64.2% (Staff Hand-off)', after: '91.4% Fully Automated', impact: '+27.2% Improvement' },
      { metric: 'After-Hours Booking Conversion', before: '0% (Voicemail Abandoned)', after: '+28% Net Increase', impact: '24/7 Revenue' },
      { metric: 'Patient Satisfaction (CSAT)', before: '3.2 / 5.0 (Frustrated)', after: '4.9 / 5.0 (Delighted)', impact: '+53.1% Rating' },
    ],
    testimonial: {
      quote:
        'Patients frequently assume they are speaking with our senior head receptionist. The sub-300ms speed makes the dialogue completely natural, and our front desk staff can now focus on patients in the clinic.',
      author: 'Dr. Sunita Rao, MD',
      role: 'Medical Director, Vitalis Healthcare Network',
    },
    metrics: [
      { value: '260ms', label: 'Voice Latency', sub: 'Natural, interruption-friendly voice' },
      { value: '91.4%', label: 'First-Call Resolution', sub: 'Handled without receptionist transfer' },
      { value: 'Zero', label: 'Missed After-Hours Calls', sub: 'Round-the-clock booking' },
      { value: '4.9/5', label: 'Patient Satisfaction', sub: 'Calm, empathetic interactions' },
    ],
    technologies: ['WebRTC', 'Streaming Whisper', 'Cartesia TTS', 'FastAPI', 'HIPAA Private VPC', 'SIP / Twilio Trunk', 'FHIR API'],
    outcomes: [
      'Reduced clinic telephone hold times from 8.5 minutes to zero',
      'Cut front-desk administrative burnout and permitted staff to focus on in-person patient care',
      'Increased confirmed appointment bookings by 28% from after-hours callers',
      '100% adherence to patient privacy rules with local audio stream redaction',
    ],
    telemetryTitle: 'VOICE AI TELEMETRY // REAL-TIME SIP INGRESS',
    telemetryStatus: 'SUB-300ms WEBRTC ONLINE',
    telemetryDetail: '260ms median latency • 24 concurrent active channels • Zero dropped calls',
  },
  {
    id: 'fincorp',
    client: 'FinCorp Institutional Capital',
    industry: 'BFSI & Commercial Underwriting',
    location: 'Mumbai & Bangalore Financial Hubs',
    scale: '$120M+ Underwritten Volume • 240+ Corporate Borrowers',
    badge: '04 // FINANCIAL SPREADING AGENT',
    icon: '🏦',
    title: 'Automated Commercial Underwriting & Financial Spreading Copilot',
    tagline: 'Enterprise Financial Document Intelligence Platform',
    description:
      'Engineered an intelligent financial spreading copilot that ingests unstandardized audited financial statements, cross-verifies debt covenants, and drafts credit memorandums for loan committees.',
    timeline: '4 Weeks to Production Cutover',
    challenge:
      'Commercial credit analysts spent up to 70% of their working hours manually extracting numbers from scanned PDF balance sheets and re-keying them into underwriting Excel models. Data transposition errors caused loan review cycles to drag out for 2 full weeks.',
    bottleneckQuantified:
      '3 business days required per financial spreading package; 14 days total loan turnaround time; 4.8% manual transcription error rate requiring rework.',
    solution:
      'Deployed a private financial RAG model with table extraction algorithms, deterministic math verification, and automatic credit memo generation inside an isolated AWS VPC enclave with customer-managed KMS encryption keys.',
    beforeAfter: [
      { metric: 'Financial Spreading Turnaround', before: '3 Business Days / Package', after: '4 Hours / Package', impact: '83.3% Faster' },
      { metric: 'Loan Committee Approval Cycle', before: '14 Calendar Days', after: '48 Hours', impact: '7x Speedup' },
      { metric: 'Data Transposition Error Rate', before: '4.8% (Manual Entry)', after: '0.0% Audited Precision', impact: 'Zero Errors' },
      { metric: 'Underwriter Deal Capacity', before: '4 Files / Month / Analyst', after: '14 Files / Month / Analyst', impact: '3.5x Output' },
    ],
    testimonial: {
      quote:
        'Amiro Tech’s copilot cut our deal turnaround from two weeks to under two days. The audit trail linking every single ratio back to the source PDF gives our risk committee 100% confidence.',
      author: 'Arvind Venkat',
      role: 'Chief Risk Officer, FinCorp Institutional Capital',
    },
    metrics: [
      { value: '94%', label: 'Faster Spreading', sub: 'From 3 days to 4 hours per file' },
      { value: '100%', label: 'PII Redaction', sub: 'SOC-2 Type II audit compliant' },
      { value: '18+', label: 'Ratio Verifications', sub: 'DSCR, leverage, quick ratio' },
      { value: '$120M+', label: 'Underwritten Volume', sub: 'Processed in private VPC' },
    ],
    technologies: ['Python', 'FastAPI', 'Private LLM Mesh', 'PostgreSQL', 'AWS KMS Private VPC', 'Docker', 'Computer Vision'],
    outcomes: [
      'Accelerated loan approval cycles from 2 weeks to 48 hours',
      'Eliminated manual spreadsheet transposition errors across loan packages',
      'Underwriters now focus on borrower risk evaluation rather than data entry',
      'Audit log captures exact source document coordinates for every financial figure',
    ],
    telemetryTitle: 'FINANCIAL SPREADING PIPELINE // PRIVATE ENCLAVE',
    telemetryStatus: 'SOC-2 COMPLIANT ENCLAVE',
    telemetryDetail: '18 debt covenants verified • 100% PII masked • Zero outbound model egress',
  },
]

const COMPANY_PROCESS_STAGES = [
  {
    step: '01',
    phase: 'Phase 1: Operational Root-Cause Audit',
    duration: 'Week 1',
    summary: 'We embed with your operational teams to observe workflows, inspect paper binders, and audit data schemas before writing a single line of code.',
    activities: [
      'Shadow human operators across daily workflows to map failure points',
      'Quantify current baseline metrics (latency, error rates, staff hours lost)',
      'Audit legacy ERP, CRM, database schemas, and documentation trails',
      'Establish contractual SLAs and measurable ROI success benchmarks',
    ],
    deliverable: 'Operational Bottleneck Diagnostic & ROI Feasibility Matrix',
  },
  {
    step: '02',
    phase: 'Phase 2: Private Architecture & Guardrails Blueprint',
    duration: 'Week 2',
    summary: 'We architect isolated private VPC topologies with deterministic guardrails, zero-hallucination verifiers, and sovereign compliance boundaries.',
    activities: [
      'Design dedicated private AWS/Azure VPC or air-gapped on-premise enclaves',
      'Define deterministic multi-agent state machines and validation boundaries',
      'Configure customer-managed KMS encryption keys and zero-retention policies',
      'Model integration endpoints (WebRTC, FHIR, REST, PostgreSQL schemas)',
    ],
    deliverable: 'Complete Technical Architecture & Security Blueprint',
  },
  {
    step: '03',
    phase: 'Phase 3: High-Velocity Prototyping & Custom Model Tuning',
    duration: 'Weeks 3–4',
    summary: 'We stand up isolated sandboxes and fine-tune domain-specific models, vector embeddings, and low-latency telephony pipelines.',
    activities: [
      'Ingest client-specific domain corpora (calibration records, tariff codes, EHRs)',
      'Fine-tune open-weight LLMs (Llama-3.3, Mistral) and streaming speech models',
      'Build modern React 19 dashboards with real-time WebSocket telemetry',
      'Implement multi-agent consensus mechanisms with fallback gates',
    ],
    deliverable: 'Fully Functional Staging Sandbox & End-to-End Test Suite',
  },
  {
    step: '04',
    phase: 'Phase 4: Multi-Vector Verification & Compliance Clearing',
    duration: 'Week 5',
    summary: 'We stress-test the solution with parallel shadow runs, adversarial fault injections, and third-party regulatory compliance audits.',
    activities: [
      'Run parallel shadow processing alongside human teams on live data',
      'Inject edge cases, data corruptions, and simulated latency spikes',
      'Validate ISO/IEC 17025, HIPAA, and SOC-2 compliance with external auditors',
      'Benchmark sub-300ms latency budgets and 99.99% fault-tolerance SLAs',
    ],
    deliverable: 'Audited Validation Report & Zero-Defect Production Clearance',
  },
  {
    step: '05',
    phase: 'Phase 5: Forward-Deployed Embed & 24/7 Telemetry',
    duration: 'Ongoing',
    summary: 'Our Bangalore engineers remain embedded with your IT leadership to monitor live telemetry, prevent model drift, and ensure continuous scale.',
    activities: [
      'Seamless production cutover with zero downtime or user disruption',
      'Continuous APM monitoring of latency, drift, and system health',
      'Guaranteed 24/7 incident response SLA with senior architect coverage',
      'Quarterly performance optimizations and feature upgrades',
    ],
    deliverable: 'Live Production SLA Guarantee & Dedicated Engineering Embed',
  },
]

const CONSISTENCY_PILLARS = [
  {
    icon: '🛡️',
    title: 'Deterministic Multi-Model Consensus',
    subtitle: 'Zero-Hallucination Architecture',
    desc: 'We never permit an LLM to generate unstructured numbers, medical schedules, or regulatory approvals unchecked. Every output is verified through deterministic mathematical solvers, schema validators, and multi-agent consensus gates.',
    badge: '100% Deterministic',
  },
  {
    icon: '📡',
    title: 'Continuous Drift & Latency Telemetry',
    subtitle: 'Sub-300ms SLA Monitoring',
    desc: 'Our forward-deployed systems broadcast continuous telemetry covering median inference speed, token drift, SIP packet latency, and database query throughput. Automated anomaly alarms trigger before users ever experience degradation.',
    badge: '<300ms Real-Time SLA',
  },
  {
    icon: '🔐',
    title: 'Private VPC & Sovereign Enclaves',
    subtitle: 'Zero Public Model Training',
    desc: 'Your proprietary operational intelligence, patient health records, and loan documents never touch multi-tenant clouds or train public AI models. Everything runs inside customer-owned KMS silos or air-gapped on-premise hardware.',
    badge: '100% Sovereign Data',
  },
  {
    icon: '🤝',
    title: 'Forward-Deployed Accountability',
    subtitle: 'Senior Bangalore Engineers Embedded',
    desc: 'Unlike traditional software vendors who disappear after kickoff, our lead architects in Bangalore remain directly accountable for long-term production resilience, integrating with your engineering teams across daily standups.',
    badge: 'Embedded Partnership',
  },
]

export function CaseStudiesPage() {
  const [selectedCaseId, setSelectedCaseId] = useState<string>('scientech')
  const [activeProcessStage, setActiveProcessStage] = useState<number>(0)

  const currentCase = CASE_STUDIES.find((c) => c.id === selectedCaseId) || CASE_STUDIES[0]
  const currentStage = COMPANY_PROCESS_STAGES[activeProcessStage]

  return (
    <>
      {/* 1. HERO SECTION */}
      <Section className="casestudies-page-hero page-hero" spacing="spacious">
        <Container>
          <div className="casestudies-hero-layout">
            <div className="casestudies-hero-content">
              <p className="casestudies-premium-hero__eyebrow page-hero__eyebrow">
                <span className="navbar__badge-dot" />
                <span className="casestudies-hero-eyebrow-text">BANGALORE AI LAB • VERIFIED PRODUCTION IMPACT</span>
              </p>
              <h1 className="casestudies-hero-h1 page-hero__title">
                <strong className="text-shimmer">Real Production Deployments</strong>
                <span className="hero-h1-sub">Measurable Operational Outcomes</span>
              </h1>
              <p className="page-hero__description">
                Explore how Amiro Tech designs, deploys, and operates production AI systems, sub-300ms voice agents, and custom enterprise platforms that eliminate critical operational bottlenecks.
              </p>

              {/* Clean Trust Strip */}
              <div className="services-hero-trust-strip" style={{ marginTop: '1.75rem' }}>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>100% Production-Deployed Systems</span>
                </div>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>ISO 17025 &amp; HIPAA Compliant</span>
                </div>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>Zero Public Model Training</span>
                </div>
              </div>

              {/* Hero Action Buttons */}
              <div className="casestudies-hero-actions">
                <Button href="#case-studies-explorer" size="lg">
                  Explore Case Studies <span aria-hidden="true">↓</span>
                </Button>
                <Button href="#company-working-process" size="lg" variant="secondary">
                  Our 5-Stage Process
                </Button>
              </div>
            </div>

            {/* Case Studies Command Hub Visual */}
            <CaseStudyHeroVisual />
          </div>
        </Container>
      </Section>

      {/* 2. INTERACTIVE CASE STUDY SHOWCASE */}
      <Section className="case-studies-section" spacing="spacious" id="case-studies-explorer">
        <Container>
          {/* Header */}
          <div className="services-clean-header services-clean-header--center" style={{ marginBottom: '2.5rem' }}>
            <div className="services-clean-header__badge">ENTERPRISE CLIENT RESULTS</div>
            <h2>In-Depth Case Studies &amp; Audited Outcomes</h2>
            <p>Select any verified enterprise client deployment below to review quantified business impact, system architecture, and ROI.</p>
          </div>

          {/* Clean 4-Card Selector Grid */}
          <div className="case-studies-select-grid" role="tablist" aria-label="Select case study">
            {CASE_STUDIES.map((study) => (
              <button
                key={study.id}
                type="button"
                role="tab"
                aria-selected={selectedCaseId === study.id}
                className={`case-select-card ${selectedCaseId === study.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCaseId(study.id)}
              >
                <div className="case-select-card__top">
                  <span className="case-select-card__icon">{study.icon}</span>
                  <span className="case-select-card__timeline">{study.timeline.split(' ')[0]} {study.timeline.split(' ')[1]}</span>
                </div>
                <strong className="case-select-card__client">{study.client}</strong>
                <span className="case-select-card__title">{study.title}</span>
                <div className="case-select-card__footer">
                  <span className="case-select-card__tag">{study.industry}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Active Case Study Presentation Deck */}
          <div className="case-study-showcase-panel border-beam">
            {/* Header Strip */}
            <div className="case-showcase-header">
              <div>
                <span className="case-showcase-eyebrow">{currentCase.badge} • {currentCase.timeline.toUpperCase()}</span>
                <h3 className="case-showcase-title">{currentCase.title}</h3>
                <div className="case-showcase-meta">
                  <span>Client: <strong style={{ color: '#fff' }}>{currentCase.client}</strong></span>
                  <span className="meta-sep">•</span>
                  <span>Location: <strong style={{ color: '#3bc9db' }}>{currentCase.location}</strong></span>
                  <span className="meta-sep">•</span>
                  <span>Scale: <strong style={{ color: '#cbd5e1' }}>{currentCase.scale}</strong></span>
                </div>
              </div>
            </div>

            {/* 4 Metric Callout Boxes */}
            <div className="case-showcase-metrics">
              {currentCase.metrics.map((m, idx) => (
                <div key={idx} className="case-showcase-metric-box">
                  <span className={`metric-num ${idx % 2 === 0 ? 'text-cyan' : 'text-gold'}`}>
                    {m.value}
                  </span>
                  <strong className="metric-label">{m.label}</strong>
                  <small className="metric-sub">{m.sub}</small>
                </div>
              ))}
            </div>

            {/* 2-Column Split: Story on Left, Executive Card on Right */}
            <div className="case-showcase-body-grid">
              {/* Left Column: Context, Challenge, Solution & Outcomes */}
              <div className="case-showcase-story">
                <div className="case-story-block">
                  <h4 className="case-story-heading text-gold">01 // THE OPERATIONAL BOTTLENECK</h4>
                  <p className="case-story-text">{currentCase.challenge}</p>
                  <div className="case-bottleneck-callout">
                    <span>Quantified Impact:</span> <strong>{currentCase.bottleneckQuantified}</strong>
                  </div>
                </div>

                <div className="case-story-block">
                  <h4 className="case-story-heading text-cyan">02 // THE ENGINEERED ARCHITECTURE</h4>
                  <p className="case-story-text">{currentCase.solution}</p>
                </div>

                <div className="case-story-block">
                  <h4 className="case-story-heading" style={{ color: '#10b981' }}>03 // VERIFIED OPERATIONAL OUTCOMES</h4>
                  <ul className="case-outcomes-checklist">
                    {currentCase.outcomes.map((item, idx) => (
                      <li key={idx}>
                        <span className="outcome-check">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="case-story-block">
                  <h4 className="case-story-heading" style={{ color: '#94a3b8' }}>04 // TECHNOLOGY STACK</h4>
                  <div className="case-tech-tags">
                    {currentCase.technologies.map((tech) => (
                      <span key={tech} className="case-tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Testimonial, Live Telemetry & Before-After Matrix */}
              <div className="case-showcase-sidebar">
                {/* Leadership Testimonial */}
                <div className="case-testimonial-card">
                  <span className="testimonial-quote-mark">“</span>
                  <p className="testimonial-quote-text">{currentCase.testimonial.quote}</p>
                  <div className="testimonial-author-block">
                    <strong className="testimonial-author-name">{currentCase.testimonial.author}</strong>
                    <small className="testimonial-author-role">{currentCase.testimonial.role}</small>
                  </div>
                </div>

                {/* Before vs After Table */}
                <div className="case-roi-box">
                  <div className="case-roi-box__header">
                    <span>BEFORE VS. AFTER AUDITED ROI</span>
                  </div>
                  <table className="case-roi-compact-table">
                    <thead>
                      <tr>
                        <th>METRIC</th>
                        <th>LEGACY</th>
                        <th>WITH AMIRO</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentCase.beforeAfter.map((r, i) => (
                        <tr key={i}>
                          <td><strong>{r.metric}</strong></td>
                          <td style={{ color: '#ef4444' }}>{r.before.split('(')[0]}</td>
                          <td style={{ color: '#10b981', fontWeight: 600 }}>{r.after.split('(')[0]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Live Telemetry Feed */}
                <div className="case-telemetry-status-box">
                  <div className="telemetry-box-top">
                    <span className="telemetry-live-dot" />
                    <strong>{currentCase.telemetryTitle}</strong>
                  </div>
                  <p className="telemetry-live-detail">{currentCase.telemetryDetail}</p>
                  <div className="telemetry-badge-row">
                    <span className="telemetry-badge">100% Private VPC</span>
                    <span className="telemetry-badge">Zero Model Egress</span>
                  </div>
                </div>

                <Button href={`/contact?type=similar-project&case=${currentCase.id}`} size="lg">
                  Discuss a Similar Project →
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. DEDICATED SECTION: THE AMIRO 5-STAGE ENGINEERING & DELIVERY PROCESS */}
      <Section className="page-section" spacing="spacious" id="company-working-process">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">OUR WORKING PROCESS</div>
            <h2>The Amiro 5-Stage Engineering &amp; Delivery Framework</h2>
            <p>From initial operational bottleneck diagnostic to forward-deployed resilience—how we consistently deliver high-ROI production systems.</p>
          </header>

          <div className="company-process-container">
            {/* Stage Selector Pills */}
            <div className="company-process-nav">
              {COMPANY_PROCESS_STAGES.map((stg, idx) => (
                <button
                  key={stg.step}
                  type="button"
                  className={`company-process-nav-btn ${activeProcessStage === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveProcessStage(idx)}
                >
                  <span className="process-nav-step">{stg.step}</span>
                  <div style={{ textAlign: 'left' }}>
                    <strong>{stg.phase.split(':')[1] || stg.phase}</strong>
                    <small>{stg.duration}</small>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Stage Interactive Deep Dive Card */}
            <div className="company-process-card border-beam">
              <div className="process-card-header">
                <div>
                  <span className="process-card-badge">{currentStage.duration} // STAGE {currentStage.step}</span>
                  <h3>{currentStage.phase}</h3>
                  <p className="process-card-summary">{currentStage.summary}</p>
                </div>
                <div className="process-card-deliverable-box">
                  <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>PRIMARY DELIVERABLE:</span>
                  <strong style={{ display: 'block', color: '#10b981', fontSize: '0.85rem' }}>✓ {currentStage.deliverable}</strong>
                </div>
              </div>

              <div className="process-card-activities">
                <h4>Core Engineering Execution Activities:</h4>
                <div className="process-activities-grid">
                  {currentStage.activities.map((act, i) => (
                    <div key={i} className="process-activity-item">
                      <span className="activity-check">✓</span>
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. DEDICATED SECTION: OPERATIONAL CONSISTENCY & RELIABILITY */}
      <Section className="page-section page-section--soft" spacing="spacious">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">OPERATIONAL CONSISTENCY</div>
            <h2>How We Maintain Continuous Reliability &amp; Zero Drift</h2>
            <p>Production enterprise AI requires mathematical rigor, isolated sovereign infrastructure, and round-the-clock monitoring.</p>
          </header>

          <div className="services-guarantees-grid">
            {CONSISTENCY_PILLARS.map((p) => (
              <div className="services-guarantee-card" key={p.title}>
                <span className="services-guarantee-card__icon">{p.icon}</span>
                <span style={{ color: '#e7a300', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                  {p.badge}
                </span>
                <h4 style={{ margin: '0.35rem 0 0.15rem' }}>{p.title}</h4>
                <small style={{ color: '#3bc9db', display: 'block', marginBottom: '0.6rem', fontSize: '0.75rem' }}>
                  {p.subtitle}
                </small>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. FINAL CTA PANEL */}
      <Section className="services-final-cta">
        <Container>
          <div className="services-final-cta__panel">
            <div className="services-final-cta__content">
              <p>Ready for Similar Results?</p>
              <h2>
                <span>Have an Operational Bottleneck?</span>
                <span>Let&apos;s Build a Measurable Solution.</span>
              </h2>
              <p className="services-final-cta__description">
                Our AI architects in Bangalore will conduct an operational audit of your existing workflows and draft a proof-of-concept plan with guaranteed latency SLAs and private VPC security.
              </p>
            </div>
            <div className="services-final-cta__actions">
              <Button href="/contact?type=consultation" size="lg">
                Schedule an Architecture Review <span>→</span>
              </Button>
              <Button href="/products" size="lg" variant="secondary">
                Explore Pre-Built Platforms
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
