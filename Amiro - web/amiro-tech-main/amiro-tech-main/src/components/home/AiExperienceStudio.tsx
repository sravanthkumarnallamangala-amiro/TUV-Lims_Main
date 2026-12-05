import { useState } from 'react'
import { Container, Section, SectionHeader } from '../common'

type Mode = 'voice' | 'copilot' | 'agents' | 'dashboard'

export function AiExperienceStudio() {
  const [activeMode, setActiveMode] = useState<Mode>('voice')
  const [voiceScenario, setVoiceScenario] = useState<'clinic' | 'lab'>('lab')
  const [isPlayingVoice, setIsPlayingVoice] = useState(false)
  const [selectedPromptIndex, setSelectedPromptIndex] = useState(0)
  const [agentStep, setAgentStep] = useState(3)

  const prompts = [
    {
      query: 'Audit UTM calibration certificates expiring in the next 30 days',
      sourceCount: '14 documents searched across 2 databases',
      time: '340ms',
      answer: 'Identified 3 machines requiring recalibration before Nov 30: UTM-204 (due in 8 days), Specimen Cutter SC-12 (due in 14 days), and Digital Extensometer DE-04 (due in 22 days). Requisition draft #REQ-889 has been pre-filled for vendor dispatch.',
      citations: ['Calibration_Registry_2026.db', 'ISO17025_Compliance_Sheet.pdf'],
    },
    {
      query: 'Summarize customer feedback trends for enterprise voice agent deployment',
      sourceCount: '890 call logs analyzed',
      time: '410ms',
      answer: 'Call resolution satisfaction increased to 94.2%. 78% of inquiries regarding appointment scheduling and order tracking are now handled autonomously without human agent intervention. Average handle time dropped from 4.8m to 42s.',
      citations: ['Call_Transcripts_Oct.parquet', 'Agent_Satisfaction_Scores.json'],
    },
    {
      query: 'Check inventory discrepancies between SAP ERP and warehouse physical count',
      sourceCount: '4,520 SKU records reconciled',
      time: '290ms',
      answer: 'Identified 2 batch variance flags in Zone B (NDT Couplants, Lot #9082). Auto-reconciliation journal voucher #JV-4491 queued for supervisory sign-off. Zero variance detected across critical testing apparatus.',
      citations: ['SAP_Warehouse_Snapshot.csv', 'BarCode_Scan_Log_Nov03.db'],
    },
  ]

  return (
    <Section className="ai-studio-section" id="ai-studio" spacing="spacious">
      <Container>
        <div className="ai-studio__header-wrap">
          <div className="ai-studio__tag">
            <span className="ai-studio__tag-pulse" />
            <span>INTERACTIVE AI STUDIO // LIVE CAPABILITIES</span>
          </div>
          <SectionHeader
            align="center"
            className="ai-studio__heading"
            description="Experience how our production-ready AI models, voice agents, and autonomous systems execute real-world enterprise operations."
            title="See Amiro AI in Action"
          />
        </div>

        {/* Tab Controls */}
        <div className="ai-studio__nav" role="tablist" aria-label="Interactive AI capabilities">
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'voice'}
            className={`ai-studio__tab ${activeMode === 'voice' ? 'is-active' : ''}`}
            onClick={() => setActiveMode('voice')}
          >
            <span className="ai-studio__tab-icon">🎙️</span>
            <div>
              <strong>Conversational Voice AI</strong>
              <small>Sub-300ms speech intelligence</small>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'copilot'}
            className={`ai-studio__tab ${activeMode === 'copilot' ? 'is-active' : ''}`}
            onClick={() => setActiveMode('copilot')}
          >
            <span className="ai-studio__tab-icon">🧠</span>
            <div>
              <strong>Enterprise RAG & Copilots</strong>
              <small>Zero-hallucination knowledge layer</small>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'agents'}
            className={`ai-studio__tab ${activeMode === 'agents' ? 'is-active' : ''}`}
            onClick={() => setActiveMode('agents')}
          >
            <span className="ai-studio__tab-icon">⚡</span>
            <div>
              <strong>Autonomous Multi-Agents</strong>
              <small>Multi-tool workflow orchestration</small>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'dashboard'}
            className={`ai-studio__tab ${activeMode === 'dashboard' ? 'is-active' : ''}`}
            onClick={() => setActiveMode('dashboard')}
          >
            <span className="ai-studio__tab-icon">📊</span>
            <div>
              <strong>Mission-Critical Systems</strong>
              <small>Enterprise IMS & compliance engine</small>
            </div>
          </button>
        </div>

        {/* Interactive Sandbox Canvas */}
        <div className="ai-studio__canvas">
          {/* 1. VOICE AI SIMULATOR */}
          {activeMode === 'voice' && (
            <div className="ai-studio__screen ai-voice-sim">
              <div className="ai-studio__screen-top">
                <div className="ai-studio__screen-status">
                  <span className="ai-studio__live-dot" />
                  <span>VOICE AI ENGINE // LATENCY: 260MS // ULTRA-LOW JITTER</span>
                </div>
                <div className="ai-voice-sim__scenario-toggle">
                  <button
                    type="button"
                    className={voiceScenario === 'lab' ? 'is-active' : ''}
                    onClick={() => setVoiceScenario('lab')}
                  >
                    Lab Equipment Triage
                  </button>
                  <button
                    type="button"
                    className={voiceScenario === 'clinic' ? 'is-active' : ''}
                    onClick={() => setVoiceScenario('clinic')}
                  >
                    Healthcare Appointment
                  </button>
                </div>
              </div>

              <div className="ai-voice-sim__body">
                <div className="ai-voice-sim__visualizer">
                  <div className="ai-voice-sim__orb">
                    <div className={`ai-voice-sim__rings ${isPlayingVoice ? 'is-pulsing' : ''}`}>
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="ai-voice-sim__icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                        <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8" />
                      </svg>
                    </div>
                  </div>

                  {/* Dynamic waveform bars */}
                  <div className="ai-voice-sim__waveform" aria-hidden="true">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <span
                        key={i}
                        style={{
                          height: isPlayingVoice ? `${15 + ((i * 19) % 55)}px` : '8px',
                          animationDelay: `${i * 45}ms`,
                        }}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    className="ai-voice-sim__play-btn"
                    onClick={() => setIsPlayingVoice(!isPlayingVoice)}
                  >
                    {isPlayingVoice ? 'Pause Live Call Simulation' : '▶ Simulate Live Inbound Call'}
                  </button>
                </div>

                {/* Transcript stream */}
                <div className="ai-voice-sim__transcript">
                  <div className="ai-voice-sim__transcript-header">
                    <span>LIVE SPEECH-TO-TEXT // REASONING FEED</span>
                    <span className="ai-voice-sim__confidence">Confidence: 99.4%</span>
                  </div>

                  {voiceScenario === 'lab' ? (
                    <div className="ai-voice-sim__dialogue">
                      <div className="ai-dialogue ai-dialogue--caller">
                        <span className="ai-dialogue__speaker">Caller (Field Engineer):</span>
                        <p>“Hey Amiro, I need to check the calibration status of UTM-204 and book a maintenance slot for tomorrow morning.”</p>
                      </div>
                      <div className="ai-dialogue ai-dialogue--agent">
                        <span className="ai-dialogue__speaker">Amiro Voice AI:</span>
                        <p>“Checking the Scientech registry now... UTM-204 is due for calibration on Nov 11th. I have reserved tomorrow at 10:00 AM with Calibration Engineer R. Sharma. Notification sent via SMS.”</p>
                      </div>
                      <div className="ai-voice-sim__action-box">
                        <span className="ai-voice-sim__action-check">✓</span>
                        <div>
                          <strong>Action Auto-Executed:</strong>
                          <small>Calendar booked (Nov 4, 10:00 AM) • Work order #WO-902 dispatched • SMS sent</small>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="ai-voice-sim__dialogue">
                      <div className="ai-dialogue ai-dialogue--caller">
                        <span className="ai-dialogue__speaker">Caller (Patient):</span>
                        <p>“Hello, I’d like to reschedule my cardiology consultation with Dr. Mehta to Thursday afternoon.”</p>
                      </div>
                      <div className="ai-dialogue ai-dialogue--agent">
                        <span className="ai-dialogue__speaker">Amiro Voice AI:</span>
                        <p>“Certainly! Dr. Mehta has slots available on Thursday at 2:30 PM and 4:15 PM. Which one suits your schedule better?”</p>
                      </div>
                      <div className="ai-voice-sim__action-box">
                        <span className="ai-voice-sim__action-check">✓</span>
                        <div>
                          <strong>Action Auto-Executed:</strong>
                          <small>EHR Patient Record matched • Slot held in Clinic Management System</small>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. ENTERPRISE COPILOT & RAG */}
          {activeMode === 'copilot' && (
            <div className="ai-studio__screen ai-copilot-sim">
              <div className="ai-studio__screen-top">
                <div className="ai-studio__screen-status">
                  <span className="ai-studio__live-dot" />
                  <span>GROUNDED RAG COPILOT // VECTOR DATABASE CONNECTED // PRIVATE SILO</span>
                </div>
                <span className="ai-copilot-sim__model-pill">GPT-4o / Claude 3.5 Sonnet / Llama 3.3</span>
              </div>

              <div className="ai-copilot-sim__body">
                <div className="ai-copilot-sim__queries">
                  <span className="ai-copilot-sim__label">TRY A SAMPLE ENTERPRISE PROMPT:</span>
                  <div className="ai-copilot-sim__buttons">
                    {prompts.map((p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={selectedPromptIndex === idx ? 'is-active' : ''}
                        onClick={() => setSelectedPromptIndex(idx)}
                      >
                        <span className="ai-copilot-sim__prompt-dot" />
                        {p.query}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ai-copilot-sim__output">
                  <div className="ai-copilot-sim__output-meta">
                    <span>⚡ Vector Retrieval: <strong>{prompts[selectedPromptIndex].time}</strong></span>
                    <span>📑 <strong>{prompts[selectedPromptIndex].sourceCount}</strong></span>
                    <span className="ai-copilot-sim__guard">✓ Strict Zero-Hallucination Guardrails</span>
                  </div>

                  <div className="ai-copilot-sim__bubble">
                    <p>{prompts[selectedPromptIndex].answer}</p>
                  </div>

                  <div className="ai-copilot-sim__citations">
                    <span className="ai-copilot-sim__cite-label">VERIFIED ENTERPRISE SOURCES:</span>
                    <div className="ai-copilot-sim__cite-list">
                      {prompts[selectedPromptIndex].citations.map((cite, i) => (
                        <span key={i} className="ai-copilot-sim__cite-pill">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                          </svg>
                          {cite}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. AUTONOMOUS MULTI-AGENTS */}
          {activeMode === 'agents' && (
            <div className="ai-studio__screen ai-agents-sim">
              <div className="ai-studio__screen-top">
                <div className="ai-studio__screen-status">
                  <span className="ai-studio__live-dot" />
                  <span>AUTONOMOUS AGENT ORCHESTRATION PIPELINE // 4 SPECIALIZED SUBAGENTS</span>
                </div>
                <div className="ai-agents-sim__controls">
                  <button type="button" onClick={() => setAgentStep(s => (s >= 4 ? 1 : s + 1))}>
                    ▶ Step Pipeline Next
                  </button>
                </div>
              </div>

              <div className="ai-agents-sim__body">
                <div className="ai-agents-sim__nodes">
                  <div className={`ai-agent-node ${agentStep >= 1 ? 'is-complete' : 'is-pending'}`}>
                    <div className="ai-agent-node__badge">AGENT 01</div>
                    <h4>Ingress & Triage Agent</h4>
                    <p>Monitors ERP webhooks & emails. Parses schema and classifies intent.</p>
                    <span className="ai-agent-node__state">{agentStep >= 1 ? '✓ Processed in 45ms' : 'Idle'}</span>
                  </div>

                  <div className="ai-agent-node__arrow">→</div>

                  <div className={`ai-agent-node ${agentStep >= 2 ? 'is-complete' : 'is-pending'}`}>
                    <div className="ai-agent-node__badge">AGENT 02</div>
                    <h4>Verification & RAG Agent</h4>
                    <p>Queries compliance vector store & cross-validates equipment bounds.</p>
                    <span className="ai-agent-node__state">{agentStep >= 2 ? '✓ Validated in 120ms' : 'Waiting...'}</span>
                  </div>

                  <div className="ai-agent-node__arrow">→</div>

                  <div className={`ai-agent-node ${agentStep >= 3 ? 'is-complete' : 'is-pending'}`}>
                    <div className="ai-agent-node__badge">AGENT 03</div>
                    <h4>Security Guardrail Agent</h4>
                    <p>Evaluates role-based access, data governance, and approval threshold.</p>
                    <span className="ai-agent-node__state">{agentStep >= 3 ? '✓ Cleared in 60ms' : 'Waiting...'}</span>
                  </div>

                  <div className="ai-agent-node__arrow">→</div>

                  <div className={`ai-agent-node ${agentStep >= 4 ? 'is-complete' : 'is-pending'}`}>
                    <div className="ai-agent-node__badge">AGENT 04</div>
                    <h4>Action & Execution Agent</h4>
                    <p>Dispatches API mutations, triggers alerts, and logs audit hash.</p>
                    <span className="ai-agent-node__state">{agentStep >= 4 ? '✓ Synced to SAP & Slack' : 'Ready to fire'}</span>
                  </div>
                </div>

                <div className="ai-agents-sim__log">
                  <div className="ai-agents-sim__log-title">
                    <span>TELEMETRY CONSOLE</span>
                    <small>Real-time execution log</small>
                  </div>
                  <code>
                    [12:54:02.102] INGRESS: Payload received from Scientech Webhook ID #WH-8041<br />
                    [12:54:02.147] TRIAGE: Intent = RECALIBRATION_EXPEDITE (Confidence = 0.992)<br />
                    [12:54:02.267] VERIFICATION: Queried pgvector table 'iso17025_rules'. Match score = 0.981<br />
                    [12:54:02.327] GUARDRAILS: Role check passed (User: r.sharma@scientech.io). Zero compliance violations.<br />
                    {agentStep >= 4 && <span style={{ color: '#3bc9db' }}>[12:54:02.412] EXECUTION: Dispatched REST API payload to SAP & Calibrated Equipment Registry. Execution completed in 310ms total.</span>}
                  </code>
                </div>
              </div>
            </div>
          )}

          {/* 4. MISSION-CRITICAL PLATFORM PREVIEW */}
          {activeMode === 'dashboard' && (
            <div className="ai-studio__screen ai-dashboard-sim">
              <div className="ai-studio__screen-top">
                <div className="ai-studio__screen-status">
                  <span className="ai-studio__live-dot" />
                  <span>CLIENT PRODUCTION SYSTEM // SCIENTECH SERVICES NDT LAB IMS</span>
                </div>
                <a href="/case-studies" className="ai-dashboard-sim__link">View Full Case Study →</a>
              </div>

              <div className="ai-dashboard-sim__grid">
                <div className="ai-dash-card">
                  <span className="ai-dash-card__label">Active Testing Apparatus</span>
                  <div className="ai-dash-card__value">1,482 <span>units</span></div>
                  <div className="ai-dash-card__sub text-cyan">↑ 100% Traceability across 4 zones</div>
                </div>

                <div className="ai-dash-card">
                  <span className="ai-dash-card__label">Calibration Accuracy</span>
                  <div className="ai-dash-card__value">98.6%</div>
                  <div className="ai-dash-card__sub text-gold">Audited ISO/IEC 17025 Compliant</div>
                </div>

                <div className="ai-dash-card">
                  <span className="ai-dash-card__label">Manual Work Reduction</span>
                  <div className="ai-dash-card__value">74%</div>
                  <div className="ai-dash-card__sub text-cyan">From paper logs to real-time sync</div>
                </div>

                <div className="ai-dash-card">
                  <span className="ai-dash-card__label">Audit Readiness</span>
                  <div className="ai-dash-card__value">Instant</div>
                  <div className="ai-dash-card__sub text-gold">1-click compliance export</div>
                </div>
              </div>

              <div className="ai-dashboard-sim__table-preview">
                <div className="ai-dash-table__header">
                  <span>EQUIPMENT ID</span>
                  <span>CALIBRATION DATE</span>
                  <span>NEXT DUE</span>
                  <span>COMPLIANCE STATUS</span>
                  <span>ACTION</span>
                </div>
                <div className="ai-dash-table__row">
                  <code>UTM-204 (Universal Tester)</code>
                  <span>Oct 12, 2026</span>
                  <span>Nov 11, 2026</span>
                  <span className="ai-tag-warning">Recalibration Due Soon</span>
                  <button type="button" className="ai-btn-xs">Auto-Schedule</button>
                </div>
                <div className="ai-dash-table__row">
                  <code>XRF-882 (Spectrometer)</code>
                  <span>Sep 01, 2026</span>
                  <span>Mar 01, 2027</span>
                  <span className="ai-tag-success">Verified Active</span>
                  <button type="button" className="ai-btn-xs" disabled>Calibrated</button>
                </div>
                <div className="ai-dash-table__row">
                  <code>UT-FLAW-901 (Ultrasonic Detector)</code>
                  <span>Oct 28, 2026</span>
                  <span>Apr 28, 2027</span>
                  <span className="ai-tag-success">Verified Active</span>
                  <button type="button" className="ai-btn-xs" disabled>Calibrated</button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Banner */}
        <div className="ai-studio__footer-cta">
          <div className="ai-studio__footer-copy">
            <h3>Need a custom AI architecture designed for your operations?</h3>
            <p>Our Forward-Deployed Engineers design and ship production-ready AI systems tailored to your workflows.</p>
          </div>
          <a className="button button--primary button--lg" href="/contact?type=ai-solution">
            Request an AI Architecture Blueprint →
          </a>
        </div>
      </Container>
    </Section>
  )
}

