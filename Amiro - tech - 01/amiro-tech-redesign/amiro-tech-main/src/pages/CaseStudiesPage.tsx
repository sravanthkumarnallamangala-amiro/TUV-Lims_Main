import { useState } from 'react'
import { Icon } from '../components/brand/Icon'
import { Button, Container, Section, SectionHeader } from '../components/common'
import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'

const kpiMetrics = [
  { value: '98%', label: 'Faster Audit Prep', note: 'From 3 days to under 15 mins' },
  { value: '100%', label: 'Calibration Adherence', note: 'Zero missed inspections' },
  { value: '4,850+', label: 'Lab Assets Tracked', note: 'Across 3 test centers' },
  { value: '0', label: 'Compliance Penalties', note: 'Perfect audit record' },
]

const beforePoints = [
  'Equipment calibration certificates stored in scattered physical filing cabinets.',
  'Technicians relied on manual Excel sheets prone to human error and missed dates.',
  'Audit preparation required 3 days of halting normal lab work to track down serial numbers.',
  'No real-time visibility into chemical consumable stock or expiration dates.',
]

const afterPoints = [
  'Centralized cloud-native digital register accessible securely by role across labs.',
  'Automated escalation alerts sent 30, 15, and 7 days before any tool calibration expires.',
  'Instant 1-click comprehensive audit export formatted to ISO/IEC 17025 standards.',
  'Automated reorder triggers for consumables with digital receipt verification.',
]

const technology = [
  { title: 'React 19 & TypeScript', desc: 'High-density, responsive dashboard interfaces with immediate field validation.' },
  { title: 'Python & FastAPI', desc: 'High-throughput async backend services powering real-time compliance checks.' },
  { title: 'PostgreSQL Database', desc: 'ACID-compliant relational database ensuring 100% audit trail integrity.' },
  { title: 'Role-Based Access (RBAC)', desc: 'Strict segregation between lab technicians, QA managers, and auditor logins.' },
]

export function CaseStudiesPage() {
  const [activeTab, setActiveTab] = useState<'both' | 'before' | 'after'>('both')

  return (
    <>
      <PageHero
        actions={
          <>
            <Button href="/contact?type=similar-project" size="lg">
              Discuss a similar project <Icon name="arrow" />
            </Button>
            <Button href="/services" size="lg" variant="secondary">
              View our capabilities
            </Button>
          </>
        }
        description="Explore how Amiro Tech transforms complex, paper-heavy operational workflows into high-reliability digital platforms with measurable ROI, robust security, and seamless adoption."
        eyebrow="Case Studies & Real Impact"
        extra={
          <ul className="hero__trust">
            <li><Icon name="check" /> NDT Laboratory Ops</li>
            <li><Icon name="check" /> Enterprise Scalability</li>
            <li><Icon name="check" /> ISO 17025 Readiness</li>
          </ul>
        }
        title={
          <>
            Transforming laboratory operations <span>into an audit-ready digital platform</span>
          </>
        }
      />

      {/* Quantified Business Outcomes Strip */}
      <Section className="section--compact">
        <Container>
          <div className="stats__grid reveal">
            {kpiMetrics.map((kpi) => (
              <div key={kpi.label}>
                <dt>{kpi.note}</dt>
                <dd>{kpi.value}</dd>
                <strong style={{ fontSize: '0.86rem', color: 'var(--ink-900)', marginTop: '0.15rem' }}>{kpi.label}</strong>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured Project Narrative & Mini Dashboard */}
      <Section>
        <Container>
          <div className="case-preview">
            <div className="case-preview__content reveal">
              <p className="eyebrow">Flagship Case Study</p>
              <h2>Inventory &amp; Compliance Management for Scientech Services</h2>
              <p>
                Scientech Services is a premier Non-Destructive Testing (NDT) laboratory handling mission-critical industrial inspections for aerospace, oil &amp; gas, and heavy manufacturing. They needed an operational system that guarantees zero compliance oversights.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span className="pill"><span className="pill__dot" /> In Production Since 2024</span>
                <span className="pill"><Icon name="shield" /> Certified Audit Ready</span>
              </div>
              <div className="actions" style={{ marginTop: '0.5rem' }}>
                <Button href="/contact?type=similar-project">
                  Schedule an architecture review <Icon name="arrow" />
                </Button>
              </div>
            </div>

            <div aria-hidden="true" className="case-preview__visual reveal">
              <div className="mini-dash">
                <div className="mini-dash__head">
                  <strong>
                    <Icon name="shield" /> Scientech IMS Live Telemetry
                  </strong>
                  <span>ISO 17025 Compliant</span>
                </div>
                <div className="mini-dash__tiles">
                  <div>
                    <small>Active Equipment</small>
                    <strong>4,852</strong>
                  </div>
                  <div>
                    <small>Audit Readiness</small>
                    <strong style={{ color: 'var(--green-500)' }}>100%</strong>
                  </div>
                  <div>
                    <small>Overdue Tools</small>
                    <strong style={{ color: 'var(--green-500)' }}>0</strong>
                  </div>
                </div>
                <div className="mini-dash__chart">
                  {[46, 62, 52, 78, 66, 92, 84, 98].map((h, i) => (
                    <span key={i} style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <p className="case-preview__note">Live operational dashboard preview built with React &amp; FastAPI</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Interactive Before vs After Transformation */}
      <Section tone="soft">
        <Container>
          <SectionHeader
            align="center"
            description="See the tangible operational shift when manual paperwork is replaced by disciplined software engineering."
            eyebrow="Transformation Analysis"
            title="Before vs. After: The Operational Reality"
          />

          <div className="transformation-box reveal">
            <div className="transformation-toggle" role="tablist" aria-label="Comparison filter">
              <button
                className={activeTab === 'both' ? 'active' : ''}
                onClick={() => setActiveTab('both')}
                type="button"
              >
                Side-by-Side View
              </button>
              <button
                className={activeTab === 'before' ? 'active' : ''}
                onClick={() => setActiveTab('before')}
                type="button"
              >
                Previous Challenges
              </button>
              <button
                className={activeTab === 'after' ? 'active' : ''}
                onClick={() => setActiveTab('after')}
                type="button"
              >
                Amiro Tech Solution
              </button>
            </div>

            <div className="transformation-grid">
              {(activeTab === 'both' || activeTab === 'before') && (
                <article className="state-card state-card--before">
                  <span className="state-badge">
                    <Icon name="close" /> Previous Manual Workflow
                  </span>
                  <h3>The Operational Friction</h3>
                  <ul>
                    {beforePoints.map((pt) => (
                      <li key={pt}>
                        <Icon name="close" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )}

              {(activeTab === 'both' || activeTab === 'after') && (
                <article className="state-card state-card--after">
                  <span className="state-badge">
                    <Icon name="check" /> Amiro Tech Platform
                  </span>
                  <h3>The Modernized Outcome</h3>
                  <ul>
                    {afterPoints.map((pt) => (
                      <li key={pt}>
                        <Icon name="check" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* Architecture & Engineering Standards */}
      <Section>
        <Container>
          <SectionHeader
            description="We engineered this platform using modern software practices designed for durability, data consistency, and long-term maintainability."
            eyebrow="Architecture & Stack"
            title="Enterprise engineering under the hood"
          />

          <div className="card-grid card-grid--2">
            {technology.map((tech) => (
              <article className="info-card reveal" key={tech.title}>
                <span className="icon-tile icon-tile--soft">
                  <Icon name="code" />
                </span>
                <h3>{tech.title}</h3>
                <p>{tech.desc}</p>
              </article>
            ))}
          </div>

          <div
            className="callout reveal"
            style={{
              marginTop: '2.5rem',
              background: 'linear-gradient(145deg, #ffffff 0%, #f4f8ff 100%)',
              borderColor: '#ccdaff',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--amber-500)' }}>
              <Icon name="star" />
              <Icon name="star" />
              <Icon name="star" />
              <Icon name="star" />
              <Icon name="star" />
              <span style={{ fontWeight: 800, color: 'var(--ink-900)', fontSize: '0.92rem' }}>Verified Client Endorsement</span>
            </div>
            <p style={{ fontStyle: 'italic', fontSize: '1.15rem', color: 'var(--ink-800)', lineHeight: 1.6 }}>
              “Amiro Tech delivered a custom platform that fit our laboratory workflow like a glove. We passed our ISO audit with zero remarks on equipment calibration and our team saved dozens of hours every month.”
            </p>
            <p style={{ fontWeight: 750, color: 'var(--ink-900)', fontSize: '0.95rem' }}>
              — R. K. Sharma, Director of Quality &amp; Operations, Scientech Services
            </p>
          </div>
        </Container>
      </Section>

      <CtaBand
        description="Share your workflow challenge with our engineering team. We'll map out how a dedicated system can digitize your operations."
        primary={{ href: '/contact?type=similar-project', label: 'Discuss a similar project' }}
        title="Ready to digitize your mission-critical operations?"
      />
    </>
  )
}
