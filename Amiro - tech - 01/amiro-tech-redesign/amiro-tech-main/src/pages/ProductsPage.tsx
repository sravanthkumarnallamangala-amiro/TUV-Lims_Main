import { useState } from 'react'
import { Icon, type IconName } from '../components/brand/Icon'
import { Button, Container, Section, SectionHeader } from '../components/common'
import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'

type ProductKey = 'ims' | 'voice-ai' | 'hr' | 'business-ops'

type Product = {
  id: ProductKey
  category: string
  title: string
  status: 'Available' | 'Coming Soon'
  badgeText: string
  icon: IconName
  description: string
  features: string[]
  cta: string
  href: string
  previewStats: { label: string; value: string; note: string }[]
  previewHighlights: string[]
}

const products: Product[] = [
  {
    id: 'ims',
    category: 'Laboratory Operations',
    title: 'Inventory & Calibration System for NDT Labs',
    status: 'Available',
    badgeText: 'Production Ready · Active Deployments',
    icon: 'box',
    description:
      'A dedicated platform engineered specifically for Non-Destructive Testing (NDT) laboratories to track specialized equipment, monitor calibration schedules, and maintain audit-ready digital records.',
    features: [
      'Equipment Lifecycle Tracking',
      'Automated Calibration Alerts',
      'Digital Audit Trail & Verification',
      'Chemical & Consumable Stock Visibility',
      'Multi-Lab Location Support',
      'One-Click Audit Report Export',
    ],
    cta: 'Request live demo',
    href: '/contact?type=product-demo&product=ims',
    previewStats: [
      { label: 'Equipment Tracked', value: '4,850+', note: 'Zero lost items' },
      { label: 'Calibration Adherence', value: '100%', note: 'Zero overdue tools' },
      { label: 'Audit Export', value: '< 15 min', note: 'Down from 3 days' },
    ],
    previewHighlights: [
      'Automatic alerts 30, 15, and 7 days prior to equipment calibration expiration.',
      'Cryptographically verified digital sign-offs for NDT technician inspections.',
      'Instant compliance dashboard for ISO/IEC 17025 and NADCAP requirements.',
    ],
  },
  {
    id: 'voice-ai',
    category: 'Conversational Voice Intelligence',
    title: 'Voice AI Agent Platform for Business',
    status: 'Coming Soon',
    badgeText: 'Early Access Alpha · Live Pilot',
    icon: 'mic',
    description:
      'Autonomous voice AI receptionists that handle inbound customer inquiries, book appointments, answer complex FAQs, and update business CRMs in real time with human-like latency.',
    features: [
      'Sub-400ms Voice Latency',
      'Contextual Appointment Scheduling',
      'Natural Speech Interrupt Handling',
      'Multi-Language & Accent Support',
      'Direct CRM & Calendar Sync',
      'Automated Call Transcription & Summary',
    ],
    cta: 'Request early access',
    href: '/contact?type=early-access&product=voice-ai',
    previewStats: [
      { label: 'Latency', value: '< 380ms', note: 'Ultra-fast conversational flow' },
      { label: 'Lead Capture', value: '100%', note: 'Zero unanswered calls' },
      { label: 'CRM Sync', value: 'Instant', note: 'Live database update' },
    ],
    previewHighlights: [
      'Handles after-hours and high-volume customer calls simultaneously.',
      'Connects with Google Calendar, Outlook, and webhook-driven backend APIs.',
      'Seamless warm handover to human agents when complex escalation is needed.',
    ],
  },
  {
    id: 'hr',
    category: 'People & Operations',
    title: 'HR & Workforce Management System',
    status: 'Coming Soon',
    badgeText: 'Beta Preview · Join Waitlist',
    icon: 'users',
    description:
      'A streamlined HR platform designed for growing enterprises and SMBs to handle attendance, leave policies, onboarding documents, and internal compliance without enterprise bloat.',
    features: [
      'Self-Service Employee Portal',
      'Smart Leave Approval Workflows',
      'Biometric & Geofenced Attendance',
      'Encrypted Document Vault',
      'Automated Onboarding Checklists',
      'Monthly Payroll Preparation Reports',
    ],
    cta: 'Join product waitlist',
    href: '/contact?type=waitlist&product=hr',
    previewStats: [
      { label: 'Approval Speed', value: '< 2 hrs', note: 'Mobile & web approvals' },
      { label: 'Paperless Rate', value: '100%', note: 'Digital compliance' },
      { label: 'Staff Capacity', value: '500+', note: 'Scalable cloud database' },
    ],
    previewHighlights: [
      'Eliminates paper-based attendance and email-driven leave requests.',
      'Role-based permissions for managers, team leads, and HR administrators.',
      'Comprehensive audit log for all policy acknowledgments and profile edits.',
    ],
  },
  {
    id: 'business-ops',
    category: 'Enterprise Orchestration',
    title: 'Unified Business Operations Platform',
    status: 'Coming Soon',
    badgeText: 'Design Partner Program',
    icon: 'layers',
    description:
      'An end-to-end operational operating system bringing CRM pipelines, project tasks, multi-department approvals, and business health analytics under one cohesive dashboard.',
    features: [
      'Visual Pipeline & Deal Tracking',
      'Task Dependencies & Milestone Timelines',
      'Multi-Tier Approval Rules',
      'Role-Based Executive Dashboards',
      'Custom Webhook & API Integrations',
      'Automated SLA Monitoring',
    ],
    cta: 'Discuss design partnership',
    href: '/contact?type=product-enquiry&product=business-ops',
    previewStats: [
      { label: 'Task Automation', value: '25k+/mo', note: 'Background processing' },
      { label: 'Setup Time', value: 'Days', note: 'Not months of consulting' },
      { label: 'Time Saved', value: '32 hrs/wk', note: 'Per operational team' },
    ],
    previewHighlights: [
      'Unifies scattered SaaS tools into a single source of operational truth.',
      'Automates reminders, escalations, and cross-team status reporting.',
      'Custom-tailored to your exact operational workflows and compliance rules.',
    ],
  },
]

const platformArchitectures = [
  {
    title: 'Multi-Tenant Data Isolation',
    icon: 'shield' as IconName,
    desc: 'Strict logical database segregation with customer-managed encryption. Zero cross-tenant data leakage guaranteed by design.',
  },
  {
    title: 'Sub-400ms Async APIs',
    icon: 'zap' as IconName,
    desc: 'Powered by asynchronous Python/FastAPI architectures, delivering typical response times under 380ms under high concurrency.',
  },
  {
    title: 'Instant ISO Audit Readiness',
    icon: 'chart' as IconName,
    desc: 'Automated chain-of-custody, cryptographically verified technician sign-offs, and 1-click audit compliance reporting.',
  },
  {
    title: 'Offline-First Mobile Capability',
    icon: 'cloud' as IconName,
    desc: 'PWA-enabled offline caching for field technicians in remote inspection sites, automatically synchronizing once reconnected.',
  },
]

const comparisonRows = [
  { feature: 'Time to Deployment', amiro: '1 – 2 Weeks', legacy: '6 – 12 Months', custom: '3 – 6 Months' },
  { feature: 'Operational Workflow Fit', amiro: 'Bespoke to your team', legacy: 'Rigid vendor templates', custom: 'High fit, high effort' },
  { feature: 'Source Code & Data Ownership', amiro: '100% Client Owned', legacy: 'Strict vendor lock-in', custom: '100% Owned' },
  { feature: 'Maintenance & Upgrades', amiro: 'Included 60-Day SLA', legacy: 'Costly hourly consultants', custom: 'Ongoing internal burden' },
  { feature: 'Total Cost of Ownership', amiro: 'Transparent & Low', legacy: 'High recurring licensing', custom: 'Unpredictable engineering costs' },
]

export function ProductsPage() {
  const [activeId, setActiveId] = useState<ProductKey>('ims')
  const current = products.find((p) => p.id === activeId) ?? products[0]

  return (
    <>
      <PageHero
        actions={
          <>
            <Button href="/contact?type=product-demo" size="lg">
              Request product demo <Icon name="arrow" />
            </Button>
            <Button href="/contact?type=custom-software" size="lg" variant="secondary">
              Discuss custom software
            </Button>
          </>
        }
        description="Alongside custom software engineering, Amiro Tech builds targeted software products that help growing companies digitize operations, automate workflows, and improve real-time visibility."
        eyebrow="Products & Platforms"
        extra={
          <p className="hero-note">
            <Icon name="pin" /> Based in Bangalore · Serving clients globally · 100% IP Ownership
          </p>
        }
        title={
          <>
            Specialized business products <span>built for operational excellence</span>
          </>
        }
      />

      {/* Interactive Product Deep-Dive Showcase */}
      <Section tone="soft">
        <Container>
          <SectionHeader
            align="center"
            description="Explore our specialized products in action. Click each platform below to see its live capabilities, technical metrics, and operational outcomes."
            eyebrow="Interactive Showcase"
            title="Deep dive into our business platform suite"
          />

          <div className="product-sim-container reveal">
            <div className="product-sim-tabs" role="tablist" aria-label="Product selector">
              {products.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={activeId === p.id}
                  className={['product-sim-tab', activeId === p.id ? 'product-sim-tab--active' : ''].filter(Boolean).join(' ')}
                  onClick={() => setActiveId(p.id)}
                >
                  <Icon name={p.icon} />
                  <span>{p.title.split('for')[0]}</span>
                </button>
              ))}
            </div>

            <div className="product-sim-panel" role="tabpanel">
              <div className="product-sim__info">
                <span
                  className={[
                    'product-sim__badge',
                    current.status === 'Available' ? 'product-sim__badge--live' : 'product-sim__badge--soon',
                  ].join(' ')}
                >
                  <span className="pill__dot" />
                  {current.badgeText}
                </span>

                <h2>{current.title}</h2>
                <p className="lead">{current.description}</p>

                <ul className="phase-checklist">
                  {current.previewHighlights.map((hl) => (
                    <li key={hl}>
                      <Icon name="check" /> {hl}
                    </li>
                  ))}
                </ul>

                <div className="actions" style={{ marginTop: '0.5rem' }}>
                  <Button href={current.href} size="lg" variant={current.status === 'Available' ? 'primary' : 'accent'}>
                    {current.cta} <Icon name="arrow" />
                  </Button>
                </div>
              </div>

              <div className="product-sim__preview">
                <div className="product-sim__preview-head">
                  <strong>
                    <Icon name={current.icon} /> {current.category}
                  </strong>
                  <span>Platform Metric Telemetry</span>
                </div>

                <div className="product-sim__preview-stats">
                  {current.previewStats.map((st) => (
                    <div className="product-sim__stat" key={st.label}>
                      <small>{st.label}</small>
                      <strong>{st.value}</strong>
                      <span>{st.note}</span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgb(255 255 255 / 0.05)',
                    border: '1px solid rgb(255 255 255 / 0.08)',
                    display: 'grid',
                    gap: '0.4rem',
                  }}
                >
                  <small style={{ color: 'var(--amber-400)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Key Functional Capabilities
                  </small>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {current.features.map((f) => (
                      <span
                        key={f}
                        style={{
                          fontSize: '0.78rem',
                          background: 'rgb(255 255 255 / 0.1)',
                          padding: '0.25rem 0.6rem',
                          borderRadius: 'var(--radius-full)',
                          color: '#e2ebfd',
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Enterprise Platform Architecture */}
      <Section>
        <Container>
          <SectionHeader
            description="Our software products are engineered on cloud-native foundations designed for strict compliance, high throughput, and zero downtime."
            eyebrow="Platform Architecture"
            title="Enterprise engineering standards built into every platform"
          />
          <div className="card-grid card-grid--4">
            {platformArchitectures.map((item) => (
              <article className="info-card reveal" key={item.title}>
                <span className="icon-tile icon-tile--soft">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Decision Comparison Matrix */}
      <Section tone="soft">
        <Container>
          <SectionHeader
            align="center"
            description="See why growing companies choose Amiro Tech productized systems over rigid enterprise ERPs or starting from scratch."
            eyebrow="Strategic Evaluation"
            title="How our products compare"
          />

          <div className="comparison-table-wrapper reveal">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Decision Criteria</th>
                  <th className="highlight">Amiro Tech Products</th>
                  <th>Legacy ERPs (SAP / Oracle)</th>
                  <th>Building In-House From Scratch</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td>
                      <strong>{row.feature}</strong>
                    </td>
                    <td className="highlight">
                      <span className="badge-amiro">
                        <Icon name="check" /> {row.amiro}
                      </span>
                    </td>
                    <td>{row.legacy}</td>
                    <td>{row.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="split">
            <SectionHeader
              description="We focus on practical, cost-effective software and AI solutions for startups, small businesses, and mid-sized companies that need dependable systems with zero downtime."
              eyebrow="Who We Build For"
              title="Built for startups, mid-market companies & growing teams"
            />
            <div className="callout reveal">
              <span className="icon-tile">
                <Icon name="target" />
              </span>
              <h3>Practical systems, not bloated platforms.</h3>
              <p>
                Amiro Tech keeps product strategy focused on user adoption, daily workflow fit, and immediate measurable business value.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        description="Start with a focused conversation about your product requirement, workflow, or business process challenge."
        primary={{ href: '/contact?type=product-demo', label: 'Request product demo' }}
        secondary={{ href: '/contact?type=custom-software', label: 'Discuss custom software' }}
        title="Need a product demo or a tailored solution?"
      />
    </>
  )
}
