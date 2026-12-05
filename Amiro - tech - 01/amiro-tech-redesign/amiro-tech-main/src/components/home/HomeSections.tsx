import { useState } from 'react'
import { Icon, type IconName } from '../brand/Icon'
import { openChat } from '../chat/ChatWidget'
import { Button, Container, Section, SectionHeader } from '../common'
import { coreServices, deliverySteps, whyAmiro } from '../../data/site'

/* ── Trust bar marquee ─────────────────────────────────────────────────── */
const trustBarItems: { label: string; icon: IconName }[] = [
  { label: 'Custom Software Development', icon: 'code' },
  { label: 'AI & Generative AI Solutions', icon: 'brain' },
  { label: 'Voice AI Agent Platforms', icon: 'mic' },
  { label: 'Workflow & Process Automation', icon: 'workflow' },
  { label: 'Cloud Architecture & DevOps', icon: 'cloud' },
  { label: 'API & Data Engineering', icon: 'plug' },
]

export function TrustBar() {
  const repeated = [...trustBarItems, ...trustBarItems, ...trustBarItems]
  return (
    <div className="trust-bar" aria-hidden="true">
      <div className="trust-bar__track">
        {repeated.map((item, i) => (
          <span key={i} className="trust-bar__item">
            <span className="trust-bar__dot" />
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── Stats strip ──────────────────────────────────────────────────────── */
export function StatsStrip() {
  const stats = [
    { value: '6+', label: 'Core service areas' },
    { value: '7', label: 'Step delivery model' },
    { value: '24h', label: 'Typical response time' },
    { value: '4', label: 'Software products' },
  ]
  return (
    <section aria-label="Amiro at a glance" className="stats">
      <Container>
        <dl className="stats__grid reveal">
          {stats.map(stat => (
            <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

/* ── Services ──────────────────────────────────────────────────────────── */
export function ServicesSection() {
  return (
    <Section id="services">
      <Container>
        <SectionHeader align="center" description="From strategy and architecture to production engineering, we bring the capabilities needed to turn operational challenges into dependable digital systems." eyebrow="What we do" title="Solutions that turn business problems into digital systems" />
        <div className="service-grid">
          {coreServices.map((service, index) => (
            <article className="service-card reveal" key={service.title} style={{ transitionDelay: `${(index % 3) * 70}ms` }}>
              <span className="icon-tile"><Icon name={service.icon} /></span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>{service.points.map(point => <li key={point}><Icon name="check" /> {point}</li>)}</ul>
              <a className="text-link" href={`/contact?type=service&service=${encodeURIComponent(service.type)}`}>Discuss this service <Icon name="arrow" /></a>
            </article>
          ))}
        </div>
        <p className="center-note"><a className="text-link" href="/services">Explore all services <Icon name="arrow" /></a></p>
      </Container>
    </Section>
  )
}

/* ── AI Spotlight ─────────────────────────────────────────────────────── */
export function AssistantSpotlight() {
  return (
    <section className="spotlight" id="ai-assistant">
      <div aria-hidden="true" className="spotlight__glow" />
      <Container>
        <div className="spotlight__layout">
          <div className="spotlight__content reveal">
            <p className="eyebrow eyebrow--light">Amiro AI Assistant</p>
            <h2>Your first conversation with Amiro, available around the clock.</h2>
            <p>Ask about our services, products, delivery process or open roles and get an instant answer. The assistant on this site is a working example of the AI assistants we build for our clients&rsquo; websites, teams and customers.</p>
            <ul className="check-list">
              <li><Icon name="check" /> Instant answers from our own content</li>
              <li><Icon name="check" /> Hands you to the team for quotes and discovery calls</li>
              <li><Icon name="check" /> Can be built for your business: RAG over your documents, Voice AI, CRM hand-off</li>
            </ul>
            <div className="actions">
              <Button onClick={() => openChat()} size="lg" variant="accent"><Icon name="sparkle" /> Try Amiro AI now</Button>
              <Button href="/contact?type=ai-solution" size="lg" variant="ghost-light">Build an assistant for your business</Button>
            </div>
          </div>

          <div aria-hidden="true" className="spotlight__demo reveal">
            <div className="demo-chat">
              <div className="demo-chat__head">
                <span className="demo-chat__avatar"><Icon name="sparkle" /></span>
                <div><strong>Amiro AI Assistant</strong><small>Online · replies instantly</small></div>
                <span className="demo-chat__status" />
              </div>
              <p className="demo-chat__msg demo-chat__msg--user">What does a project with you look like?</p>
              <p className="demo-chat__msg">Seven steps: Discovery, Solution Design, Architecture, Development, Testing, Deployment and Continuous Improvement. Most begin with a discovery call.</p>
              <p className="demo-chat__msg demo-chat__msg--user">Do you build Voice AI?</p>
              <p className="demo-chat__msg">Yes. Voice agents that answer calls, qualify leads and book appointments, connected to your CRM.</p>
              <div className="demo-chat__chips"><span>See our process</span><span>Book a discovery call</span></div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ── Why Amiro ────────────────────────────────────────────────────────── */
export function WhySection() {
  return (
    <Section tone="soft">
      <Container>
        <SectionHeader align="center" description="Amiro Tech combines strategic problem-solving, careful product thinking and practical engineering for business-critical systems." eyebrow="Why Amiro" title="Why businesses choose Amiro Tech" />
        <div className="why-grid">
          {whyAmiro.map(item => (
            <div className="why-item why-item--card reveal" key={item.title}>
              <span className="icon-tile icon-tile--soft"><Icon name={item.icon} /></span>
              <div><h3>{item.title}</h3><p>{item.description}</p></div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

/* ── Process ──────────────────────────────────────────────────────────── */
export function ProcessSection() {
  return (
    <Section>
      <Container>
        <SectionHeader align="center" description="Each phase reduces uncertainty and moves the project closer to a useful, reliable business system." eyebrow="How we build" title="A clear path from first call to continuous improvement" />
        <ol className="steps">
          {deliverySteps.map((step, index) => (
            <li className="steps__item reveal" key={step.title}>
              <span className="steps__number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <p className="center-note"><a className="text-link" href="/process">See our full delivery model <Icon name="arrow" /></a></p>
      </Container>
    </Section>
  )
}

/* ── Case Study ───────────────────────────────────────────────────────── */
export function CaseStudySection() {
  return (
    <Section tone="soft">
      <Container>
        <div className="case-preview">
          <div className="case-preview__content reveal">
            <p className="eyebrow">Featured project</p>
            <h2>Inventory &amp; compliance platform for Scientech Services</h2>
            <p>A unified system for an NDT laboratory, giving teams accurate records, complete traceability and real-time operational control, with audit readiness built in.</p>
            <ul className="chip-list chip-list--lg">{['Inventory visibility', 'Compliance tracking', 'Audit readiness', 'Centralized records'].map(item => <li key={item}>{item}</li>)}</ul>
            <Button href="/case-studies">View case study <Icon name="arrow" /></Button>
          </div>
          <div aria-hidden="true" className="case-preview__visual reveal">
            <div className="mini-dash">
              <div className="mini-dash__head"><strong>Inventory overview</strong><span>Last 6 months</span></div>
              <div className="mini-dash__tiles">
                <div><small>Inventory status</small><strong>Tracked</strong></div>
                <div><small>Compliance</small><strong>Visible</strong></div>
                <div><small>Audit readiness</small><strong>Ready</strong></div>
              </div>
              <div className="mini-dash__chart">{[46, 62, 52, 78, 66, 90].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}</div>
            </div>
            <p className="case-preview__note">Illustrative dashboard preview</p>
          </div>
        </div>
      </Container>
    </Section>
  )
}

/* ── Tech Section Redesign ─────────────────────────────────────────────── */
type TechCategory = {
  id: string
  title: string
  badge: string
  icon: IconName
  category: 'all' | 'web' | 'ai' | 'cloud'
  description: string
  items: string[]
}

const enrichedTechGroups: TechCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    badge: 'Reactive & Type-Safe',
    icon: 'browser',
    category: 'web',
    description: 'Component-driven, responsive user interfaces engineered for speed, high contrast, and rapid user adoption.',
    items: ['React 19', 'TypeScript', 'Responsive CSS', 'Vite', 'State Machines'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    badge: 'Sub-400ms High Concurrency',
    icon: 'server',
    category: 'web',
    description: 'Asynchronous REST and WebSocket architectures built for high-throughput enterprise workloads.',
    items: ['Python', 'FastAPI', 'Node.js', 'REST APIs', 'Async Worker Queues'],
  },
  {
    id: 'ai-llm',
    title: 'AI & Conversational Voice',
    badge: 'Private & Zero Data Leakage',
    icon: 'brain',
    category: 'ai',
    description: 'Autonomous voice receptionists and private document RAG pipelines running on isolated enterprise endpoints.',
    items: ['Generative AI', 'Voice AI Agents', 'Document RAG', 'LangChain', 'Sub-400ms Voice'],
  },
  {
    id: 'data',
    title: 'Data & State Management',
    badge: 'ACID Relational & Vector',
    icon: 'database',
    category: 'ai',
    description: 'Strict transactional integrity with PostgreSQL and low-latency Redis caching for real-time telemetry.',
    items: ['PostgreSQL', 'Redis', 'Vector Embeddings', 'Database Replication', 'Audit Logs'],
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    badge: '99.8% Uptime SLA',
    icon: 'cloud',
    category: 'cloud',
    description: 'Resilient multi-zone cloud architecture deployed with automated container orchestration.',
    items: ['Microsoft Azure', 'AWS', 'Docker Containers', 'Serverless', 'Terraform'],
  },
  {
    id: 'devops',
    title: 'DevOps & Observability',
    badge: 'Automated CI/CD',
    icon: 'workflow',
    category: 'cloud',
    description: 'Zero-downtime deployment pipelines with continuous security vulnerability scanning and telemetry.',
    items: ['GitHub Actions', 'Automated CI/CD', 'Telemetry & Metrics', 'OWASP Hardening'],
  },
]

export function TechSection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'web' | 'ai' | 'cloud'>('all')

  const filteredGroups = activeFilter === 'all'
    ? enrichedTechGroups
    : enrichedTechGroups.filter((g) => g.category === activeFilter)

  return (
    <Section>
      <Container>
        <SectionHeader
          align="center"
          description="We engineer business platforms on proven, open-source enterprise foundations designed for long-term maintainability, speed, and zero vendor lock-in."
          eyebrow="Technology Foundation"
          title="Modern technologies, applied with purpose"
        />

        {/* Interactive Filter Tabs */}
        <div className="tech-tabs" role="tablist" aria-label="Technology category filter">
          <button
            className={['tech-tab', activeFilter === 'all' ? 'tech-tab--active' : ''].filter(Boolean).join(' ')}
            onClick={() => setActiveFilter('all')}
            role="tab"
            aria-selected={activeFilter === 'all'}
            type="button"
          >
            All Technologies
          </button>
          <button
            className={['tech-tab', activeFilter === 'web' ? 'tech-tab--active' : ''].filter(Boolean).join(' ')}
            onClick={() => setActiveFilter('web')}
            role="tab"
            aria-selected={activeFilter === 'web'}
            type="button"
          >
            Web &amp; APIs
          </button>
          <button
            className={['tech-tab', activeFilter === 'ai' ? 'tech-tab--active' : ''].filter(Boolean).join(' ')}
            onClick={() => setActiveFilter('ai')}
            role="tab"
            aria-selected={activeFilter === 'ai'}
            type="button"
          >
            AI &amp; Machine Learning
          </button>
          <button
            className={['tech-tab', activeFilter === 'cloud' ? 'tech-tab--active' : ''].filter(Boolean).join(' ')}
            onClick={() => setActiveFilter('cloud')}
            role="tab"
            aria-selected={activeFilter === 'cloud'}
            type="button"
          >
            Cloud &amp; DevOps
          </button>
        </div>

        {/* Dynamic Tech Cards Grid */}
        <div className="tech-grid" role="tabpanel">
          {filteredGroups.map((group) => (
            <article className="tech-card reveal" key={group.id}>
              <div className="tech-card__header">
                <span className="tech-card__icon-wrap">
                  <Icon name={group.icon} />
                </span>
                <div className="tech-card__title-wrap">
                  <span className="tech-card__badge">{group.badge}</span>
                  <h3>{group.title}</h3>
                </div>
              </div>
              <p className="tech-card__desc">{group.description}</p>
              <ul aria-label={`${group.title} technology items`}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Architecture Standards Strip */}
        <div className="tech-guarantee reveal">
          <div className="tech-guarantee__item">
            <Icon name="check" />
            <span>100% Client Code Ownership</span>
          </div>
          <div className="tech-guarantee__item">
            <Icon name="zap" />
            <span>Sub-380ms API Response SLA</span>
          </div>
          <div className="tech-guarantee__item">
            <Icon name="shield" />
            <span>Zero AI Training Data Leakage</span>
          </div>
          <div className="tech-guarantee__item">
            <Icon name="heart" />
            <span>60-Day Post-Launch Warranty</span>
          </div>
        </div>
      </Container>
    </Section>
  )
}
