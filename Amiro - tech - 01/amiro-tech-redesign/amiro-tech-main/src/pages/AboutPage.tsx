import { Icon, type IconName } from '../components/brand/Icon'
import { Button, Container, Section, SectionHeader } from '../components/common'
import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'

const coreValues: { title: string; desc: string; icon: IconName }[] = [
  {
    title: 'Business-First Architecture',
    desc: 'We start with your business model, operational constraints, and daily user habits before selecting tools or writing code.',
    icon: 'target',
  },
  {
    title: 'Disciplined Engineering',
    desc: 'We favor clean, typed architectures (React, Python, PostgreSQL, Docker) that your in-house team can easily maintain and extend.',
    icon: 'code',
  },
  {
    title: 'Radical Transparency',
    desc: 'Bi-weekly live staging demos, direct senior engineer communications, and 100% private Git repository access from day one.',
    icon: 'shield',
  },
  {
    title: 'Long-Term Partnership',
    desc: 'We support our platforms well beyond launch with automated telemetry, security updates, and a 60-day post-launch warranty.',
    icon: 'heart',
  },
]

const enterpriseStandards = [
  {
    title: '100% Client Code & IP Ownership',
    desc: 'Full intellectual property transfer upon project delivery. No recurring vendor lock-in or proprietary runtime fees.',
  },
  {
    title: 'Security & Compliance by Default',
    desc: 'Role-based access control (RBAC), end-to-end data encryption in transit and at rest, and OWASP-compliant practices.',
  },
  {
    title: 'Sub-400ms High-Performance APIs',
    desc: 'Asynchronous Python/FastAPI architectures engineered for snappy responses and minimal server infrastructure overhead.',
  },
  {
    title: 'Audit & Compliance Traceability',
    desc: 'Complete immutable audit trails, change logs, and automated compliance reports built directly into every operational system.',
  },
]

const aboutStats = [
  { label: 'Engineering Hub', val: 'Bangalore' },
  { label: 'Average Client Rating', val: '4.9 / 5.0' },
  { label: 'Production Uptime', val: '99.8%' },
  { label: 'Post-Launch Warranty', val: '60 Days' },
]

export function AboutPage() {
  return (
    <>
      <PageHero
        actions={
          <>
            <Button href="/contact?type=consultation" size="lg">
              Discuss your goals <Icon name="arrow" />
            </Button>
            <Button href="/services" size="lg" variant="secondary">
              Explore our services
            </Button>
          </>
        }
        description="Amiro Tech Solutions is a specialized software and AI engineering partner headquartered in Bangalore, India. We architect custom business software, conversational voice systems, and automated operations that modern enterprises rely on every day."
        eyebrow="About Amiro Tech Solutions"
        extra={
          <ul className="hero__trust">
            <li><Icon name="check" /> Bangalore HQ · Global Delivery</li>
            <li><Icon name="check" /> Enterprise Web &amp; AI Systems</li>
            <li><Icon name="check" /> 100% Code Ownership</li>
          </ul>
        }
        title={
          <>
            Engineering software &amp; AI platforms <span>with calm precision &amp; deep care</span>
          </>
        }
      />

      {/* Stats Bar */}
      <Section className="section--compact">
        <Container>
          <div className="stats__grid reveal">
            {aboutStats.map((st) => (
              <div key={st.label}>
                <dt>{st.label}</dt>
                <dd>{st.val}</dd>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Core Values */}
      <Section>
        <Container>
          <SectionHeader
            description="Our culture and delivery standards are shaped around building software that delivers genuine operational control and measurable ROI."
            eyebrow="Our Principles"
            title="What sets Amiro Tech apart"
          />
          <div className="card-grid card-grid--4">
            {coreValues.map((v, index) => (
              <article className="info-card reveal" key={v.title}>
                <span className="info-card__number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Enterprise Standards */}
      <Section tone="soft">
        <Container>
          <div className="split">
            <div>
              <SectionHeader
                description="Whether building an enterprise inventory system for NDT testing labs or an autonomous voice AI agent, we uphold rigorous standards for security, data integrity, and architectural resilience."
                eyebrow="Engineering Rigor"
                title="Built for enterprise reliability from the first commit"
              />
              <div className="actions">
                <Button href="/contact?type=consultation">
                  Schedule technical consultation <Icon name="arrow" />
                </Button>
                <Button href="/process" variant="secondary">
                  Review our 5-phase process
                </Button>
              </div>
            </div>

            <div className="why-grid why-grid--2">
              {enterpriseStandards.map((item) => (
                <div className="why-item why-item--card reveal" key={item.title}>
                  <span className="icon-tile icon-tile--soft">
                    <Icon name="shield" />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        description="Tell us about your business challenge or AI initiative. We will provide an architectural recommendation and clear execution roadmap."
        primary={{ href: '/contact?type=consultation', label: 'Book a strategy session' }}
        title="Let's build a platform your entire organization can rely on."
      />
    </>
  )
}
