import { Button, Card, Container, Grid, Section, SectionHeader, Stack } from '../components/common'
import { ProcessHeroVisual } from '../components/visuals'

const deliverySteps = [
  {
    description: 'Clarify the business problem, users, workflow, success criteria, and constraints.',
    title: 'Discovery',
  },
  {
    description: 'Define the right product shape, user flow, features, and implementation roadmap.',
    title: 'Solution Design',
  },
  {
    description: 'Create a scalable technical foundation for data, integrations, AI, and future growth.',
    title: 'Architecture',
  },
  {
    description: 'Build clean, maintainable software with practical engineering discipline.',
    title: 'Development',
  },
  {
    description: 'Validate functionality, usability, edge cases, and business-critical workflows.',
    title: 'Testing',
  },
  {
    description: 'Launch the system, support handover, train users, and monitor adoption.',
    title: 'Deployment',
  },
  {
    description: 'Measure usage, improve workflows, and add features as the business evolves.',
    title: 'Continuous Improvement',
  },
]

const collaborationSteps = [
  {
    title: 'Discovery & Audit',
    timeline: 'Days 1–3',
    description: 'We audit operational bottlenecks, inspect legacy schemas, and quantify target ROI.',
  },
  {
    title: 'Architecture Blueprint',
    timeline: 'Week 1',
    description: 'Review private VPC topologies, data security guardrails, and API integration specifications.',
  },
  {
    title: 'Sprint Demos',
    timeline: 'Weeks 2–4',
    description: 'Hands-on validation of working software, latency benchmarks, and agent tool execution.',
  },
  {
    title: 'Production Handover',
    timeline: 'Week 4–6',
    description: 'Zero-downtime deployment, user onboarding, and continuous telemetry monitoring.',
  },
]

export function ProcessPage() {
  return (
    <>
      <Section className="page-hero" spacing="spacious">
        <Container>
          <div className="inner-hero-layout page-hero__content">
            <Stack gap="xl">
              <Stack gap="lg">
                <p className="page-hero__eyebrow">Process</p>
                <h1 className="page-hero__title">A Clear Delivery Model for Software &amp; AI Projects</h1>
                <p className="page-hero__description">
                  We guide projects from business discovery to launch and continuous improvement
                  with clear ownership, practical architecture, and steady collaboration.
                </p>
              </Stack>
              <div className="home-actions">
                <Button href="/contact?type=consultation" size="lg">
                  Start Discovery
                </Button>
                <Button href="/services" size="lg" variant="secondary">
                  View Services
                </Button>
              </div>
            </Stack>
            <ProcessHeroVisual />
          </div>
        </Container>
      </Section>

      <Section className="page-section">
        <Container>
          <Stack gap="xl">
            <SectionHeader
              description="Each phase reduces uncertainty and moves the project closer to a useful, reliable business system."
              eyebrow="Our Delivery Model"
              title="From discovery to continuous improvement."
            />
            <div className="process-timeline">
              {deliverySteps.map((step, index) => (
                <Card className="process-timeline__item" key={step.title}>
                  <Stack gap="sm">
                    <span className="process-timeline__number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="page-card__title">{step.title}</h2>
                    <p className="page-card__text">{step.description}</p>
                  </Stack>
                </Card>
              ))}
            </div>
          </Stack>
        </Container>
      </Section>

      <Section className="page-section page-section--soft">
        <Container>
          <Stack gap="xl">
            <SectionHeader
              description="Clients stay close to the work through structured checkpoints, reviews, and adoption support."
              eyebrow="Collaboration"
              title="Client Collaboration Timeline"
            />
            <Grid columns={4}>
              {collaborationSteps.map((step) => (
                <Card className="page-card" key={step.title} padding="compact">
                  <Stack gap="sm">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="page-card__marker" />
                      <small style={{ color: '#e7a300', fontFamily: 'var(--font-mono)', fontSize: '0.74rem' }}>{step.timeline}</small>
                    </div>
                    <h2 className="page-card__title" style={{ fontSize: '1.05rem', margin: 0 }}>{step.title}</h2>
                    <p className="page-card__text" style={{ fontSize: '0.82rem', lineHeight: 1.5, margin: 0 }}>{step.description}</p>
                  </Stack>
                </Card>
              ))}
            </Grid>
            <div className="home-actions">
              <Button href="/contact?type=consultation">Discuss Your Project</Button>
              <Button href="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </Stack>
        </Container>
      </Section>
    </>
  )
}
