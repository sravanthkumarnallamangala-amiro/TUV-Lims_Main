import { useState } from 'react'
import { Icon, type IconName } from '../components/brand/Icon'
import { Button, Container, FaqAccordion, Section, SectionHeader } from '../components/common'
import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'
import { coreServices, techGroups } from '../data/site'
import { serviceGroups } from '../data/services'

const outcomes: { title: string; icon: IconName; description: string }[] = [
  { title: 'Eliminate manual bottlenecks', icon: 'workflow', description: 'Replace repetitive spreadsheet work with dependable digital workflows.' },
  { title: 'Accelerate product release', icon: 'rocket', description: 'Move from requirements to production deployment with certainty and speed.' },
  { title: 'Integrate siloed systems', icon: 'plug', description: 'Create seamless automated data flow across legacy tools and modern apps.' },
  { title: '24/7 AI-driven customer response', icon: 'mic', description: 'Deploy voice AI agents that qualify leads and schedule appointments around the clock.' },
  { title: 'Enterprise data security', icon: 'shield', description: 'Engineered with RBAC, encryption, and zero third-party training data leakage.' },
  { title: 'Actionable executive insights', icon: 'chart', description: 'Turn operational logs into high-clarity real-time KPI dashboards.' },
]

const serviceFaqs = [
  {
    question: 'Who owns the source code and intellectual property?',
    answer:
      'You retain 100% intellectual property ownership of all application code, database designs, APIs, and configuration files upon project delivery. We transfer clean, fully documented Git repositories with zero recurring licensing lock-in.',
  },
  {
    question: 'How do you guarantee enterprise data privacy with AI solutions?',
    answer:
      'We utilize private, enterprise-tier AI endpoints (such as Azure OpenAI, private self-hosted models, or dedicated VPC deployments). Your proprietary documents and customer data are strictly quarantined and never used to train or fine-tune public models.',
  },
  {
    question: 'Can you integrate with our existing legacy databases and software?',
    answer:
      'Yes. We regularly build secure RESTful API layers, background synchronization workers, and modern React web portals on top of existing SQL databases, ERP systems, and internal spreadsheets—modernizing operations without risky database overhauls.',
  },
  {
    question: 'What kind of support is included post-launch?',
    answer:
      'Every project includes a comprehensive 60-day post-launch warranty covering any defect resolution, performance monitoring, and team onboarding support. We also provide optional dedicated monthly SLAs for continuous roadmap evolution.',
  },
]

const engagementModels = [
  {
    title: 'Fixed-Scope MVP Build',
    badge: 'Popular for Startups & New Initiatives',
    description: 'A defined scope, timeline, and milestone-based pricing for launching a functional, production-ready product or automation system.',
    points: ['Clear milestone delivery gates', 'Fixed timeline & budget certainty', 'Bi-weekly live staging demos', 'Complete codebase handover'],
    cta: 'Discuss an MVP project',
    href: '/contact?type=consultation&scope=mvp',
  },
  {
    title: 'Dedicated Engineering Squad',
    badge: 'For Fast-Growing Product Teams',
    description: 'An agile, full-stack squad (Full-Stack Engineer, AI Specialist, Cloud Architect) integrating directly with your product leadership.',
    points: ['Rapid feature velocity', 'Direct access to senior engineers', 'Weekly roadmap planning', 'Flexible month-to-month retention'],
    cta: 'Inquire about squad capacity',
    href: '/contact?type=consultation&scope=squad',
  },
  {
    title: 'AI & Modernization Sprint',
    badge: 'For Established Operations',
    description: 'Targeted modernization of manual workflows, legacy software, or integrating Voice AI agents into your existing operation.',
    points: ['Workflow bottleneck audit', 'Custom AI agent integration', 'Legacy system API bridging', 'Measurable ROI in 30 days'],
    cta: 'Explore modernization',
    href: '/contact?type=ai-solution&scope=modernization',
  },
]

function ProblemSolver() {
  const [active, setActive] = useState(0)
  const group = serviceGroups[active]
  return (
    <div className="solver">
      <div aria-label="Service categories" className="tabs" role="tablist">
        {serviceGroups.map((item, index) => (
          <button
            aria-controls="solver-panel"
            aria-selected={active === index}
            className="tabs__tab"
            id={`solver-tab-${index}`}
            key={item.title}
            onClick={() => setActive(index)}
            role="tab"
            type="button"
          >
            {item.title}
          </button>
        ))}
      </div>
      <div aria-labelledby={`solver-tab-${active}`} id="solver-panel" role="tabpanel">
        <p className="solver__intro">{group.description}</p>
        <div className="solver__grid">
          {group.services.map((service) => (
            <article className="solver-card" key={service.title}>
              <h3>{service.title}</h3>
              <dl>
                <div>
                  <dt>The problem</dt>
                  <dd>{service.problem}</dd>
                </div>
                <div>
                  <dt>Our solution</dt>
                  <dd>{service.solution}</dd>
                </div>
                <div>
                  <dt>The outcome</dt>
                  <dd>{service.outcome}</dd>
                </div>
              </dl>
              <a className="text-link" href={service.href}>
                {service.cta} <Icon name="arrow" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ServicesPage() {
  return (
    <>
      <PageHero
        actions={
          <>
            <Button href="/contact?type=consultation" size="lg">
              Book a strategy call <Icon name="arrow" />
            </Button>
            <Button href="#service-areas" size="lg" variant="secondary">
              Explore service areas
            </Button>
          </>
        }
        aside={
          <div className="hero-card-telemetry reveal">
            <div className="telemetry-badge">
              <span className="pill__dot" /> Enterprise Production Ready
            </div>
            <h3>Delivery &amp; Performance SLA</h3>
            <ul className="telemetry-metrics">
              <li>
                <small>API Response Latency</small>
                <strong>&lt; 380ms</strong>
              </li>
              <li>
                <small>Production Uptime SLA</small>
                <strong>99.8%</strong>
              </li>
              <li>
                <small>Source Code Ownership</small>
                <strong>100% Client Owned</strong>
              </li>
              <li>
                <small>Post-Launch Warranty</small>
                <strong>60 Days Included</strong>
              </li>
            </ul>
            <p className="telemetry-note">
              <Icon name="shield" /> Built with React 19, Python, FastAPI &amp; Azure Cloud
            </p>
          </div>
        }
        description="We architect and engineer custom software applications, intelligent generative AI systems, autonomous voice agents, and resilient cloud architectures built around real enterprise workflows."
        eyebrow="Services & Capabilities"
        title={
          <>
            Software, AI &amp; automation services <span>engineered for operational scale</span>
          </>
        }
      />

      {/* Core Services Grid */}
      <Section id="service-areas">
        <Container>
          <SectionHeader
            description="From strategic system design to full-stack production engineering, we deliver robust solutions that solve complex operational challenges."
            eyebrow="Core Capabilities"
            title="Comprehensive engineering across the digital enterprise"
          />
          <div className="service-grid">
            {coreServices.map((service) => (
              <article className="service-card reveal" key={service.title}>
                <span className="icon-tile">
                  <Icon name={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>
                      <Icon name="check" /> {point}
                    </li>
                  ))}
                </ul>
                <a className="text-link" href={`/contact?type=service&service=${encodeURIComponent(service.type)}`}>
                  Discuss this service <Icon name="arrow" />
                </a>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Problem Solver Tabs */}
      <Section tone="soft">
        <Container>
          <SectionHeader
            description="Select an engineering domain below to see the specific operational bottlenecks we solve and the measurable results you can expect."
            eyebrow="Problem to Solution"
            title="How we solve mission-critical operational challenges"
          />
          <ProblemSolver />
        </Container>
      </Section>

      {/* Engagement Models */}
      <Section>
        <Container>
          <SectionHeader
            align="center"
            description="Choose the collaboration structure that fits your roadmap, budget, and internal team capabilities."
            eyebrow="Flexible Partnership"
            title="Transparent engagement models"
          />
          <div className="card-grid card-grid--3">
            {engagementModels.map((m) => (
              <article className="info-card reveal" key={m.title} style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
                <span className="pill" style={{ width: 'fit-content', fontSize: '0.76rem' }}>
                  {m.badge}
                </span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{m.title}</h3>
                <p>{m.description}</p>
                <ul className="check-list check-list--dark" style={{ marginTop: '0.25rem' }}>
                  {m.points.map((pt) => (
                    <li key={pt}>
                      <Icon name="check" /> {pt}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: '0.75rem' }}>
                  <Button href={m.href} variant="secondary">
                    {m.cta} <Icon name="arrow" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Business Outcomes */}
      <Section tone="soft">
        <Container>
          <SectionHeader
            align="center"
            description="Engineering choices matter only when they create tangible velocity, efficiency, and clarity for your organization."
            eyebrow="Tangible Value"
            title="Technology built around business outcomes"
          />
          <div className="why-grid">
            {outcomes.map((item) => (
              <div className="why-item reveal" key={item.title}>
                <span className="icon-tile icon-tile--soft">
                  <Icon name={item.icon} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Tech Stack Grid */}
      <Section>
        <Container>
          <SectionHeader
            align="center"
            description="We select proven open-source technologies tailored for resilience, maintainability, and enterprise security."
            eyebrow="Technology Foundation"
            title="Modern technologies, applied with discipline"
          />
          <div className="tech-grid">
            {techGroups.map((group) => (
              <div className="tech-card reveal" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Service FAQs */}
      <Section tone="soft">
        <Container>
          <SectionHeader
            align="center"
            description="Common questions about our architectural practices, IP ownership, and delivery guarantees."
            eyebrow="Frequently Asked Questions"
            title="Everything you need to know about working with Amiro Tech"
          />
          <FaqAccordion items={serviceFaqs} />
        </Container>
      </Section>

      <CtaBand
        description="Share your requirements with our lead architects. We will provide an architectural recommendation and clear execution roadmap."
        primary={{ href: '/contact?type=consultation', label: 'Schedule an architecture consultation' }}
        title="Ready to architect a high-performance system for your business?"
      />
    </>
  )
}
