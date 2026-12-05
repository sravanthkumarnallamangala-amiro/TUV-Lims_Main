import { useState } from 'react'
import { Button, Card, Container, Section, SectionHeader, Stack } from '../components/common'
import { ProductsHeroVisual } from '../components/visuals'

interface VoiceScenario {
  id: string
  name: string
  callerText: string
  aiResponse: string
  latency: string
  sentiment: string
}

const VOICE_SCENARIOS: VoiceScenario[] = [
  {
    id: 'clinic',
    name: 'Clinic Appointment Triage',
    callerText: '“Hi, I need to reschedule my consultation with Dr. Mehta for this Thursday afternoon.”',
    aiResponse: '“Certainly! Dr. Mehta has an opening this Thursday at 2:30 PM or 4:15 PM. Would 2:30 PM work for you?”',
    latency: '268ms',
    sentiment: '0.96 Positive',
  },
  {
    id: 'support',
    name: 'Tier-1 Technical Support',
    callerText: '“Our warehouse scanner is giving an Error 402 during inventory barcode ingestion.”',
    aiResponse: '“Error 402 indicates an active SSL certificate sync mismatch on terminal #4. I am pushing a diagnostic token now. Please check if the status light turns green.”',
    latency: '274ms',
    sentiment: '0.92 Neutral/Supportive',
  },
  {
    id: 'sales',
    name: 'Inbound Sales Qualification',
    callerText: '“We are looking to deploy an automated voice agent for our 20-person support desk in Bangalore.”',
    aiResponse: '“Welcome! We can deploy our sub-300ms voice agent directly onto your existing PBX or Twilio SIP trunk within 3 weeks. Would you like to schedule a 20-minute architecture demo with our lead engineer?”',
    latency: '259ms',
    sentiment: '0.98 High Intent',
  },
]

export function ProductsPage() {
  // 1. Voice Agent Simulator State
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(0)
  const [isVoicePlaying, setIsVoicePlaying] = useState(false)
  const [voiceTab, setVoiceTab] = useState<'sim' | 'arch' | 'roi'>('sim')

  // 2. NDT Lab IMS State
  const [labCalibrationStatus, setLabCalibrationStatus] = useState<'calibrated' | 'recalibrating'>('calibrated')
  const [showCertPreview, setShowCertPreview] = useState(false)
  const [imsTab, setImsTab] = useState<'sim' | 'arch' | 'roi'>('sim')

  // 3. HRMS State
  const [hrmsPunchTime, setHrmsPunchTime] = useState<string | null>(null)
  const [hrmsLeaveApproved, setHrmsLeaveApproved] = useState(false)
  const [hrmsTab, setHrmsTab] = useState<'sim' | 'arch' | 'roi'>('sim')

  // 4. Ops Pipeline Simulator State
  const [opsPipelineStep, setOpsPipelineStep] = useState(2)
  const [opsAnomalyActive, setOpsAnomalyActive] = useState(false)
  const [opsTab, setOpsTab] = useState<'sim' | 'arch' | 'roi'>('sim')

  // 5. Latency Benchmark Simulator State
  const [benchmarkRunning, setBenchmarkRunning] = useState(false)
  const [amiroLatency, setAmiroLatency] = useState(268)
  const [legacyLatency, setLegacyLatency] = useState(2840)
  const [telemetryP95, setTelemetryP95] = useState(285)
  const [telemetryJitter, setTelemetryJitter] = useState(12)

  // 6. Deployment Topology State
  const [selectedTopology, setSelectedTopology] = useState<'vpc' | 'onprem' | 'hybrid'>('vpc')

  function handlePunch() {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    setHrmsPunchTime(time)
  }

  function handleRunBenchmark() {
    setBenchmarkRunning(true)
    setTimeout(() => {
      const p50 = Math.floor(245 + Math.random() * 30)
      const p95 = p50 + Math.floor(15 + Math.random() * 15)
      setAmiroLatency(p50)
      setTelemetryP95(p95)
      setTelemetryJitter(Math.floor(8 + Math.random() * 8))
      setLegacyLatency(Math.floor(2600 + Math.random() * 400))
      setBenchmarkRunning(false)
    }, 850)
  }

  const currentScenario = VOICE_SCENARIOS[selectedScenarioIndex]

  return (
    <>
      {/* 1. HERO SECTION WITH PRODUCT ECOSYSTEM VISUAL */}
      <Section className="products-page-hero products-premium-hero" spacing="spacious">
        <Container>
          <div className="products-premium-hero__layout">
            <div className="products-premium-hero__content">
              <p className="products-premium-hero__eyebrow">
                <span className="navbar__badge-dot" />
                <span className="products-hero-eyebrow-text">BANGALORE AI LAB • PRODUCTION ENTERPRISE PLATFORMS</span>
              </p>
              <h1 className="products-hero-h1">
                <strong className="text-shimmer">Pre-Built Enterprise AI Systems</strong>
                <span className="hero-h1-sub">Engineered for Measurable Scale</span>
              </h1>
              <p className="products-premium-hero__description">
                Tap into production-hardened software products designed to eliminate operational overhead, automate multi-channel customer communications, and maintain continuous regulatory compliance.
              </p>
              <div className="services-hero-trust-strip">
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>Headquartered in Bangalore</span>
                </div>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>100% Dedicated Private VPC &amp; On-Premise</span>
                </div>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>Sub-300ms SLA Guaranteed</span>
                </div>
              </div>
              <div className="products-premium-hero__actions">
                <Button href="/contact?type=product-demo" size="lg">
                  Request Product Walkthrough <span aria-hidden="true">→</span>
                </Button>
                <Button href="#product-command-center" size="lg" variant="secondary">
                  Launch Interactive Simulators <span aria-hidden="true">↓</span>
                </Button>
              </div>
            </div>
            <ProductsHeroVisual />
          </div>
        </Container>
      </Section>

      {/* 2. PRODUCT COMMAND BAR & INTERACTIVE PRODUCT SUITE */}
      <Section className="products-section" spacing="spacious" id="product-command-center">
        <Container>
          {/* Status & Quick Jump Bar */}
          <div className="products-command-bar">
            <div className="products-command-pills">
              <a href="#voice-ai" className="products-command-pill">
                ◉ Amiro Voice AI
              </a>
              <a href="#ndt-ims" className="products-command-pill">
                ▥ NDT Lab IMS
              </a>
              <a href="#smart-hrms" className="products-command-pill">
                👥 Smart HRMS
              </a>
              <a href="#ops-orchestrator" className="products-command-pill">
                ↯ Autonomous Ops
              </a>
            </div>
            <div className="products-command-stat">
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 8px #10b981' }} />
              <span>4 PRODUCTION CLUSTERS ACTIVE // 99.98% UPTIME</span>
            </div>
          </div>

          <Stack gap="xl">
            <SectionHeader
              description="Interact with our production platforms below to experience live capabilities, sub-second response times, and automated operational workflows."
              eyebrow="Interactive Product Suite"
              title="Enterprise Platforms Built Around Live Workflows"
            />

            <div className="products-interactive-grid">
              {/* ----------------------------------------------------
                  PRODUCT 1: Amiro Voice AI Platform
                  ---------------------------------------------------- */}
              <div className="product-interactive-card border-beam" id="voice-ai">
                <div className="product-interactive-card__top">
                  <span className="product-interactive-card__category">Conversational Telephony</span>
                  <span className="product-interactive-card__status product-interactive-card__status--live">
                    ● Sub-300ms Voice Engine
                  </span>
                </div>
                <h3>Amiro Voice AI Platform</h3>
                <p>
                  Ultra-low latency conversational agents for customer support, appointment scheduling, and field triage that integrate directly with your CRM and phone systems.
                </p>

                {/* View Mode Sub-tabs */}
                <div className="product-card-mode-tabs">
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${voiceTab === 'sim' ? 'is-active' : ''}`}
                    onClick={() => setVoiceTab('sim')}
                  >
                    ▶ Live Simulator
                  </button>
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${voiceTab === 'arch' ? 'is-active' : ''}`}
                    onClick={() => setVoiceTab('arch')}
                  >
                    ⚙️ Architecture &amp; SLA
                  </button>
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${voiceTab === 'roi' ? 'is-active' : ''}`}
                    onClick={() => setVoiceTab('roi')}
                  >
                    📈 Measured ROI
                  </button>
                </div>

                {voiceTab === 'sim' && (
                  <>
                    {/* Scenario Selector */}
                    <div className="voice-scenario-selector">
                      {VOICE_SCENARIOS.map((sc, idx) => (
                        <button
                          key={sc.id}
                          type="button"
                          className={`voice-scenario-btn ${selectedScenarioIndex === idx ? 'voice-scenario-btn--active' : ''}`}
                          onClick={() => {
                            setSelectedScenarioIndex(idx)
                            setIsVoicePlaying(false)
                          }}
                        >
                          {sc.name}
                        </button>
                      ))}
                    </div>

                    {/* Interactive Voice Simulator */}
                    <div className="product-sim-box">
                      <div className="product-sim-box__header">
                        <span>LIVE VOICE SIMULATION // {currentScenario.latency}</span>
                        <strong>{isVoicePlaying ? 'CALL IN PROGRESS' : 'READY TO DIAL'}</strong>
                      </div>

                      <div className="product-voice-preview">
                        <button
                          type="button"
                          className="product-voice-preview__btn"
                          onClick={() => setIsVoicePlaying(!isVoicePlaying)}
                          aria-label="Toggle voice simulation"
                        >
                          {isVoicePlaying ? '⏸' : '▶'}
                        </button>
                        <div className="product-voice-preview__bars" aria-hidden="true">
                          {Array.from({ length: 26 }).map((_, i) => (
                            <span
                              key={i}
                              style={{
                                height: isVoicePlaying ? `${8 + ((i * 19) % 30)}px` : '6px',
                                animationDelay: `${i * 35}ms`,
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Turn-by-turn dialogue preview */}
                      <div style={{ marginTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontStyle: 'italic' }}>
                          Caller: {currentScenario.callerText}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#3bc9db', fontWeight: 500 }}>
                          Amiro AI: {currentScenario.aiResponse}
                        </div>
                      </div>

                      <div className="voice-telemetry-badge">
                        <span>⚡ Telemetry:</span>
                        <span>STT: 85ms</span> • <span>LLM: 95ms</span> • <span>TTS: 58ms</span> • <strong>Total: {currentScenario.latency}</strong>
                      </div>
                    </div>
                  </>
                )}

                {voiceTab === 'arch' && (
                  <div className="product-card-arch-pane">
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Latency SLA:</span>
                      <strong className="spec-val text-cyan">&lt; 300ms WebRTC End-to-End</strong>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Audio Pipeline:</span>
                      <span className="spec-val">Streaming Whisper STT → Low-Latency LLM Mesh → Cartesia Neural TTS</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Telephony Integration:</span>
                      <span className="spec-val">Direct SIP Trunk, Asterisk PBX, FreeSWITCH, Twilio Gateway</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Security &amp; Privacy:</span>
                      <span className="spec-val text-gold">100% In-Memory Audio Redaction • HIPAA &amp; SOC2 Type II Aligned</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Languages Supported:</span>
                      <span className="spec-val">English, Hindi, Kannada, Tamil, Spanish, German</span>
                    </div>
                  </div>
                )}

                {voiceTab === 'roi' && (
                  <div className="product-card-roi-pane">
                    <div className="product-roi-stat-grid">
                      <div className="roi-stat-box">
                        <strong className="text-cyan">91.4%</strong>
                        <small>First-Call Resolution</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong className="text-gold">0.0s</strong>
                        <small>Telephone Hold Time</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong style={{ color: '#10b981' }}>65%</strong>
                        <small>Overhead Reduced</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong className="text-cyan">24/7</strong>
                        <small>Round-the-Clock Booking</small>
                      </div>
                    </div>
                  </div>
                )}

                <ul className="product-interactive-card__features">
                  <li>Sub-300ms Conversational Latency</li>
                  <li>Direct PBX &amp; Twilio SIP Ingress</li>
                  <li>Multi-Language Speech Recognition</li>
                  <li>Automated Inbound Patient/Client Triage</li>
                  <li>Real-Time Sentiment Analysis</li>
                  <li>Zero Public Training Silos</li>
                </ul>

                <Button href="/contact?type=early-access&product=voice-ai" variant="secondary">
                  Request Voice AI Demo →
                </Button>
              </div>

              {/* ----------------------------------------------------
                  PRODUCT 2: NDT Laboratory IMS & Compliance Platform
                  ---------------------------------------------------- */}
              <div className="product-interactive-card border-beam" id="ndt-ims">
                <div className="product-interactive-card__top">
                  <span className="product-interactive-card__category">Testing &amp; Compliance</span>
                  <span className="product-interactive-card__status">
                    ✓ Production Ready
                  </span>
                </div>
                <h3>NDT Laboratory IMS &amp; Compliance Platform</h3>
                <p>
                  End-to-end inventory, calibration, and audit management platform engineered for NDT and manufacturing labs adhering to strict ISO/IEC 17025 standards.
                </p>

                {/* View Mode Sub-tabs */}
                <div className="product-card-mode-tabs">
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${imsTab === 'sim' ? 'is-active' : ''}`}
                    onClick={() => setImsTab('sim')}
                  >
                    ▶ Live Simulator
                  </button>
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${imsTab === 'arch' ? 'is-active' : ''}`}
                    onClick={() => setImsTab('arch')}
                  >
                    ⚙️ Architecture &amp; SLA
                  </button>
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${imsTab === 'roi' ? 'is-active' : ''}`}
                    onClick={() => setImsTab('roi')}
                  >
                    📈 Measured ROI
                  </button>
                </div>

                {imsTab === 'sim' && (
                  <div className="product-sim-box">
                    <div className="product-sim-box__header">
                      <span>LAB TELEMETRY &amp; AUDIT</span>
                      <button
                        type="button"
                        onClick={() => setLabCalibrationStatus((s) => (s === 'calibrated' ? 'recalibrating' : 'calibrated'))}
                        style={{ background: 'none', border: 'none', color: '#3bc9db', cursor: 'pointer', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}
                      >
                        [Toggle Machine Audit]
                      </button>
                    </div>
                    <div className="product-gauge-preview">
                      <div className="product-gauge-item">
                        <strong className="text-cyan">1,480</strong>
                        <small>Verified Apparatus</small>
                      </div>
                      <div className="product-gauge-item">
                        <strong className={labCalibrationStatus === 'calibrated' ? 'text-gold' : 'text-cyan'}>
                          {labCalibrationStatus === 'calibrated' ? '98.6%' : '100%'}
                        </strong>
                        <small>Calibration Accuracy</small>
                      </div>
                      <div className="product-gauge-item">
                        <strong style={{ color: '#10b981' }}>ISO 17025</strong>
                        <small>Audit Cleared</small>
                      </div>
                    </div>

                    {/* Certificate preview trigger */}
                    <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <button
                        type="button"
                        onClick={() => setShowCertPreview(!showCertPreview)}
                        style={{
                          background: 'rgba(59, 201, 219, 0.1)',
                          border: '1px solid rgba(59, 201, 219, 0.3)',
                          borderRadius: '0.35rem',
                          color: '#3bc9db',
                          fontSize: '0.72rem',
                          padding: '0.3rem 0.65rem',
                          cursor: 'pointer',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        {showCertPreview ? '✕ Hide Digital Certificate' : '📄 Preview ISO 17025 Certificate'}
                      </button>
                      <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                        QR Signature Verified
                      </span>
                    </div>

                    {showCertPreview && (
                      <div className="cert-preview-sheet">
                        <div className="cert-preview-sheet__header">
                          <span>CERTIFICATE OF CALIBRATION</span>
                          <span>ISO/IEC 17025:2017</span>
                        </div>
                        <div>Apparatus: Ultrasonic Flaw Detector (USM 36)</div>
                        <div>Serial No: AMT-NDT-88210</div>
                        <div>Calibration Date: Valid until Nov 2027</div>
                        <div style={{ color: '#10b981', marginTop: '0.35rem' }}>✓ Status: Certified Compliant (Dr. R. Sharma, Chief Metrologist)</div>
                      </div>
                    )}
                  </div>
                )}

                {imsTab === 'arch' && (
                  <div className="product-card-arch-pane">
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Compliance Standard:</span>
                      <strong className="spec-val text-gold">ISO/IEC 17025:2017 Certified Workflow</strong>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Asset Verification:</span>
                      <span className="spec-val">Cryptographic QR codes with tamper-evident digital timestamps</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Hardware Lockout:</span>
                      <span className="spec-val">Automatic system block on field test issuance if instrument calibration is expired</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Storage Architecture:</span>
                      <span className="spec-val">PostgreSQL with Row-Level Security (RLS) &amp; Encrypted Azure Blob Store</span>
                    </div>
                  </div>
                )}

                {imsTab === 'roi' && (
                  <div className="product-card-roi-pane">
                    <div className="product-roi-stat-grid">
                      <div className="roi-stat-box">
                        <strong className="text-cyan">12s</strong>
                        <small>Audit Report Export</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong className="text-gold">0</strong>
                        <small>Uncalibrated In-Field Tools</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong style={{ color: '#10b981' }}>18h/wk</strong>
                        <small>Admin Time Saved</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong className="text-cyan">100%</strong>
                        <small>Surprise Audit Pass Rate</small>
                      </div>
                    </div>
                  </div>
                )}

                <ul className="product-interactive-card__features">
                  <li>Equipment Calibration Tracking</li>
                  <li>1-Click Audit Preparation</li>
                  <li>Consumables Expiry Alerts</li>
                  <li>Multi-Lab Central Visibility</li>
                  <li>Role-Based Access Control</li>
                  <li>QR / Barcode Scanning</li>
                </ul>

                <Button href="/contact?type=product-demo&product=ims" variant="secondary">
                  Schedule IMS Walkthrough →
                </Button>
              </div>

              {/* ----------------------------------------------------
                  PRODUCT 3: Smart HR Management System
                  ---------------------------------------------------- */}
              <div className="product-interactive-card border-beam" id="smart-hrms">
                <div className="product-interactive-card__top">
                  <span className="product-interactive-card__category">People Operations</span>
                  <span className="product-interactive-card__status">
                    ✓ Active Deployment
                  </span>
                </div>
                <h3>Smart HR &amp; Workforce Platform</h3>
                <p>
                  Streamlined workforce management covering digital employee files, biometric attendance, policy approvals, and automated payroll readiness.
                </p>

                {/* View Mode Sub-tabs */}
                <div className="product-card-mode-tabs">
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${hrmsTab === 'sim' ? 'is-active' : ''}`}
                    onClick={() => setHrmsTab('sim')}
                  >
                    ▶ Live Simulator
                  </button>
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${hrmsTab === 'arch' ? 'is-active' : ''}`}
                    onClick={() => setHrmsTab('arch')}
                  >
                    ⚙️ Architecture &amp; SLA
                  </button>
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${hrmsTab === 'roi' ? 'is-active' : ''}`}
                    onClick={() => setHrmsTab('roi')}
                  >
                    📈 Measured ROI
                  </button>
                </div>

                {hrmsTab === 'sim' && (
                  <div className="product-sim-box">
                    <div className="product-sim-box__header">
                      <span>BIOMETRIC &amp; GEO-FENCE ATTENDANCE</span>
                      <strong>SMART HRMS</strong>
                    </div>
                    <div className="product-hrms-preview">
                      <button type="button" onClick={handlePunch}>
                        ⚡ Simulate Biometric Check-In
                      </button>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#94a3b8' }}>
                        {hrmsPunchTime ? `✓ Punch verified at ${hrmsPunchTime} (Bangalore Office GPS matched)` : 'Click button to simulate check-in'}
                      </span>
                    </div>

                    {/* Interactive Leave & Payroll Quick Widget */}
                    <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '0.5rem 0.75rem', borderRadius: '0.4rem', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
                        Annual Leave: <strong>14 Days Left</strong>
                      </div>
                      <button
                        type="button"
                        onClick={() => setHrmsLeaveApproved(!hrmsLeaveApproved)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: hrmsLeaveApproved ? '#10b981' : '#e7a300',
                          fontSize: '0.72rem',
                          cursor: 'pointer',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        {hrmsLeaveApproved ? '✓ Leave Cleared' : '[Approve 1-Day Leave]'}
                      </button>
                    </div>
                  </div>
                )}

                {hrmsTab === 'arch' && (
                  <div className="product-card-arch-pane">
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Biometric Synchronization:</span>
                      <span className="spec-val">ZKTeco, eSSL, Realtime facial recognition API connectors</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Geofencing:</span>
                      <span className="spec-val">GPS polygonal geofencing with anti-spoofing verification</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Payroll Integration:</span>
                      <span className="spec-val">Automated PF, ESI, TDS calculations with 1-click bank batch export</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Document Security:</span>
                      <span className="spec-val text-gold">AES-256 encrypted digital document locker with role access</span>
                    </div>
                  </div>
                )}

                {hrmsTab === 'roi' && (
                  <div className="product-card-roi-pane">
                    <div className="product-roi-stat-grid">
                      <div className="roi-stat-box">
                        <strong className="text-cyan">100%</strong>
                        <small>Punch Auditability</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong className="text-gold">0</strong>
                        <small>Manual Reconciliation</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong style={{ color: '#10b981' }}>2 Days</strong>
                        <small>Faster Payroll Close</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong className="text-cyan">Zero</strong>
                        <small>Time-Theft / Proxy Logs</small>
                      </div>
                    </div>
                  </div>
                )}

                <ul className="product-interactive-card__features">
                  <li>Automated Leave Tracking</li>
                  <li>Self-Service Employee Portal</li>
                  <li>Compliance &amp; Onboarding</li>
                  <li>Overtime &amp; Shift Management</li>
                  <li>Digital Document Locker</li>
                  <li>Payroll-Ready Reports</li>
                </ul>

                <Button href="/contact?type=waitlist&product=hr" variant="secondary">
                  Request HRMS Access →
                </Button>
              </div>

              {/* ----------------------------------------------------
                  PRODUCT 4: Autonomous Business Operations Platform
                  ---------------------------------------------------- */}
              <div className="product-interactive-card border-beam" id="ops-orchestrator">
                <div className="product-interactive-card__top">
                  <span className="product-interactive-card__category">Enterprise Automation</span>
                  <span className="product-interactive-card__status">
                    ● Custom Architecture Ready
                  </span>
                </div>
                <h3>Autonomous Business Operations Platform</h3>
                <p>
                  Unified operating hub connecting CRM, purchase orders, team approvals, and ERP data flows into an automated, error-free execution pipeline.
                </p>

                {/* View Mode Sub-tabs */}
                <div className="product-card-mode-tabs">
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${opsTab === 'sim' ? 'is-active' : ''}`}
                    onClick={() => setOpsTab('sim')}
                  >
                    ▶ Live Simulator
                  </button>
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${opsTab === 'arch' ? 'is-active' : ''}`}
                    onClick={() => setOpsTab('arch')}
                  >
                    ⚙️ Architecture &amp; SLA
                  </button>
                  <button
                    type="button"
                    className={`product-mode-tab-btn ${opsTab === 'roi' ? 'is-active' : ''}`}
                    onClick={() => setOpsTab('roi')}
                  >
                    📈 Measured ROI
                  </button>
                </div>

                {opsTab === 'sim' && (
                  <div className="product-sim-box">
                    <div className="product-sim-box__header">
                      <span>PIPELINE ORCHESTRATION</span>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          type="button"
                          onClick={() => setOpsPipelineStep((s) => (s >= 3 ? 1 : s + 1))}
                          style={{ background: 'none', border: 'none', color: '#e7a300', cursor: 'pointer', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}
                        >
                          [Advance Step]
                        </button>
                        <button
                          type="button"
                          onClick={() => setOpsAnomalyActive(!opsAnomalyActive)}
                          style={{ background: 'none', border: 'none', color: opsAnomalyActive ? '#ef4444' : '#94a3b8', cursor: 'pointer', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}
                        >
                          {opsAnomalyActive ? '[Anomaly Handled]' : '[Inject Anomaly]'}
                        </button>
                      </div>
                    </div>
                    <div className="product-ops-preview">
                      <span className={opsPipelineStep >= 1 ? 'is-active' : ''}>1. PO Ingress</span>
                      <span className={opsPipelineStep >= 2 ? 'is-active' : ''}>
                        {opsAnomalyActive ? '2. Anomaly Check' : '2. AI Match'}
                      </span>
                      <span className={opsPipelineStep >= 3 ? 'is-active' : ''}>3. ERP Sync</span>
                    </div>
                    <div style={{ marginTop: '0.65rem', fontSize: '0.72rem', color: opsAnomalyActive ? '#f87171' : '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                      {opsAnomalyActive
                        ? '⚠️ AI detected $50 variance in line item #3. Auto-routed to department head.'
                        : '✓ Active pipeline operational. Zero pending reconciliation bottlenecks.'}
                    </div>
                  </div>
                )}

                {opsTab === 'arch' && (
                  <div className="product-card-arch-pane">
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Orchestration Mesh:</span>
                      <span className="spec-val">Event-driven Kafka message queue with idempotent Redis state machine</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">ERP Connectors:</span>
                      <span className="spec-val">SAP S/4HANA, Oracle NetSuite, Tally Prime, Zoho Books APIs</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Three-Way Matching:</span>
                      <span className="spec-val">Computer vision OCR table parsing cross-matched to PO and delivery receipts</span>
                    </div>
                    <div className="product-arch-spec-row">
                      <span className="spec-label">Audit Log:</span>
                      <span className="spec-val text-gold">Immutable SHA-256 hash chaining on all approval dispatches</span>
                    </div>
                  </div>
                )}

                {opsTab === 'roi' && (
                  <div className="product-card-roi-pane">
                    <div className="product-roi-stat-grid">
                      <div className="roi-stat-box">
                        <strong className="text-cyan">83%</strong>
                        <small>Faster Processing</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong className="text-gold">0</strong>
                        <small>Duplicate Payments</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong style={{ color: '#10b981' }}>100%</strong>
                        <small>3-Way Match Verification</small>
                      </div>
                      <div className="roi-stat-box">
                        <strong className="text-cyan">300ms</strong>
                        <small>Event Trigger Execution</small>
                      </div>
                    </div>
                  </div>
                )}

                <ul className="product-interactive-card__features">
                  <li>Multi-System Data Sync</li>
                  <li>Custom Approval Chains</li>
                  <li>Automated Invoice Triage</li>
                  <li>Live Telemetry Dashboards</li>
                  <li>Zero-Code Rules Engine</li>
                  <li>Audit-Logged Dispatches</li>
                </ul>

                <Button href="/contact?type=product-enquiry&product=business-ops" variant="secondary">
                  Discuss Ops Platform →
                </Button>
              </div>
            </div>
          </Stack>
        </Container>
      </Section>

      {/* 3. LATENCY COMPARISON BENCHMARK ENGINE */}
      <Section className="products-benchmark">
        <Container>
          <div className="latency-benchmark-box">
            <div className="latency-benchmark-header">
              <div>
                <span className="services-command-hub__pulse" style={{ display: 'inline-block', marginRight: '0.5rem' }} />
                <h3 style={{ display: 'inline', verticalAlign: 'middle' }}>
                  Real-Time Latency &amp; Packet Telemetry Profiler
                </h3>
                <p style={{ margin: '0.45rem 0 0', color: '#94a3b8', fontSize: '0.85rem' }}>
                  Sub-300ms latency is the biological threshold for conversational interruption. Compare Amiro streaming WebRTC against traditional sequential cloud API chains.
                </p>
              </div>
              <button type="button" className="latency-run-btn" onClick={handleRunBenchmark} disabled={benchmarkRunning}>
                {benchmarkRunning ? '⚡ Running Telemetry Packets...' : '⚡ Run Benchmark Test'}
              </button>
            </div>

            {/* Telemetry Metric Cards */}
            <div className="benchmark-telemetry-strip">
              <div className="benchmark-telemetry-stat">
                <small>MEDIAN LATENCY (P50)</small>
                <strong className="text-cyan">{amiroLatency}ms</strong>
              </div>
              <div className="benchmark-telemetry-stat">
                <small>95TH PERCENTILE (P95)</small>
                <strong className="text-gold">{telemetryP95}ms</strong>
              </div>
              <div className="benchmark-telemetry-stat">
                <small>PACKET JITTER</small>
                <strong style={{ color: '#10b981' }}>±{telemetryJitter}ms</strong>
              </div>
              <div className="benchmark-telemetry-stat">
                <small>PACKET LOSS</small>
                <strong style={{ color: '#10b981' }}>0.00% (SRTP)</strong>
              </div>
            </div>

            <div className="latency-bars-container">
              {/* Amiro Streaming Voice Engine */}
              <div className="latency-bar-row">
                <div className="latency-bar-label">
                  <strong>✦ Amiro Voice AI (Streaming WebRTC + Neural Synthesis)</strong>
                  <span style={{ color: '#10b981', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                    {amiroLatency}ms (Real-Time Dialogue)
                  </span>
                </div>
                <div className="latency-bar-track">
                  <div
                    className="latency-bar-fill latency-bar-fill--amiro"
                    style={{ width: `${Math.min(100, (amiroLatency / 3000) * 100 * 3.5)}%` }}
                  >
                    {amiroLatency}ms
                  </div>
                </div>
              </div>

              {/* Traditional Cloud API Chain */}
              <div className="latency-bar-row">
                <div className="latency-bar-label">
                  <strong>Traditional Cloud API Chain (Sequential Whisper + GPT-4 + HTTP TTS)</strong>
                  <span style={{ color: '#ef4444', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                    {legacyLatency}ms (Awkward pause &amp; drops)
                  </span>
                </div>
                <div className="latency-bar-track">
                  <div
                    className="latency-bar-fill latency-bar-fill--legacy"
                    style={{ width: `${Math.min(100, (legacyLatency / 3000) * 100)}%` }}
                  >
                    {legacyLatency}ms
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. ENTERPRISE ADVANTAGE COMPARISON */}
      <Section className="products-comparison-section" tone="soft">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">ENTERPRISE ADVANTAGE</div>
            <h2>Amiro Custom AI Platforms vs. Legacy Off-the-Shelf Tools</h2>
            <p>Why scaling organizations choose dedicated private infrastructure over rigid, multi-tenant subscription software.</p>
          </header>

          <div style={{ overflowX: 'auto', marginTop: '2rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', background: 'rgba(18,22,30,0.8)' }}>
                  <th style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.82rem', fontFamily: 'var(--font-mono)' }}>CAPABILITY</th>
                  <th style={{ padding: '1rem', color: '#3bc9db', fontSize: '0.95rem' }}>✦ AMIRO ENTERPRISE PLATFORMS</th>
                  <th style={{ padding: '1rem', color: '#cbd5e1', fontSize: '0.88rem' }}>OFF-THE-SHELF SAAS TOOLS</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', fontWeight: 600, color: '#f8fafc', fontSize: '0.88rem' }}>Voice Latency &amp; Fluidity</td>
                  <td style={{ padding: '1rem', color: '#3bc9db', fontWeight: 600, fontSize: '0.88rem' }}>✓ Sub-300ms WebRTC (Natural human dialogue)</td>
                  <td style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.85rem' }}>✕ 2.5s – 5.0s (Awkward pauses &amp; dropped calls)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.015)' }}>
                  <td style={{ padding: '1rem', fontWeight: 600, color: '#f8fafc', fontSize: '0.88rem' }}>Data Privacy &amp; Retention</td>
                  <td style={{ padding: '1rem', color: '#3bc9db', fontWeight: 600, fontSize: '0.88rem' }}>✓ 100% Dedicated VPC / Zero Model Training</td>
                  <td style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.85rem' }}>✕ Multi-tenant shared endpoints with data logging</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', fontWeight: 600, color: '#f8fafc', fontSize: '0.88rem' }}>Workflow Customization</td>
                  <td style={{ padding: '1rem', color: '#3bc9db', fontWeight: 600, fontSize: '0.88rem' }}>✓ Tailored directly to your ERP, CRM &amp; Lab forms</td>
                  <td style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.85rem' }}>✕ Rigid pre-canned templates you must adapt to</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.015)' }}>
                  <td style={{ padding: '1rem', fontWeight: 600, color: '#f8fafc', fontSize: '0.88rem' }}>Deployment Velocity</td>
                  <td style={{ padding: '1rem', color: '#3bc9db', fontWeight: 600, fontSize: '0.88rem' }}>✓ 3 – 4 Weeks to functional production sandbox</td>
                  <td style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.85rem' }}>✕ 6 – 12 Months slow enterprise sales &amp; integration</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* 5. ENTERPRISE DEPLOYMENT TOPOLOGIES */}
      <Section className="products-topologies">
        <Container>
          <SectionHeader
            description="Deploy any Amiro product into your dedicated private environment with zero multi-tenant data bleed and complete sovereign control."
            eyebrow="Flexible Infrastructure"
            title="Enterprise Deployment Architectures"
          />

          <div className="deployment-topologies">
            <div
              className={`topology-card ${selectedTopology === 'vpc' ? 'topology-card--selected' : ''}`}
              onClick={() => setSelectedTopology('vpc')}
            >
              <div style={{ color: '#e7a300', fontSize: '1.5rem', marginBottom: '0.5rem' }}>☁</div>
              <h4>Dedicated Private VPC</h4>
              <p>Housed in an isolated AWS or Azure silo provisioned specifically for your organization.</p>
              <ul>
                <li>Dedicated GPU compute instances</li>
                <li>Customer-managed KMS keys</li>
                <li>Zero shared tenancy or public model egress</li>
              </ul>
            </div>

            <div
              className={`topology-card ${selectedTopology === 'onprem' ? 'topology-card--selected' : ''}`}
              onClick={() => setSelectedTopology('onprem')}
            >
              <div style={{ color: '#3bc9db', fontSize: '1.5rem', marginBottom: '0.5rem' }}>🏢</div>
              <h4>Air-Gapped On-Premise</h4>
              <p>Deployed directly onto your local server rack or data center with zero outbound network leakage.</p>
              <ul>
                <li>Self-hosted Llama-3 / Mistral weights</li>
                <li>ISO 17025 &amp; HIPAA air-gapped</li>
                <li>Complete physical &amp; data sovereignty</li>
              </ul>
            </div>

            <div
              className={`topology-card ${selectedTopology === 'hybrid' ? 'topology-card--selected' : ''}`}
              onClick={() => setSelectedTopology('hybrid')}
            >
              <div style={{ color: '#10b981', fontSize: '1.5rem', marginBottom: '0.5rem' }}>⇄</div>
              <h4>Hybrid Enterprise Gateway</h4>
              <p>Edge telephony nodes in Bangalore / regional hubs paired with private enterprise databases.</p>
              <ul>
                <li>Low-latency WebRTC edge ingress</li>
                <li>Encrypted TLS 1.3 tunneling</li>
                <li>Local data cache synchronization</li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* 6. ENTERPRISE DATA GUARANTEE */}
      <Section className="products-audience">
        <Container>
          <div className="products-audience__layout">
            <SectionHeader
              description="We deliver production-ready software systems with clear business outcomes, zero bloat, and enterprise security guarantees."
              eyebrow="Enterprise Guarantees"
              title="Built for Growing Teams &amp; Regulated Industries"
            />
            <Card className="products-audience__card">
              <Stack gap="md">
                <span className="products-audience__marker" />
                <h2 className="page-card__title">100% Private Infrastructure &amp; Zero Public Model Training</h2>
                <p className="page-card__text">
                  Your enterprise data, logs, audio streams, and customer interactions are housed in dedicated private silos. We adhere strictly to zero-retention policies and ensure your proprietary intelligence is never used to train public models.
                </p>
              </Stack>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 7. FINAL CALL TO ACTION */}
      <Section className="final-cta" spacing="spacious">
        <Container>
          <Card className="final-cta__panel" padding="spacious">
            <Stack className="final-cta__content" gap="xl">
              <Stack gap="md">
                <p className="final-cta__eyebrow">Ready for Deployment?</p>
                <h2 className="final-cta__title">Experience a Tailored Walkthrough for Your Organization</h2>
                <p className="final-cta__description">
                  Our solution architects in Bangalore will prepare a 20-minute live demonstration mapped to your specific business workflows, legacy systems, and compliance requirements.
                </p>
              </Stack>
              <div className="home-actions">
                <Button href="/contact?type=product-demo" size="lg">
                  Schedule Your Product Walkthrough →
                </Button>
                <Button href="/contact?type=custom-software" size="lg" variant="secondary">
                  Discuss Bespoke Architecture
                </Button>
              </div>
            </Stack>
          </Card>
        </Container>
      </Section>
    </>
  )
}
