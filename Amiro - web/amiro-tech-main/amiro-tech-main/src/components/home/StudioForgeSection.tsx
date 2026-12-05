import { Container, Section } from '../common'

export function StudioForgeSection() {
  return (
    <Section className="studio-forge-section" spacing="spacious">
      <Container>
        <div className="studio-forge__header">
          <div className="studio-forge__eyebrow">
            <span className="studio-forge__dot" />
            <span>TWO WAYS WE BUILD // STUDIO & FORGE</span>
          </div>
          <h2>From Rapid AI Accelerators to Deep Bespoke Engineering</h2>
          <p>
            Whether you need to rapidly deploy production-tested AI modules or build a complete enterprise platform from the ground up, our dual delivery model guarantees speed, security, and measurable ROI.
          </p>
        </div>

        <div className="studio-forge__grid">
          {/* 1. AMIRO STUDIO */}
          <div className="studio-card">
            <div className="studio-card__header">
              <div className="studio-card__badge studio-card__badge--cyan">
                <span>01 // RAPID DEPLOYMENT</span>
                <strong>AMIRO STUDIO</strong>
              </div>
              <span className="studio-card__speed">Time to Value: 2–4 Weeks</span>
            </div>

            <h3 className="studio-card__title">Pre-Built AI Products &amp; Capability Shelves</h3>
            <p className="studio-card__desc">
              Don’t start from scratch. Tap into our modular, battle-tested AI and automation engines, plug in your private data, and launch production capabilities in weeks.
            </p>

            <div className="studio-card__modules">
              <div className="studio-module">
                <span className="studio-module__icon">🎙️</span>
                <div>
                  <strong>Voice AI Receptionist &amp; Booking Agent</strong>
                  <p>Handles incoming customer inquiries, scheduling, and live CRM routing with human-like 280ms voice responses.</p>
                </div>
              </div>

              <div className="studio-module">
                <span className="studio-module__icon">🧠</span>
                <div>
                  <strong>Enterprise Knowledge Copilot (RAG)</strong>
                  <p>Connects to your company drive, databases, and standard operating procedures with strict zero-hallucination citations.</p>
                </div>
              </div>

              <div className="studio-module">
                <span className="studio-module__icon">📊</span>
                <div>
                  <strong>Laboratory &amp; Equipment IMS</strong>
                  <p>Turnkey compliance, calibration tracking, and audit-ready reporting framework for testing laboratories.</p>
                </div>
              </div>

              <div className="studio-module">
                <span className="studio-module__icon">⚡</span>
                <div>
                  <strong>Autonomous Ops &amp; Triage Bot</strong>
                  <p>Multi-step agent that monitors incoming emails, extracts invoice details, and updates ERP systems automatically.</p>
                </div>
              </div>
            </div>

            <div className="studio-card__action">
              <a href="/products" className="button button--secondary button--full">
                Explore Studio Accelerators →
              </a>
            </div>
          </div>

          {/* 2. AMIRO FORGE */}
          <div className="studio-card studio-card--forge">
            <div className="studio-card__header">
              <div className="studio-card__badge studio-card__badge--gold">
                <span>02 // BESPOKE ENGINEERING</span>
                <strong>AMIRO FORGE</strong>
              </div>
              <span className="studio-card__speed">Time to Value: 6–12 Weeks</span>
            </div>

            <h3 className="studio-card__title">Deep Custom Software &amp; Embedded Engineering</h3>
            <p className="studio-card__desc">
              For unique business problems that demand custom logic, high scalability, and seamless integration with complex legacy enterprise software.
            </p>

            <div className="studio-card__modules">
              <div className="studio-module">
                <span className="studio-module__icon">🛠️</span>
                <div>
                  <strong>Forward-Deployed Engineers (FDEs)</strong>
                  <p>Our senior engineers embed directly with your product and operations teams to co-architect, ship, and support software.</p>
                </div>
              </div>

              <div className="studio-module">
                <span className="studio-module__icon">🔄</span>
                <div>
                  <strong>Legacy Modernization &amp; Migration</strong>
                  <p>Re-platform outdated desktop software, fragile Excel workflows, and monolithic applications into reactive cloud web apps.</p>
                </div>
              </div>

              <div className="studio-module">
                <span className="studio-module__icon">☁️</span>
                <div>
                  <strong>Cloud Architecture &amp; High-Throughput APIs</strong>
                  <p>Resilient microservices, serverless backends, and distributed message queues on AWS or Azure built for high concurrency.</p>
                </div>
              </div>

              <div className="studio-module">
                <span className="studio-module__icon">🛡️</span>
                <div>
                  <strong>Enterprise Data Governance &amp; Private Models</strong>
                  <p>Self-hosted LLMs, fine-tuned domain models, and VPC deployments ensuring client data never trains public AI models.</p>
                </div>
              </div>
            </div>

            <div className="studio-card__action">
              <a href="/contact?type=custom-software" className="button button--primary button--full">
                Initiate a Forge Engagement →
              </a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

