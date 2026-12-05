import { Container } from '../common'

const badges = [
  { name: 'AWS Cloud', icon: '☁️', desc: 'Enterprise Infrastructure' },
  { name: 'Microsoft Azure', icon: '🔷', desc: 'Secure AI & Cloud' },
  { name: 'OpenAI API', icon: '✦', desc: 'GPT-4o & Fine-tuning' },
  { name: 'Anthropic Claude', icon: '✳', desc: 'Advanced Reasoning & RAG' },
  { name: 'PostgreSQL / pgvector', icon: '🗄️', desc: 'Vector Knowledge Stores' },
  { name: 'FastAPI & Python', icon: '⚡', desc: 'High-Throughput Backends' },
  { name: 'React & TypeScript', icon: '⚛', desc: 'Modern Reactive Frontends' },
  { name: 'Docker & K8s', icon: '📦', desc: 'Containerized Deployment' },
]

export function TrustEcosystem() {
  return (
    <div className="trust-ecosystem">
      <Container>
        <div className="trust-ecosystem__inner">
          <div className="trust-ecosystem__label">
            <span>ENTERPRISE STANDARDS</span>
            <strong>Built for Production Scale &amp; Strict Governance</strong>
          </div>

          <div className="trust-ecosystem__metrics">
            <div className="trust-metric">
              <span className="trust-metric__val">&lt; 300ms</span>
              <span className="trust-metric__label">Voice AI Latency</span>
            </div>
            <div className="trust-metric">
              <span className="trust-metric__val">100%</span>
              <span className="trust-metric__label">Private Data Silos</span>
            </div>
            <div className="trust-metric">
              <span className="trust-metric__val">Zero</span>
              <span className="trust-metric__label">Public Model Training</span>
            </div>
            <div className="trust-metric">
              <span className="trust-metric__val">24/7</span>
              <span className="trust-metric__label">Autonomous Operations</span>
            </div>
          </div>

          <div className="trust-ecosystem__stack">
            <span className="trust-ecosystem__stack-label">TRUSTED TECH STACK &amp; FOUNDATIONAL MODELS:</span>
            <div className="trust-ecosystem__badges">
              {badges.map((b) => (
                <div key={b.name} className="trust-badge">
                  <span className="trust-badge__icon">{b.icon}</span>
                  <div className="trust-badge__text">
                    <strong>{b.name}</strong>
                    <small>{b.desc}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

