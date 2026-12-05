const contactSteps = ['Inquiry', 'Demo', 'Architecture', 'Build plan']
const deliverySteps = ['Discover', 'Design', 'Architect', 'Build', 'Launch']

export function ServicesHeroVisual() {
  return (
    <div className="services-command-hub" aria-label="Amiro production solution architecture">
      {/* Hub Top Bar */}
      <div className="services-command-hub__top">
        <div className="services-command-hub__title">
          <span className="services-command-hub__pulse" />
          <strong>AMIRO PRODUCTION ARCHITECTURE MESH</strong>
        </div>
        <span className="services-command-hub__status">● ACTIVE // 240ms SLA</span>
      </div>

      {/* 4 Architectural Pillars Grid */}
      <div className="services-command-hub__grid">
        {/* Pillar 1: Voice AI */}
        <div className="services-hub-card services-hub-card--cyan">
          <div className="services-hub-card__header">
            <span className="services-hub-card__icon">◉</span>
            <div>
              <strong>Voice AI Telephony</strong>
              <small>&lt; 280ms WebRTC Engine</small>
            </div>
          </div>
          <p>Direct SIP PBX integration, streaming Whisper speech-to-text, and zero-lag neural synthesis.</p>
          <div className="services-hub-card__badge">Sub-300ms Voice SLA</div>
        </div>

        {/* Pillar 2: Multi-Agent AI */}
        <div className="services-hub-card services-hub-card--gold">
          <div className="services-hub-card__header">
            <span className="services-hub-card__icon">✦</span>
            <div>
              <strong>Autonomous Agent Swarm</strong>
              <small>Multi-Model Consensus</small>
            </div>
          </div>
          <p>Deterministic tool calling, document OCR intelligence, and enterprise RAG with zero hallucination.</p>
          <div className="services-hub-card__badge">Zero Public Training</div>
        </div>

        {/* Pillar 3: Custom Software */}
        <div className="services-hub-card services-hub-card--gold">
          <div className="services-hub-card__header">
            <span className="services-hub-card__icon">⌘</span>
            <div>
              <strong>Enterprise Software Core</strong>
              <small>React 19 &amp; Cloud Microservices</small>
            </div>
          </div>
          <p>High-density dashboards, RBAC authentication, and scalable PostgreSQL/Kafka backend pipelines.</p>
          <div className="services-hub-card__badge">99.99% Availability</div>
        </div>

        {/* Pillar 4: Dedicated VPC */}
        <div className="services-hub-card services-hub-card--cyan">
          <div className="services-hub-card__header">
            <span className="services-hub-card__icon">☁</span>
            <div>
              <strong>Dedicated Cloud VPC</strong>
              <small>AWS / Azure Enclave</small>
            </div>
          </div>
          <p>Customer-owned KMS encryption keys, air-gapped on-premise options, and SOC2 aligned security.</p>
          <div className="services-hub-card__badge">100% Data Sovereignty</div>
        </div>
      </div>

      {/* Hub Live Telemetry Stream */}
      <div className="services-command-hub__stream">
        <span className="services-hub-stream-dot" />
        <code>[TELEMETRY] 240ms Median Inference • 100% Dedicated Private VPC • Zero External Egress</code>
      </div>
    </div>
  )
}

export function ProductsHeroVisual() {
  return (
    <div className="products-command-hub" aria-label="Amiro enterprise product ecosystem">
      {/* Hub Top Bar */}
      <div className="products-command-hub__top">
        <div className="products-command-hub__title">
          <span className="products-command-hub__pulse" />
          <strong>AMIRO ENTERPRISE PRODUCT SUITE</strong>
        </div>
        <span className="products-command-hub__status">● 4 PLATFORMS ACTIVE // 99.98% SLA</span>
      </div>

      {/* 4 Flagship Platforms Grid */}
      <div className="products-command-hub__grid">
        {/* Product 1: Voice AI */}
        <div className="products-hub-card products-hub-card--cyan">
          <div className="products-hub-card__header">
            <span className="products-hub-card__icon">🎙️</span>
            <div>
              <strong>Amiro Voice AI</strong>
              <small>&lt; 280ms WebRTC Engine</small>
            </div>
          </div>
          <p>Real-time conversational agents for support, booking, and telephone triage.</p>
          <div className="products-hub-card__badge">Sub-300ms SLA</div>
        </div>

        {/* Product 2: NDT IMS */}
        <div className="products-hub-card products-hub-card--gold">
          <div className="products-hub-card__header">
            <span className="products-hub-card__icon">▥</span>
            <div>
              <strong>NDT Laboratory IMS</strong>
              <small>ISO/IEC 17025 Ready</small>
            </div>
          </div>
          <p>Apparatus calibration tracking, QR certs, and 1-click compliance audits.</p>
          <div className="products-hub-card__badge">ISO 17025 Cleared</div>
        </div>

        {/* Product 3: Smart HRMS */}
        <div className="products-hub-card products-hub-card--gold">
          <div className="products-hub-card__header">
            <span className="products-hub-card__icon">👥</span>
            <div>
              <strong>Smart HR &amp; Workforce</strong>
              <small>Biometric &amp; Geo-Fence</small>
            </div>
          </div>
          <p>Automated punch sync, digital document vaults, and payroll readiness.</p>
          <div className="products-hub-card__badge">GPS Office Match</div>
        </div>

        {/* Product 4: Ops Orchestrator */}
        <div className="products-hub-card products-hub-card--cyan">
          <div className="products-hub-card__header">
            <span className="products-hub-card__icon">↯</span>
            <div>
              <strong>Autonomous Business Ops</strong>
              <small>Multi-System ERP Sync</small>
            </div>
          </div>
          <p>PO ingestion, 3-way invoice match, and self-healing approval pipelines.</p>
          <div className="products-hub-card__badge">Zero-Error Pipeline</div>
        </div>
      </div>

      {/* Hub Live Telemetry Stream */}
      <div className="products-command-hub__stream">
        <span className="products-hub-stream-dot" />
        <code>[TELEMETRY] 4 Production Clusters Active • Dedicated Private VPC • Zero Shared Tenancy</code>
      </div>
    </div>
  )
}

export function AboutHeroVisual() {
  return (
    <div className="about-command-hub" aria-label="Amiro engineering credentials">
      <div className="about-command-hub__top">
        <div className="about-command-hub__title">
          <span className="about-command-hub__pulse" />
          <strong>AMIRO ENGINEERING ETHOS // BENGALURU HQ</strong>
        </div>
        <span className="about-command-hub__status">● SOC-2 &amp; ISO 17025 ALIGNED</span>
      </div>

      <div className="about-command-hub__grid">
        <div className="about-hub-card about-hub-card--gold">
          <div className="about-hub-card__header">
            <span className="about-hub-card__icon">📍</span>
            <div>
              <strong>Bengaluru AI Lab</strong>
              <small>Whitefield Tech Hub</small>
            </div>
          </div>
          <p>Headquartered in India&apos;s primary software corridor with global delivery across US, UK, and APAC.</p>
        </div>

        <div className="about-hub-card about-hub-card--cyan">
          <div className="about-hub-card__header">
            <span className="about-hub-card__icon">🛡️</span>
            <div>
              <strong>Zero-Drift Architecture</strong>
              <small>Deterministic Consensus</small>
            </div>
          </div>
          <p>Zero hallucinations, mathematically checked financial spreading, and hard audit lockouts.</p>
        </div>

        <div className="about-hub-card about-hub-card--cyan">
          <div className="about-hub-card__header">
            <span className="about-hub-card__icon">🔐</span>
            <div>
              <strong>100% Private Cloud</strong>
              <small>Customer KMS Keys</small>
            </div>
          </div>
          <p>Zero public LLM training. Complete intellectual property, weights, and data sovereignty.</p>
        </div>

        <div className="about-hub-card about-hub-card--gold">
          <div className="about-hub-card__header">
            <span className="about-hub-card__icon">🤝</span>
            <div>
              <strong>Forward-Deployed</strong>
              <small>Embedded Senior Engineers</small>
            </div>
          </div>
          <p>We co-create alongside your developers, running daily standups and live APM telemetry.</p>
        </div>
      </div>

      <div className="about-command-hub__stream">
        <span className="about-hub-stream-dot" />
        <code>[CORE VALUES] 100% Client Code Ownership • Zero Public Model Training • Dedicated Private Enclaves</code>
      </div>
    </div>
  )
}

export function ContactHeroVisual() {
  return (
    <div aria-hidden="true" className="inner-hero-visual inner-hero-visual--contact">
      <div className="inner-hero-visual__grid" />
      <div className="hero-scene hero-scene--contact">
        <div className="hero-scene__contact-network"><span /><span /><span /><span /></div>
        <div className="hero-scene__globe"><span /><span /><span /></div>
        <div className="hero-scene__inbox">
          <i className="hero-scene__inbox-indicator" />
          <span>New inquiry</span>
          <strong>Project / Product Demo</strong>
        </div>
        <div className="hero-scene__message-cycle">
          <span>New project inquiry</span><span>Demo request</span>
        </div>
        <div className="hero-scene__response-flow">
          {contactSteps.map((step) => <span key={step}>{step}</span>)}
        </div>
        <div className="hero-scene__sla">
          <i /><strong>24h</strong><span>Response target</span>
        </div>
      </div>
    </div>
  )
}

export function ProcessHeroVisual() {
  return (
    <div aria-hidden="true" className="inner-hero-visual inner-hero-visual--process">
      <div className="inner-hero-visual__grid" />
      <div className="hero-scene hero-scene--process">
        <div className="hero-scene__delivery-platform">
          <span />
          <span />
          <span />
        </div>
        <div className="hero-scene__delivery-core">
          <span>Delivery Model</span>
          <strong>Clear path from problem to platform</strong>
        </div>
        <div className="hero-scene__delivery-steps">
          {deliverySteps.map((step, index) => (
            <span key={step}>
              <i>{String(index + 1).padStart(2, '0')}</i>
              {step}
            </span>
          ))}
        </div>
        <span className="hero-scene__suite-line hero-scene__suite-line--one" />
      </div>
    </div>
  )
}

export function CaseStudyHeroVisual() {
  return (
    <div className="casestudies-command-hub" aria-label="Amiro enterprise case study telemetry">
      <div className="casestudies-command-hub__top">
        <div className="casestudies-command-hub__title">
          <span className="casestudies-command-hub__pulse" />
          <strong>VERIFIED CLIENT IMPACT METRICS</strong>
        </div>
        <span className="casestudies-command-hub__status">● 100% AUDIT CLEARED</span>
      </div>

      <div className="casestudies-command-hub__grid">
        <div className="casestudies-hub-card casestudies-hub-card--gold">
          <strong>98.6%</strong>
          <small>Calibration Accuracy</small>
          <p>Scientech NDT Lab (ISO 17025)</p>
        </div>

        <div className="casestudies-hub-card casestudies-hub-card--cyan">
          <strong>82%</strong>
          <small>Faster Processing</small>
          <p>Apex Global Logistics Agent Swarm</p>
        </div>

        <div className="casestudies-hub-card casestudies-hub-card--cyan">
          <strong>260ms</strong>
          <small>Voice Telephony SLA</small>
          <p>Vitalis Healthcare 24/7 Receptionist</p>
        </div>

        <div className="casestudies-hub-card casestudies-hub-card--gold">
          <strong>94%</strong>
          <small>Underwriting Speedup</small>
          <p>FinCorp BFSI Financial Spreading</p>
        </div>
      </div>

      <div className="casestudies-command-hub__stream">
        <span className="casestudies-hub-stream-dot" />
        <code>[VERIFIED PROGRESS] 100% In-Production Systems • Zero Failed Audits • Dedicated VPC Silos</code>
      </div>
    </div>
  )
}

export function AiStudioHeroVisual() {
  return (
    <div className="aistudio-command-hub" aria-label="Amiro AI Studio live neural pipeline matrix">
      {/* Hub Top Bar */}
      <div className="aistudio-command-hub__top">
        <div className="aistudio-command-hub__title">
          <span className="aistudio-command-hub__pulse" />
          <strong>LIVE AI ENGINE MATRIX // v4.2 KERNEL</strong>
        </div>
        <span className="aistudio-command-hub__status">● ACTIVE // 268ms WebRTC</span>
      </div>

      {/* 4 Interactive Engine Pillars Grid */}
      <div className="aistudio-command-hub__grid">
        {/* Pillar 1: Voice AI Telephony with Animated Equalizer Waveform */}
        <div className="aistudio-hub-card aistudio-hub-card--cyan">
          <div className="aistudio-hub-card__header">
            <span className="aistudio-hub-card__icon">🎙️</span>
            <div>
              <strong>Voice AI Streaming</strong>
              <small>WebRTC &lt; 280ms</small>
            </div>
          </div>
          <div className="aistudio-hub-wave" aria-hidden="true">
            <span style={{ animationDelay: '0ms' }} />
            <span style={{ animationDelay: '150ms' }} />
            <span style={{ animationDelay: '300ms' }} />
            <span style={{ animationDelay: '450ms' }} />
            <span style={{ animationDelay: '200ms' }} />
            <span style={{ animationDelay: '350ms' }} />
            <span style={{ animationDelay: '100ms' }} />
            <span style={{ animationDelay: '250ms' }} />
          </div>
          <p>Real-time speech inference with streaming Whisper and human-like neural voice synthesis.</p>
          <div className="aistudio-hub-card__badge">268ms Median Latency</div>
        </div>

        {/* Pillar 2: Deterministic RAG */}
        <div className="aistudio-hub-card aistudio-hub-card--gold">
          <div className="aistudio-hub-card__header">
            <span className="aistudio-hub-card__icon">🧠</span>
            <div>
              <strong>Deterministic RAG</strong>
              <small>Zero-Hallucination Search</small>
            </div>
          </div>
          <div className="aistudio-hub-metric">
            <span className="aistudio-hub-metric__val">14 docs</span>
            <span className="aistudio-hub-metric__sub">searched in 340ms</span>
          </div>
          <p>Cryptographic citations across private PDFs and databases with strict guardrails.</p>
          <div className="aistudio-hub-card__badge">100% Verifiable Source</div>
        </div>

        {/* Pillar 3: Multi-Agent Swarm */}
        <div className="aistudio-hub-card aistudio-hub-card--gold">
          <div className="aistudio-hub-card__header">
            <span className="aistudio-hub-card__icon">🤖</span>
            <div>
              <strong>Autonomous Swarm</strong>
              <small>Multi-Model Consensus</small>
            </div>
          </div>
          <div className="aistudio-hub-metric">
            <span className="aistudio-hub-metric__val">Step 3/4</span>
            <span className="aistudio-hub-metric__sub">Consensus verified</span>
          </div>
          <p>Collaborative multi-agent execution pipeline with automated tool calling and ERP actions.</p>
          <div className="aistudio-hub-card__badge">Autonomous Execution</div>
        </div>

        {/* Pillar 4: ROI Value Engine */}
        <div className="aistudio-hub-card aistudio-hub-card--cyan">
          <div className="aistudio-hub-card__header">
            <span className="aistudio-hub-card__icon">📊</span>
            <div>
              <strong>ROI Value Engine</strong>
              <small>Operational Impact</small>
            </div>
          </div>
          <div className="aistudio-hub-metric">
            <span className="aistudio-hub-metric__val">195 hrs/wk</span>
            <span className="aistudio-hub-metric__sub">Recovered by 25-person team</span>
          </div>
          <p>Interactive cost recovery and labor velocity modeling with transparent formulas.</p>
          <div className="aistudio-hub-card__badge">$48,700+ Saved / Year</div>
        </div>
      </div>

      {/* Hub Live Telemetry Stream */}
      <div className="aistudio-command-hub__stream">
        <span className="aistudio-hub-stream-dot" />
        <code>[AI KERNEL] Llama-3.3 + Streaming Whisper Active • Private VPC Silo • Zero Public Training</code>
      </div>
    </div>
  )
}
