import { Button, Container, Section } from '../common'

export function StudioTeaserSection() {
  return (
    <Section className="studio-teaser-section" spacing="spacious">
      <Container>
        <div className="studio-teaser">
          <div className="studio-teaser__badge">
            <span className="studio-teaser__dot" />
            <span>INTERACTIVE AI STUDIO &amp; ROI SIMULATOR</span>
          </div>

          <div className="studio-teaser__main">
            <div className="studio-teaser__content">
              <h2>Experience Our AI Engines in Action &amp; Model Your ROI</h2>
              <p>
                Test sub-280ms Voice AI agents, inspect deterministic RAG document queries with zero hallucinations, and simulate how many operational hours and budget your team recovers annually.
              </p>
              <div className="studio-teaser__actions">
                <Button href="/ai-studio" size="lg" variant="primary">
                  Launch Interactive AI Studio →
                </Button>
                <Button href="/contact?type=ai-solution" size="lg" variant="secondary">
                  Book Live Architecture Demo
                </Button>
              </div>
            </div>

            <div className="studio-teaser__cards">
              <a href="/ai-studio#voice-sandbox" className="studio-teaser__card">
                <div className="studio-teaser__card-top">
                  <span className="studio-teaser__card-icon">🎙️</span>
                  <span className="studio-teaser__card-tag">LIVE SANDBOX</span>
                </div>
                <h3>Voice AI &amp; RAG Knowledge Copilot</h3>
                <p>Listen to human-like voice responses and test multi-source document queries with verifiable citations.</p>
                <span className="studio-teaser__card-link">Test Live Playground →</span>
              </a>

              <a href="/ai-studio#roi-calculator" className="studio-teaser__card">
                <div className="studio-teaser__card-top">
                  <span className="studio-teaser__card-icon">📊</span>
                  <span className="studio-teaser__card-tag">ROI CALCULATOR</span>
                </div>
                <h3>Enterprise Automation Cost Simulator</h3>
                <p>Adjust team size and manual hours to calculate direct hours recovered and annual savings in seconds.</p>
                <span className="studio-teaser__card-link">Calculate Your ROI →</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

