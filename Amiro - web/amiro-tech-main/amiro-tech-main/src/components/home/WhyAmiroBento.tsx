import { Container, Section, SectionHeader } from '../common'

export function WhyAmiroBento() {
  return (
    <Section className="bento-section" spacing="spacious">
      <Container>
        <SectionHeader
          align="center"
          description="Amiro Tech bridges the gap between AI capabilities and practical business operations with high-speed execution, deep technical rigor, and strict data governance."
          eyebrow="Why Enterprise Leaders Choose Amiro"
          title="Engineered for Production. Built for Real ROI."
        />

        <div className="bento-grid">
          {/* Card 1: Forward-Deployed Engineers (Large Span) */}
          <div className="bento-item bento-item--span-2 border-beam">
            <span className="bento-item__badge">01 // EMBEDDED DELIVERY</span>
            <h3>Forward-Deployed Engineers (FDEs) in Your Codebase</h3>
            <p>
              We don't hand you slide decks or conceptual prototypes. Senior Amiro software architects embed directly into your sprint cycles, connecting APIs, fine-tuning models, and hardening production reliability.
            </p>
            <div className="bento-terminal-preview">
              <span>$ amiro-fde deploy --tenant=enterprise --vpc=isolated --strict-guardrails</span>
              <br />
              [00:00:01] Initializing private pgvector cluster in customer VPC (AWS us-east-1)...<br />
              [00:00:03] Loading ISO/IEC compliance guardrails &amp; RBAC schemas...<br />
              [00:00:05] Synced to SAP ERP and Electronic Health Record endpoints.<br />
              <span style={{ color: '#3bc9db' }}>[00:00:06] CLUSTER READY: 99.9% Uptime SLA • Latency: 260ms</span>
            </div>
          </div>

          {/* Card 2: Voice AI Latency */}
          <div className="bento-item border-beam">
            <span className="bento-item__badge">02 // SUB-SECOND CONVERSATION</span>
            <h3>Ultra-Low Latency Voice AI</h3>
            <p>
              Natural, human-like voice synthesis and intent recognition designed for live customer booking and field inquiries without awkward conversational pauses.
            </p>
            <div className="bento-speedometer">
              <strong>260ms</strong>
              <span>Amiro Voice Latency (vs. 1200ms Industry Avg)</span>
            </div>
          </div>

          {/* Card 3: 100% Private Data */}
          <div className="bento-item border-beam">
            <span className="bento-item__badge">03 // STRICT DATA GOVERNANCE</span>
            <h3>Zero Public Model Training</h3>
            <p>
              Your enterprise documents, trade secrets, and customer logs remain locked in private VPCs. Guaranteed zero retention by public LLM providers.
            </p>
            <div style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="case-tech-tag">Dedicated Tenant</span>
              <span className="case-tech-tag">SOC-2 Aligned</span>
              <span className="case-tech-tag">ISO 17025 Ready</span>
            </div>
          </div>

          {/* Card 4: Studio + Forge Speed */}
          <div className="bento-item bento-item--span-2 border-beam">
            <span className="bento-item__badge">04 // RAPID VELOCITY</span>
            <h3>From First Audit to Production Value in 2–4 Weeks</h3>
            <p>
              Avoid multi-year consulting delays. Leverage Amiro Studio's pre-built AI accelerators for immediate deployment, or engage Amiro Forge for tailored, high-concurrency software platforms.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: 'auto' }}>
              <div style={{ padding: '0.85rem', background: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.06)' }}>
                <strong style={{ display: 'block', fontSize: '1.25rem', color: '#3bc9db', fontFamily: 'var(--font-mono)' }}>Week 1–2</strong>
                <small style={{ color: '#888', fontSize: '0.72rem' }}>Workflow &amp; Schema Audit</small>
              </div>
              <div style={{ padding: '0.85rem', background: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.06)' }}>
                <strong style={{ display: 'block', fontSize: '1.25rem', color: '#e7a300', fontFamily: 'var(--font-mono)' }}>Week 3–4</strong>
                <small style={{ color: '#888', fontSize: '0.72rem' }}>Studio Accelerator Launch</small>
              </div>
              <div style={{ padding: '0.85rem', background: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.06)' }}>
                <strong style={{ display: 'block', fontSize: '1.25rem', color: '#10b981', fontFamily: 'var(--font-mono)' }}>Week 6+</strong>
                <small style={{ color: '#888', fontSize: '0.72rem' }}>Bespoke Forge Scaling</small>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

