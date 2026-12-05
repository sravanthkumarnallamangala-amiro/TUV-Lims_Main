import { useState } from 'react'
import { Container, Section, SectionHeader } from '../common'

export function AiRoiCalculator() {
  const [teamSize, setTeamSize] = useState(25)
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState(12)
  const [hourlyRate] = useState(35) // approximate loaded rate in USD or $35/hr equivalent

  // Calculations
  const weeklyHoursSaved = Math.round(teamSize * (manualHoursPerWeek * 0.65))
  const annualHoursSaved = weeklyHoursSaved * 50
  const annualCostSaved = Math.round(annualHoursSaved * hourlyRate)
  const responseSpeedMultiplier = '5x – 10x'

  return (
    <Section className="roi-calculator-section" spacing="spacious" tone="soft">
      <Container>
        <div className="roi-calculator__grid">
          <div className="roi-calculator__left">
            <div className="roi-calculator__eyebrow">
              <span className="roi-calculator__dot" />
              <span>IMPACT ESTIMATOR // ROI SIMULATOR</span>
            </div>
            <SectionHeader
              className="roi-calculator__heading"
              description="Calculate the operational hours and budget your team recovers by deploying autonomous workflows, voice agents, and custom enterprise tools."
              title="Estimate Your AI & Automation Return"
            />

            <div className="roi-calculator__inputs">
              <div className="roi-input-group">
                <div className="roi-input-label">
                  <span>Number of team members / operators</span>
                  <strong>{teamSize} people</strong>
                </div>
                <input
                  type="range"
                  min="5"
                  max="150"
                  step="5"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="roi-slider"
                />
                <div className="roi-slider-ticks">
                  <span>5</span>
                  <span>50</span>
                  <span>100</span>
                  <span>150+</span>
                </div>
              </div>

              <div className="roi-input-group">
                <div className="roi-input-label">
                  <span>Average hours spent per person weekly on manual workflows</span>
                  <strong>{manualHoursPerWeek} hrs / week</strong>
                </div>
                <input
                  type="range"
                  min="4"
                  max="30"
                  step="2"
                  value={manualHoursPerWeek}
                  onChange={(e) => setManualHoursPerWeek(Number(e.target.value))}
                  className="roi-slider"
                />
                <div className="roi-slider-ticks">
                  <span>4 hrs (Reports/Emails)</span>
                  <span>15 hrs (Routine Calls/Docs)</span>
                  <span>30 hrs (High Manual)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="roi-calculator__right">
            <div className="roi-result-card">
              <div className="roi-result-card__header">
                <span>PROJECTED ANNUAL IMPACT</span>
                <span className="roi-badge-live">Live Calculation</span>
              </div>

              <div className="roi-result-card__metrics">
                <div className="roi-metric-item">
                  <span className="roi-metric-item__num text-cyan">
                    {annualHoursSaved.toLocaleString()}
                  </span>
                  <span className="roi-metric-item__label">Hours Reclaimed Annually</span>
                  <p>Eliminate repetitive data entry, call triage, and manual document lookup.</p>
                </div>

                <div className="roi-metric-item">
                  <span className="roi-metric-item__num text-gold">
                    ${annualCostSaved.toLocaleString()}
                  </span>
                  <span className="roi-metric-item__label">Estimated Annual Operational Value</span>
                  <p>Equivalent payroll capacity redirected to high-impact strategic business growth.</p>
                </div>

                <div className="roi-metric-item roi-metric-item--half">
                  <span className="roi-metric-item__num">{responseSpeedMultiplier}</span>
                  <span className="roi-metric-item__label">Faster Customer &amp; Task Turnaround</span>
                </div>

                <div className="roi-metric-item roi-metric-item--half">
                  <span className="roi-metric-item__num">99.8%</span>
                  <span className="roi-metric-item__label">Data &amp; Compliance Accuracy</span>
                </div>
              </div>

              <div className="roi-result-card__cta">
                <p>Want a verified feasibility breakdown and architecture plan for your specific company?</p>
                <a
                  href={`/contact?type=ai-solution&teamSize=${teamSize}&hours=${manualHoursPerWeek}`}
                  className="button button--primary button--full"
                >
                  Request a Custom AI Blueprint Call →
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

