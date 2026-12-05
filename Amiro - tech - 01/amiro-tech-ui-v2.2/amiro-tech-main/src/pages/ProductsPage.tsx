import { Button, Card, Container, CtaBand, Icon, PageHero, Section, SectionHeader } from '../components/common'
import { products } from '../data/site'

export function ProductsPage() {
  const available = products.filter((p) => p.status === 'Available').length
  return (
    <>
      <PageHero
        crumb="Products"
        eyebrow="Products"
        title="Business software products for growing teams."
        lead="Alongside custom development, we build focused products that help businesses digitise operations, automate routine work and improve visibility."
        actions={
          <>
            <Button href="/contact?type=product-demo" size="lg">Request a demo <Icon name="arrow" /></Button>
            <Button href="/contact?type=custom-software" size="lg" variant="secondary">Need something custom?</Button>
          </>
        }
        aside={
          <dl>
            <dt>Available now</dt>
            <dd>{available} product</dd>
            <dt>In development</dt>
            <dd>{products.length - available} products</dd>
            <dt>Built for</dt>
            <dd>Startups, SMBs and mid-sized teams</dd>
          </dl>
        }
      />

      <Section>
        <Container>
          <SectionHeader
            eyebrow="Product line"
            title="Practical systems, not bloated platforms."
            description="Each product focuses on one operational area and is designed for quick adoption, clear workflows and measurable value."
          />
          <div className="grid grid--2" style={{ marginTop: 48 }}>
            {products.map((p, i) => (
              <Card id={p.id} interactive key={p.id} padding="spacious">
                <div className="product">
                  <div className="product__top">
                    <span className="icon-tile"><Icon name={p.icon} /></span>
                    <span className={`badge ${p.status === 'Available' ? 'badge--live' : 'badge--soon'}`}>{p.status}</span>
                  </div>
                  <span className="product__cat">0{i + 1} · {p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <ul className="check-list" style={{ gridTemplateColumns: '1fr 1fr' }}>
                    {p.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <div className="product__foot" style={{ marginTop: 'auto' }}>
                    <Button href={p.href} variant={p.status === 'Available' ? 'primary' : 'secondary'}>
                      {p.cta} <Icon name="arrow" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 24, fontSize: 14 }}>
            Products marked “In development” are not yet generally available. Joining a waitlist or requesting early access does not
            create a purchase or subscription; availability and terms are confirmed separately.
          </p>
        </Container>
      </Section>

      <CtaBand
        title="Need a product demo or a custom solution?"
        description="Start with a focused conversation about your workflow or product requirement."
        primary={{ href: '/contact?type=product-demo', label: 'Request a demo' }}
        secondary={{ href: '/contact?type=custom-software', label: 'Discuss custom software' }}
      />
    </>
  )
}
