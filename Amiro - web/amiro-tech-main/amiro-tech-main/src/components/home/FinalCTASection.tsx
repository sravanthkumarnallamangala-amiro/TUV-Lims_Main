export function FinalCTASection({ className }: { className?: string }) {
  return (
    <section className={['final-cta-premium', className].filter(Boolean).join(' ')} aria-label="Get started with Amiro">
      {/* Animated radial glow */}
      <div className="final-cta-premium__glow" aria-hidden="true">
        <span className="final-cta-premium__orb final-cta-premium__orb--1" />
        <span className="final-cta-premium__orb final-cta-premium__orb--2" />
        <span className="final-cta-premium__orb final-cta-premium__orb--3" />
      </div>

      {/* Grid scanline overlay */}
      <div className="final-cta-premium__grid" aria-hidden="true" />

      <div className="final-cta-premium__inner">
        <div className="final-cta-premium__badge">
          <span className="navbar__badge-dot" />
          <span>READY TO START?</span>
        </div>

        <h2 className="final-cta-premium__heading">
          Build the AI System<br />
          <span className="text-shimmer">Your Business Deserves</span>
        </h2>

        <p className="final-cta-premium__sub">
          Join 14+ enterprises that have replaced manual workflows with production-grade AI. <br />
          First audit is free. No commitment required.
        </p>

        <div className="final-cta-premium__stats">
          <div className="final-cta-premium__stat">
            <strong>2–4 Weeks</strong>
            <span>to first production AI</span>
          </div>
          <div className="final-cta-premium__divider" />
          <div className="final-cta-premium__stat">
            <strong>100% Private</strong>
            <span>data stays in your VPC</span>
          </div>
          <div className="final-cta-premium__divider" />
          <div className="final-cta-premium__stat">
            <strong>Zero Lock-in</strong>
            <span>you own everything</span>
          </div>
        </div>

        <div className="final-cta-premium__actions">
          <a href="/contact?type=ai-solution" className="final-cta-premium__btn-primary">
            Book a Free AI Architecture Call
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="/case-studies" className="final-cta-premium__btn-secondary">
            View Client Results →
          </a>
        </div>

        <p className="final-cta-premium__trust">
          <span>🔒 NDAs signed before any technical discussion</span>
          <span>⚡ Response within 4 business hours</span>
          <span>✓ No sales pressure — just engineering</span>
        </p>
      </div>
    </section>
  )
}
