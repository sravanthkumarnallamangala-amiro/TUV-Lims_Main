import { Icon } from '../brand/Icon'
import { openChat } from '../chat/ChatWidget'
import { Button, Container } from '../common'

function MetricBadge({ label, value, delta, positive = true }: { label: string; value: string; delta: string; positive?: boolean }) {
  return (
    <div className="hero-metric">
      <small>{label}</small>
      <strong>{value}</strong>
      <em className={positive ? 'hero-metric__delta--up' : 'hero-metric__delta--down'}>{delta}</em>
    </div>
  )
}

function HeroVisual() {
  const bars = [38, 56, 44, 72, 60, 88, 76]
  return (
    <div aria-hidden="true" className="hero-visual">
      <div className="hero-visual__window">
        <div className="hero-visual__bar"><i /><i /><i /><span>operations overview · sample data</span></div>
        <div className="hero-visual__body">
          <div className="hero-visual__kpis">
            <MetricBadge label="Workflows automated" value="128+" delta="▲ 24%" positive />
            <MetricBadge label="Avg. response time" value="< 380ms" delta="▼ 73%" positive />
            <MetricBadge label="Records in sync" value="99.9%" delta="● Live" positive />
          </div>
          <div className="hero-visual__chart">
            {bars.map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
          </div>
          <ul className="hero-visual__flow">
            <li><Icon name="database" /> Data</li>
            <li><Icon name="brain" /> AI layer</li>
            <li><Icon name="workflow" /> Automation</li>
            <li><Icon name="chart" /> Insights</li>
          </ul>
        </div>
      </div>
      <div className="hero-visual__chat">
        <div className="hero-visual__chat-head"><Icon name="sparkle" /> Amiro AI</div>
        <p className="hero-visual__bubble hero-visual__bubble--user">Can you automate our approvals?</p>
        <p className="hero-visual__bubble">Yes. We connect approvals, routing and system updates with a human in the loop.</p>
      </div>
      <div className="hero-visual__badge"><Icon name="mic" /><div><strong>Voice AI agent</strong><small>Booking confirmed · 00:42</small></div></div>
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="hero">
      <div aria-hidden="true" className="hero__grid" />
      <div aria-hidden="true" className="hero__glow hero__glow--a" />
      <div aria-hidden="true" className="hero__glow hero__glow--b" />
      <div aria-hidden="true" className="hero__glow hero__glow--c" />
      <Container>
        <div className="hero__layout">
          <div className="hero__content">
            <p className="pill"><span className="pill__dot" /> Software · AI · Automation · Bengaluru, serving globally</p>
            <h1 className="hero__title">
              Software &amp; AI that moves your{' '}
              <span className="hero__title-gradient">business forward.</span>
            </h1>
            <p className="lead">Amiro Tech Solutions builds custom applications, enterprise AI assistants, Voice AI agents and workflow automation — designed around how your teams actually work.</p>
            <div className="actions">
              <Button href="/contact?type=consultation" size="lg">Book a strategy call <Icon name="arrow" /></Button>
              <Button onClick={() => openChat()} size="lg" variant="secondary"><Icon name="sparkle" /> Chat with Amiro AI</Button>
            </div>
            <ul className="hero__trust" aria-label="Why teams choose Amiro">
              {['Business-first discovery', 'Production-ready AI', 'Response within 24 hours'].map(item => (
                <li key={item}><Icon name="check" /> {item}</li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </Container>
    </section>
  )
}
