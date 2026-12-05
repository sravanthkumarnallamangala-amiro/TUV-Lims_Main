import { useState } from 'react'

const STEPS = [
  {
    number: '01',
    icon: '🔍',
    title: 'Discovery & AI Readiness Audit',
    duration: '1–2 Days',
    description: 'We map your existing workflows, data assets, and integration landscape. You get a precise AI opportunity matrix — no generic slide decks, just actionable findings.',
    deliverable: 'AI Readiness Report + ROI Projection',
    color: '#3bc9db',
  },
  {
    number: '02',
    icon: '🏗️',
    title: 'Architecture Blueprint',
    duration: '3–5 Days',
    description: 'Our senior architects design your private AI stack: LLM selection, vector DB schema, guardrail policy, VPC isolation plan, and integration interfaces — all documented.',
    deliverable: 'System Architecture Document + Data Flow Diagram',
    color: '#a78bfa',
  },
  {
    number: '03',
    icon: '⚡',
    title: 'Sprint-Based Build',
    duration: '2–12 Weeks',
    description: 'Forward-Deployed Engineers embed into your team. We ship weekly milestones: API connections, agent pipelines, voice interfaces, dashboards — tested at every step.',
    deliverable: 'Production-Ready AI System',
    color: '#e7a300',
  },
  {
    number: '04',
    icon: '🚀',
    title: 'Launch, Monitor & Scale',
    duration: 'Ongoing',
    description: 'We deploy, monitor telemetry, tune model performance, and scale capacity as your business grows. Dedicated SLA, 24/7 observability, and quarterly reviews.',
    deliverable: '99.9% Uptime SLA + Growth Roadmap',
    color: '#10b981',
  },
]

export function ProcessStepsSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="process-steps-section">
      <div className="process-steps__container">
        <div className="process-steps__header">
          <p className="process-steps__eyebrow">
            <span className="navbar__badge-dot" />
            <span>HOW WE WORK</span>
          </p>
          <h2>
            From First Call to{' '}
            <span className="text-shimmer">Production AI</span>
            <br />in Weeks — Not Months
          </h2>
          <p className="process-steps__sub">
            A battle-tested delivery framework used across 14+ industries. No ambiguity, no bloated timelines.
          </p>
        </div>

        <div className="process-steps__layout">
          {/* Step Selector */}
          <div className="process-steps__selector">
            {STEPS.map((step, i) => (
              <button
                key={i}
                type="button"
                className={`process-step-btn ${activeStep === i ? 'is-active' : ''}`}
                onClick={() => setActiveStep(i)}
                style={activeStep === i ? { borderColor: step.color, color: step.color } : {}}
              >
                <span className="process-step-btn__num" style={activeStep === i ? { background: step.color, color: '#0b0b0d' } : {}}>{step.number}</span>
                <span className="process-step-btn__title">{step.title}</span>
                <span className="process-step-btn__dur">{step.duration}</span>
              </button>
            ))}
          </div>

          {/* Step Detail Panel */}
          <div className="process-step-panel border-beam" key={activeStep}>
            <div className="process-step-panel__top">
              <span className="process-step-panel__icon">{STEPS[activeStep].icon}</span>
              <div>
                <span className="process-step-panel__num-label" style={{ color: STEPS[activeStep].color }}>PHASE {STEPS[activeStep].number}</span>
                <h3 className="process-step-panel__title">{STEPS[activeStep].title}</h3>
                <span className="process-step-panel__dur-pill" style={{ background: `${STEPS[activeStep].color}15`, color: STEPS[activeStep].color, borderColor: `${STEPS[activeStep].color}30` }}>
                  ⏱ {STEPS[activeStep].duration}
                </span>
              </div>
            </div>
            <p className="process-step-panel__desc">{STEPS[activeStep].description}</p>
            <div className="process-step-panel__deliverable">
              <span className="process-step-panel__deliverable-label">✓ DELIVERABLE:</span>
              <strong>{STEPS[activeStep].deliverable}</strong>
            </div>
            <div className="process-step-panel__progress">
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  className={`process-step-panel__prog-bar ${i <= activeStep ? 'is-filled' : ''}`}
                  style={i <= activeStep ? { background: STEPS[activeStep].color } : {}}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
