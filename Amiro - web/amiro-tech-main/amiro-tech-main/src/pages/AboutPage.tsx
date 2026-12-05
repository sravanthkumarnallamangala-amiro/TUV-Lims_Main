import { Button, Card, Container, Section, Stack } from '../components/common'
import { AboutHeroVisual } from '../components/visuals'

const PHILOSOPHY_PILLARS = [
  {
    icon: '⚡',
    badge: 'OPERATIONAL VALUE',
    title: 'Calm Engineering Over AI Hype',
    description:
      'We never deploy AI for novelty. Every model, vector index, and pipeline is selected strictly because it eliminates measurable operational friction, reduces latency, and delivers quantified ROI.',
  },
  {
    icon: '🛡️',
    badge: 'ACCURACY GUARANTEE',
    title: 'Deterministic Rigor & Zero Hallucinations',
    description:
      'Enterprise operations cannot tolerate fabricated data. We enforce deterministic mathematical solvers, schema validation guardrails, and multi-agent consensus checks on every automated output.',
  },
  {
    icon: '🔐',
    badge: 'DATA SOVEREIGNTY',
    title: '100% Dedicated Private Cloud Silos',
    description:
      'Your proprietary business intelligence, financial filings, and customer interactions never train public models. We deploy within customer-owned KMS silos or air-gapped on-premise infrastructure.',
  },
  {
    icon: '🤝',
    badge: 'COLLABORATIVE OWNERSHIP',
    title: 'Forward-Deployed Engineers in Bangalore',
    description:
      'Rather than passing static requirements across distant timezones, our senior Bangalore architects embed directly with your product leadership, participating in daily standups and live telemetry audits.',
  },
]

const ROADMAP_STEPS = [
  {
    num: '01',
    title: 'Operational Root-Cause Audit',
    timeline: 'Week 1',
    desc: 'We shadow human operators, inspect paper records, and audit legacy database schemas to map exact friction points and quantify baseline costs.',
  },
  {
    num: '02',
    title: 'System Architecture & Blueprint',
    timeline: 'Week 2',
    desc: 'We architect isolated private VPC topologies, configure customer KMS keys, and design deterministic multi-agent state machines.',
  },
  {
    num: '03',
    title: 'High-Velocity Prototyping',
    timeline: 'Weeks 3–4',
    desc: 'We stand up isolated sandboxes, fine-tune open-weight models (Llama-3.3, streaming Whisper), and build modern React 19 dashboards.',
  },
  {
    num: '04',
    title: 'Multi-Vector Verification',
    timeline: 'Week 5',
    desc: 'We stress-test with parallel shadow runs, adversarial fault injections, and third-party ISO/IEC 17025, HIPAA, and SOC-2 compliance clearing.',
  },
  {
    num: '05',
    title: 'Forward-Deployed Scaling',
    timeline: 'Ongoing',
    desc: 'Our Bangalore engineers remain embedded to monitor live telemetry, enforce sub-300ms latency budgets, and guarantee 99.99% uptime.',
  },
]

const ABOUT_GUARANTEES = [
  {
    num: '01',
    title: '100% Client Code & IP Ownership',
    desc: 'Everything we engineer—from database schemas and custom model fine-tunes to frontend interfaces—is 100% owned by your organization with zero vendor lock-in.',
  },
  {
    num: '02',
    title: 'Sub-300ms SLA Performance',
    desc: 'Human conversation breaks down with awkward pauses. We mathematically optimize our WebRTC voice streams and vector lookups to stay under 300 milliseconds.',
  },
  {
    num: '03',
    title: 'Zero Public Model Training',
    desc: 'We enforce zero-retention policies across all LLM inference endpoints. Your data, customer audio, and operational logs are never used to train public foundation models.',
  },
  {
    num: '04',
    title: 'Self-Healing System Resilience',
    desc: 'Production systems must withstand network faults. We build idempotent Kafka queues, Redis caching, and automated failover clustering into every layer.',
  },
  {
    num: '05',
    title: 'Regulatory Audit Readiness',
    desc: 'From ISO/IEC 17025 laboratory standards to HIPAA and SOC-2 Type II, our platforms include immutable cryptographic hash chains and 1-click audit exports.',
  },
  {
    num: '06',
    title: 'Forward-Deployed Partnership',
    desc: 'We are long-term engineering partners, not transactional consultancies. We remain embedded post-deployment to guarantee continuous operational excellence.',
  },
]

export function AboutPage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <Section className="page-hero about-premium-hero" spacing="spacious">
        <Container>
          <div className="about-premium-hero__layout">
            <div className="about-premium-hero__content">
              <p className="about-premium-hero__eyebrow">
                <span className="navbar__badge-dot" />
                <span className="about-hero-eyebrow-text">ABOUT AMIRO TECH • BENGALURU AI ENGINEERING LAB</span>
              </p>
              <h1 className="about-hero-h1">
                <strong className="text-shimmer">Engineering the Intelligent</strong>
                <span className="hero-h1-sub">Enterprise Foundation</span>
              </h1>
              <p className="about-premium-hero__description">
                Amiro Tech is an enterprise AI engineering partner headquartered in Bengaluru. We combine deep systems rigor with practical operational understanding to build autonomous multi-agents, sub-300ms Voice AI, and custom software platforms that run real businesses.
              </p>

              <div className="services-hero-trust-strip">
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>Bengaluru AI Engineering Hub</span>
                </div>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>100% Dedicated Private VPC Silos</span>
                </div>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>Sub-300ms SLA Guaranteed</span>
                </div>
              </div>

              <div className="about-premium-hero__actions">
                <Button href="/contact?type=consultation" size="lg">
                  Initiate an Architecture Review <span aria-hidden="true">→</span>
                </Button>
                <Button href="/case-studies" size="lg" variant="secondary">
                  Explore Verified Client Work
                </Button>
              </div>
            </div>

            <AboutHeroVisual />
          </div>
        </Container>
      </Section>

      {/* 2. GLOBAL HEADQUARTERS & STANDARDS STRIP */}
      <div className="about-clocks-bar">
        <div className="about-clock-item">
          <span>📍 Central Lab:</span> Bengaluru (Whitefield Innovation Corridor)
        </div>
        <div className="about-clock-item">
          <span>⚡ Global Deployments:</span> North America • Europe • Middle East • APAC
        </div>
        <div className="about-clock-item">
          <span>🛡️ Compliance:</span> SOC-2 Aligned • ISO 17025 Ready • HIPAA Verified
        </div>
      </div>

      {/* 3. CORE PHILOSOPHY & OPERATING TENETS */}
      <Section className="page-section" spacing="spacious">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">OUR PHILOSOPHY</div>
            <h2>Built on Technical Discipline, Not Speculation</h2>
            <p>Why scaling enterprises trust Amiro Tech to design, build, and operate mission-critical AI systems.</p>
          </header>

          <div className="about-philosophy-grid">
            {PHILOSOPHY_PILLARS.map((p) => (
              <div key={p.title} className="about-philosophy-card border-beam">
                <div className="philosophy-card-top">
                  <span className="philosophy-icon">{p.icon}</span>
                  <span className="philosophy-badge">{p.badge}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. 5-STAGE DELIVERY METHODOLOGY */}
      <Section className="page-section page-section--soft" spacing="spacious">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">DELIVERY METHODOLOGY</div>
            <h2>From Complex Challenge to Scalable Production</h2>
            <p>A transparent, milestone-driven engineering lifecycle that guarantees measurable business results.</p>
          </header>

          <div className="about-roadmap">
            {ROADMAP_STEPS.map((step) => (
              <div key={step.num} className="about-roadmap-step border-beam">
                <div className="about-roadmap-step__num">
                  <span>{step.num}</span>
                  <small>{step.timeline}</small>
                </div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. ENTERPRISE GUARANTEES */}
      <Section className="page-section" spacing="spacious">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">ENTERPRISE STANDARDS</div>
            <h2>The Amiro Operational Commitments</h2>
            <p>Every platform we engineer is backed by contractual security guarantees and forward-deployed support.</p>
          </header>

          <div className="about-guarantees-grid">
            {ABOUT_GUARANTEES.map((g) => (
              <div key={g.title} className="about-guarantee-box">
                <span className="about-guarantee-num">{g.num}</span>
                <h4>{g.title}</h4>
                <p>{g.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. FINAL CALL TO ACTION */}
      <Section className="final-cta" spacing="spacious" tone="soft">
        <Container>
          <Card className="final-cta__panel" padding="spacious">
            <Stack className="final-cta__content" gap="xl">
              <Stack gap="md">
                <p className="final-cta__eyebrow">Start the Journey</p>
                <h2 className="final-cta__title">Ready to Architect Your Enterprise AI Foundation?</h2>
                <p className="final-cta__description">
                  Schedule a technical discovery session with our senior engineers in Bengaluru to discuss your architecture, data constraints, and expected operational ROI.
                </p>
              </Stack>
              <div className="home-actions">
                <Button href="/contact?type=consultation" size="lg">
                  Book an AI Architecture Session →
                </Button>
                <Button href="/products" size="lg" variant="secondary">
                  Explore Pre-Built Platforms
                </Button>
              </div>
            </Stack>
          </Card>
        </Container>
      </Section>
    </>
  )
}
