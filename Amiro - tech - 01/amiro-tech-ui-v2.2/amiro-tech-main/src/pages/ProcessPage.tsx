import { Button, Container, CtaBand, Icon, PageHero, Section, SectionHeader } from '../components/common'
import { deliverySteps, governance } from '../data/site'

const collaboration = [
  { title: 'Discovery call', text: 'A focused conversation to understand the problem and constraints.' },
  { title: 'Workflow mapping', text: 'We map the current process with the people who run it.' },
  { title: 'Build reviews', text: 'Scheduled demos of working software to review and re-prioritise.' },
  { title: 'Launch support', text: 'Deployment, training and support as your team adopts the system.' },
]

export function ProcessPage() {
  return (
    <>
      <PageHero
        crumb="Process"
        eyebrow="Delivery process"
        title="A clear, reviewable delivery model."
        lead="We guide projects from discovery to launch and ongoing improvement with defined stages, agreed outputs and regular checkpoints."
        actions={
          <>
            <Button href="/contact?type=consultation" size="lg">Start with discovery <Icon name="arrow" /></Button>
            <Button href="/services" size="lg" variant="secondary">View services</Button>
          </>
        }
        aside={
          <dl>
            {deliverySteps.map((s, i) => (
              <div key={s.title}><dt>Stage 0{i + 1}</dt><dd>{s.title}</dd></div>
            ))}
          </dl>
        }
      />

      <Section>
        <Container>
          <SectionHeader
            eyebrow="Stages & outputs"
            title="What happens at each stage — and what you receive."
            description="Each stage reduces uncertainty and ends with agreed outputs before the next begins."
          />
          <ol className="steps-v" style={{ marginTop: 48 }}>
            {deliverySteps.map((s, i) => (
              <li className="steps-v__item" key={s.title}>
                <span className="steps-v__num">0{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p style={{ marginTop: 8 }}>{s.summary}</p>
                </div>
                <div>
                  <p>{s.detail}</p>
                  <div className="tags">{s.outputs.map((o) => <span className="tag" key={o}>{o}</span>)}</div>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SectionHeader eyebrow="Engagement standards" title="Controls built into every engagement." />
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

      <Section tone="soft">
        <Container>
          <SectionHeader eyebrow="Collaboration" title="How you stay involved." description="Clients stay close to the work through structured touchpoints." />
          <ol className="steps steps--4" style={{ marginTop: 48 }}>
            {collaboration.map((c, i) => (
              <li className="step" key={c.title}>
                <span className="step__num">0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <CtaBand title="Ready to start with discovery?" />
    </>
  )
}
