import { Button, Card, Container, CtaBand, Icon, Section, SectionHeader, type IconName } from '../components/common'
import { ArchitectureVisual, InventoryMock } from '../components/graphics/SiteGraphics'
import { caseStudy, deliverySteps, governance, products, technology } from '../data/site'
import { serviceGroups } from '../data/services'

const practiceIcons: IconName[] = ['code', 'sparkle', 'plug']
const capabilities = ['Custom Software', 'Enterprise Web Apps', 'SaaS Platforms', 'Generative AI', 'Voice AI Agents', 'AI Agents', 'Workflow Automation', 'API Integrations', 'Dashboards & Reporting', 'Cloud Engineering']

export function HomePage() {
  return (
    <>
      {/* 1 — Hero: who we are, what we do, one primary action */}
      <section className="hero">
        <div className="orbs" aria-hidden="true"><i /><i /><i /></div>
        <Container>
          <div className="hero__inner">
            <div>
              <p className="eyebrow">Software · AI · Automation</p>
              <h1 className="hero__title" style={{ marginTop: 20 }}>
                <span className="hero__line" style={{ ['--d' as string]: '0ms' }}>Software and AI,</span>{' '}
                <span className="hero__line" style={{ ['--d' as string]: '120ms' }}>engineered around</span>{' '}
                <span className="hero__line" style={{ ['--d' as string]: '240ms' }}><em>how your business runs.</em></span>
              </h1>
              <p className="hero__lead hero__fade" style={{ ['--d' as string]: '360ms' }}>
                Amiro Tech Solutions designs and builds custom applications, AI assistants, Voice AI agents and
                workflow automation for growing businesses — from discovery to long-term support.
              </p>
              <div className="actions hero__fade" style={{ ['--d' as string]: '480ms' }}>
                <Button className="button--shine" href="/contact?type=consultation" size="lg">
                  Book a consultation <Icon name="arrow" />
                </Button>
                <Button href="/services" size="lg" variant="secondary">
                  Explore services
                </Button>
              </div>
              <div className="hero__meta hero__fade" style={{ ['--d' as string]: '600ms' }}>
                <span><Icon name="pin" /> Bengaluru, India</span>
                <span><Icon name="globe" /> Serving clients globally</span>
                <span><Icon name="shield" /> Private limited company</span>
              </div>
            </div>
            <div className="hero__fade" style={{ ['--d' as string]: '300ms' }}><ArchitectureVisual /></div>
          </div>
        </Container>
      </section>

      {/* 2 — Verifiable company facts */}
      <section className="facts" aria-label="Company facts">
        <Container>
          <dl className="facts__grid">
            <div className="fact"><dt>Registered entity</dt><dd>Amiro Tech Solutions Pvt Ltd</dd></div>
            <div className="fact"><dt>Headquarters</dt><dd>Brigade Tech Park, Bengaluru</dd></div>
            <div className="fact"><dt>Engagement model</dt><dd>End-to-end: discovery to support</dd></div>
            <div className="fact"><dt>Products</dt><dd>1 available · 3 in development</dd></div>
          </dl>
        </Container>
      </section>

      {/* Capabilities ticker */}
      <div className="ticker" aria-label="Capabilities">
        <div className="ticker__track">
          {[0, 1].map((copy) => (
            <ul aria-hidden={copy === 1} key={copy}>
              {capabilities.map((c) => <li key={c}><Icon name="sparkle" />{c}</li>)}
            </ul>
          ))}
        </div>
      </div>

      {/* 3 — Services: three practices */}
      <Section>
        <Container>
          <div className="section-head-row">
            <SectionHeader
              eyebrow="What we do"
              title="Three practices, one delivery team."
              description="We combine product engineering, applied AI and systems integration so solutions work together instead of adding another disconnected tool."
            />
            <a className="text-link" href="/services">All services <Icon name="arrow" /></a>
          </div>
          <div className="grid grid--3">
            {serviceGroups.map((group, i) => (
              <Card interactive key={group.id}>
                <div className="practice">
                  <div className="practice__head">
                    <span className="icon-tile"><Icon name={practiceIcons[i]} /></span>
                    <span className="practice__num">0{i + 1}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul>
                    {group.services.map((service) => (
                      <li key={service.title}>
                        <a href={`/services#${group.id}`}>{service.title}</a>
                        <Icon name="arrow" />
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4 — Proof: featured case study */}
      <Section tone="soft">
        <Container>
          <div className="section-head-row">
            <SectionHeader eyebrow="Featured work" title="From manual records to audit-ready operations." />
            <a className="text-link" href="/case-studies">Read the case study <Icon name="arrow" /></a>
          </div>
          <article className="case">
            <div className="case__body">
              <p className="eyebrow">Case study · {caseStudy.client}</p>
              <h3>{caseStudy.title}</h3>
              <p className="muted">{caseStudy.summary}</p>
              <dl className="case__meta">
                {caseStudy.meta.slice(0, 3).map((m) => (
                  <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>
                ))}
              </dl>
              <ul className="check-list">
                {caseStudy.outcomes.map((o) => <li key={o}>{o}</li>)}
              </ul>
              <div className="actions">
                <Button href="/case-studies" variant="secondary">View case study</Button>
                <Button href="/contact?type=similar-project" variant="ghost">Discuss a similar project <Icon name="arrow" /></Button>
              </div>
            </div>
            <div className="case__visual"><InventoryMock /></div>
          </article>
        </Container>
      </Section>

      {/* 5 — Delivery process + governance */}
      <Section>
        <Container>
          <div className="section-head-row">
            <SectionHeader
              eyebrow="How we deliver"
              title="A structured process with clear checkpoints."
              description="Every engagement follows the same five stages, so scope, progress and quality stay visible to you."
            />
            <a className="text-link" href="/process">Delivery process <Icon name="arrow" /></a>
          </div>
          <ol className="steps">
            {deliverySteps.map((step, i) => (
              <li className="step" key={step.title}>
                <span className="step__num">0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.summary}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SectionHeader
            eyebrow="Engagement standards"
            title="What you can expect on every project."
            description="Practical controls that make delivery predictable and easy to review."
          />
          <div className="gov" style={{ marginTop: 48 }}>
            {governance.map((g) => (
              <div className="gov__item" key={g.title}>
                <span className="icon-tile"><Icon name={g.icon} /></span>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6 — Products */}
      <Section>
        <Container>
          <div className="section-head-row">
            <SectionHeader
              eyebrow="Products"
              title="Software products for everyday operations."
              description="Alongside client projects, we build focused products for teams that need practical tools without enterprise complexity."
            />
            <a className="text-link" href="/products">All products <Icon name="arrow" /></a>
          </div>
          <div className="grid grid--4">
            {products.map((p) => (
              <Card interactive key={p.id}>
                <div className="product">
                  <div className="product__top">
                    <span className="icon-tile"><Icon name={p.icon} /></span>
                    <span className={`badge ${p.status === 'Available' ? 'badge--live' : 'badge--soon'}`}>{p.status}</span>
                  </div>
                  <span className="product__cat">{p.category}</span>
                  <h3>{p.title}</h3>
                  <div className="product__foot" style={{ marginTop: 'auto' }}>
                    <a className="text-link" href={p.href}>{p.cta} <Icon name="arrow" /></a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 7 — Technology */}
      <Section tone="soft">
        <Container>
          <div className="split">
            <SectionHeader
              eyebrow="Technology"
              title="Proven tools, chosen for the job."
              description="We select established, well-supported technologies that your team can maintain — not trends."
            />
            <div className="tech">
              {technology.map((t) => (
                <div className="tech__cell" key={t.title}>
                  <h3><Icon name={t.icon} /> {t.title}</h3>
                  <div className="tags">{t.items.map((i) => <span className="tag" key={i}>{i}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 8 — Conversion */}
      <CtaBand />
    </>
  )
}
