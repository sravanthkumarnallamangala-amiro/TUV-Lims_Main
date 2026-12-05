import { Button, Card, Container, CtaBand, Icon, PageHero, Section, SectionHeader } from '../components/common'
import { InventoryMock } from '../components/graphics/SiteGraphics'
import { caseStudy } from '../data/site'

export function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumb="Case study"
        eyebrow={`Case study · ${caseStudy.client}`}
        title="Inventory and compliance management for an NDT laboratory."
        lead={caseStudy.summary}
        actions={
          <>
            <Button href="/contact?type=similar-project" size="lg">Discuss a similar project <Icon name="arrow" /></Button>
            <Button href="/products#ims" size="lg" variant="secondary">See the product</Button>
          </>
        }
      />

      <Section className="section--compact">
        <Container>
          <dl className="kv">
            {caseStudy.meta.map((m) => (
              <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section className="section--compact" style={{ paddingTop: 16 }}>
        <Container>
          <div className="psr">
            <Card><span className="psr__label">01 · The challenge</span><h3>Scattered records</h3><p>{caseStudy.problem}</p></Card>
            <Card><span className="psr__label">02 · What we built</span><h3>One traceable platform</h3><p>{caseStudy.solution}</p></Card>
            <Card><span className="psr__label">03 · The result</span><h3>Audit-ready by default</h3><p>{caseStudy.outcome}</p></Card>
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <div className="split split--even">
            <div style={{ display: 'grid', gap: 28 }}>
              <SectionHeader eyebrow="Outcomes" title="What changed for the team." />
              <ul className="check-list">
                {caseStudy.outcomes.map((o) => <li key={o}>{o}</li>)}
              </ul>
              <p className="muted" style={{ fontSize: 14 }}>
                Outcomes are described qualitatively. Detailed metrics can be shared on request, subject to client approval.
              </p>
            </div>
            <InventoryMock />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid--2">
            <Card padding="spacious">
              <p className="eyebrow">Lessons learned</p>
              <ul className="check-list" style={{ marginTop: 20 }}>
                {caseStudy.lessons.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </Card>
            <Card padding="spacious">
              <p className="eyebrow">Planned enhancements</p>
              <ul className="check-list" style={{ marginTop: 20 }}>
                {caseStudy.roadmap.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </Card>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Facing a similar operational challenge?"
        primary={{ href: '/contact?type=similar-project', label: 'Discuss your project' }}
        secondary={{ href: '/process', label: 'How we deliver' }}
      />
    </>
  )
}
