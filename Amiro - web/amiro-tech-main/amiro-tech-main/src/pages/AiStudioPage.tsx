import { Button, Container, Section } from '../components/common'
import {
  AiExperienceStudio,
  AiRoiCalculator,
  FinalCTASection,
  StudioForgeSection,
  TrustEcosystem,
} from '../components/home'
import { AiStudioHeroVisual } from '../components/visuals'

export function AiStudioPage() {
  return (
    <>
      <Section className="page-hero ai-studio-page-hero" spacing="spacious">
        <Container>
          <div className="inner-hero-layout page-hero__content">
            <div className="stack gap-xl">
              <div className="stack gap-lg">
                <p className="page-hero__eyebrow">
                  <span className="navbar__badge-dot" />
                  <span>INTERACTIVE AI STUDIO &amp; ROI SIMULATOR</span>
                </p>
                <h1 className="page-hero__title">
                  Experience Production AI in Action &amp; Model Your Return
                </h1>
                <p className="page-hero__description">
                  Test sub-280ms Voice AI agents, query deterministic RAG enterprise knowledge engines with audited citations, preview autonomous multi-agent pipelines, and calculate your operational hours and cost savings.
                </p>
              </div>

              <div className="home-actions">
                <Button href="#ai-studio" size="lg" variant="primary">
                  Launch Interactive Sandbox ↓
                </Button>
                <Button href="#roi-calculator" size="lg" variant="secondary">
                  Open ROI Simulator ↓
                </Button>
              </div>

              <div className="ai-studio-hero__chips">
                <span className="ai-studio-hero__chip">
                  <i>⚡</i> Sub-280ms Voice Streaming
                </span>
                <span className="ai-studio-hero__chip">
                  <i>🛡️</i> Zero-Hallucination Citations
                </span>
                <span className="ai-studio-hero__chip">
                  <i>🔒</i> Dedicated Private VPC Silos
                </span>
                <span className="ai-studio-hero__chip">
                  <i>📈</i> Audited Operational ROI
                </span>
              </div>
            </div>

            <AiStudioHeroVisual />
          </div>
        </Container>
      </Section>

      {/* 1. Live Interactive AI Sandbox */}
      <AiExperienceStudio />

      {/* 2. Dual Build Engine: Studio Accelerators vs Forge Bespoke */}
      <StudioForgeSection />

      {/* 3. Interactive ROI & Cost Recovery Simulator */}
      <div id="roi-calculator">
        <AiRoiCalculator />
      </div>

      {/* 4. Telemetry, Security & SLA Architecture */}
      <TrustEcosystem />

      {/* 5. Direct Conversion CTA */}
      <FinalCTASection />
    </>
  )
}

