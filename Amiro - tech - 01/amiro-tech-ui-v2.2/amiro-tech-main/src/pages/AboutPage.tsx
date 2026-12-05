import { Button, Card, Container, CtaBand, Icon, PageHero, Section, SectionHeader, type IconName } from '../components/common'
import { office } from '../routes/office'

const principles: { icon: IconName; title: string; text: string }[] = [
  { icon: 'briefcase', title: 'Business first', text: 'We start with the process, users, constraints and goals before choosing tools or writing code.' },
  { icon: 'layers', title: 'Built to fit', text: 'Every system is designed around your workflows and roles — not forced into a generic template.' },
  { icon: 'sparkle', title: 'Practical AI', text: 'We apply AI and Voice AI where it creates clear value, with human handoff where it matters.' },
  { icon: 'monitor', title: 'Clear interfaces', text: 'Simple, modern interfaces that teams can adopt quickly with minimal training.' },
  { icon: 'cloud', title: 'Scalable architecture', text: 'Foundations designed for growth, integration and reliability from day one.' },
  { icon: 'users', title: 'Long-term partnership', text: 'We support and improve systems well beyond the first release.' },
]

export function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About Amiro Tech"
        title="A practical technology partner for digital operations."
        lead="We help businesses replace disconnected, manual processes with dependable software, practical AI and automation — designed around the way their teams actually work."
        actions={
          <>
            <Button href="/contact?type=consultation" size="lg">Discuss your goals <Icon name="arrow" /></Button>
            <Button href="/process" size="lg" variant="secondary">Our process</Button>
          </>
        }
        aside={
          <dl>
            <dt>Company</dt>
            <dd>{office.companyName}</dd>
            <dt>Headquarters</dt>
            <dd>{office.name}, {office.city}</dd>
            <dt>Focus</dt>
            <dd>Custom software · AI · Automation</dd>
          </dl>
        }
      />

      <Section>
        <Container>
          <div className="split">
            <SectionHeader eyebrow="Who we are" title="Why Amiro Tech exists." />
            <div style={{ display: 'grid', gap: 20 }}>
              <p className="lead">
                Amiro Tech is a Bengaluru-based software and AI solutions company. We exist to help businesses replace scattered
                tools and manual handoffs with reliable digital platforms, automation and AI-supported workflows.
              </p>
              <p className="lead">
                Our work combines product thinking, solution architecture, clean interface design and disciplined engineering.
                We move through discovery, design, build, launch and continuous improvement with clear communication at every step.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionHeader eyebrow="How we work" title="Principles that guide every engagement." />
          <div className="grid grid--3" style={{ marginTop: 48 }}>
            {principles.map((p) => (
              <Card key={p.title}>
                <div style={{ display: 'grid', gap: 14 }}>
                  <span className="icon-tile"><Icon name={p.icon} /></span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="split split--even">
            <SectionHeader
              eyebrow="Visit us"
              title="Our office"
              description="We work with clients in India and internationally, in person and remotely."
            />
            <Card padding="spacious">
              <div style={{ display: 'grid', gap: 14 }}>
                <span className="icon-tile"><Icon name="pin" /></span>
                <address style={{ fontStyle: 'normal', color: 'var(--text-2)' }}>
                  <strong style={{ color: 'var(--text)' }}>{office.companyName}</strong>
                  <br />{office.name}
                  <br />{office.street}
                  <br />{office.city}, {office.region} {office.postalCode}, {office.country}
                </address>
                <a className="text-link" href={office.mapUrl} rel="noopener noreferrer" target="_blank">Open in Google Maps <Icon name="external" /></a>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  )
}
