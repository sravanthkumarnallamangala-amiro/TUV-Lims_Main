import { Button, Card, Container, CtaBand, Icon, PageHero, Section, SectionHeader } from '../components/common'
import { serviceGroups } from '../data/services'
import { technology } from '../data/site'

export function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Services"
        title="Software, AI and automation services for real operations."
        lead="We design, build and support custom applications, AI and Voice AI systems, automation and integrations — each one shaped around a specific business problem."
        actions={
          <>
            <Button href="/contact?type=consultation" size="lg">Book a consultation <Icon name="arrow" /></Button>
            <Button href="/process" size="lg" variant="secondary">How we deliver</Button>
          </>
        }
        aside={
          <dl>
            {serviceGroups.map((g, i) => (
              <div key={g.id}>
                <dt>Practice 0{i + 1}</dt>
                <dd><a href={`#${g.id}`}>{g.title}</a></dd>
              </div>
            ))}
          </dl>
        }
      />

      <Section>
        <Container>
          {serviceGroups.map((group, gi) => (
            <div className="service-group" id={group.id} key={group.id}>
              <div className="service-group__intro">
                <p className="eyebrow">Practice 0{gi + 1}</p>
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>
              <div className="service-row">
                {group.services.map((service) => (
                  <Card className="service-card" key={service.title}>
                    <div className="service-card__head">
                      <h3>{service.title}</h3>
                      <a className="text-link" href={service.href}>{service.cta} <Icon name="arrow" /></a>
                    </div>
                    <dl className="service-card__pso">
                      <div><dt>The challenge</dt><dd>{service.problem}</dd></div>
                      <div><dt>What we build</dt><dd>{service.solution}</dd></div>
                      <div><dt>The result</dt><dd>{service.outcome}</dd></div>
                    </dl>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="Technology"
            title="Established technologies your team can maintain."
            description="We choose tools around the needs of your platform, with long-term support and maintainability in mind."
          />
          <div className="tech" style={{ marginTop: 48 }}>
            {technology.map((t) => (
              <div className="tech__cell" key={t.title}>
                <h3><Icon name={t.icon} /> {t.title}</h3>
                <div className="tags">{t.items.map((i) => <span className="tag" key={i}>{i}</span>)}</div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand title="Not sure which service fits?" description="Describe the problem in your own words. We will map it to the right approach and suggest a sensible first step." />
    </>
  )
}
