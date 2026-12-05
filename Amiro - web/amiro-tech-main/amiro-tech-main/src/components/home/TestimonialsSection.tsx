import { useState } from 'react'

const TESTIMONIALS = [
  {
    quote: "Amiro's Voice AI cut our appointment booking time by 80%. The 260ms response latency is genuinely imperceptible — patients think they're talking to a human receptionist.",
    name: "Dr. Rajesh Mehta",
    title: "Chief Medical Officer",
    company: "Vitalis Healthcare Group",
    industry: "Healthcare",
    avatar: "RM",
    result: "80% faster booking",
    accentColor: "#3bc9db",
  },
  {
    quote: "We deployed their RAG copilot across our NDT lab operations. Compliance audit time dropped from 3 days to 4 hours. The zero-hallucination guarantee is not marketing — it actually holds up in production.",
    name: "Arun Sharma",
    title: "Operations Director",
    company: "Scientech Services",
    industry: "NDT Laboratory",
    avatar: "AS",
    result: "93% faster audits",
    accentColor: "#e7a300",
  },
  {
    quote: "The Amiro team embedded into our logistics platform within a week. Their autonomous customs clearance agent eliminated our biggest manual bottleneck — saving 14 hours of staff time per shipment batch.",
    name: "Priya Nair",
    title: "Head of Supply Chain",
    company: "Apex Logistics",
    industry: "Enterprise Logistics",
    avatar: "PN",
    result: "14hrs saved per batch",
    accentColor: "#10b981",
  },
]

export function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const t = TESTIMONIALS[active]

  return (
    <section className="testimonials-section" aria-label="Client testimonials">
      <div className="testimonials-section__inner">
        <div className="testimonials__label">
          <span className="navbar__badge-dot" />
          <span>CLIENT SUCCESS STORIES</span>
        </div>
        <h2 className="testimonials__heading">
          Trusted by <span className="text-shimmer">Forward-Thinking Teams</span>
        </h2>
        <p className="testimonials__sub">Real outcomes. Real production deployments. Zero slide decks.</p>

        <div className="testimonials__stage">
          <div className="testimonials__card border-beam" key={active}>
            <div className="testimonials__quote-mark">"</div>
            <blockquote className="testimonials__quote">{t.quote}</blockquote>
            <div className="testimonials__result-pill" style={{ background: `${t.accentColor}18`, borderColor: `${t.accentColor}40`, color: t.accentColor }}>
              ↑ {t.result}
            </div>
            <div className="testimonials__author">
              <div className="testimonials__avatar" style={{ background: `${t.accentColor}20`, color: t.accentColor, borderColor: `${t.accentColor}40` }}>
                {t.avatar}
              </div>
              <div>
                <strong className="testimonials__name">{t.name}</strong>
                <span className="testimonials__role">{t.title}, {t.company}</span>
                <span className="testimonials__industry">{t.industry}</span>
              </div>
            </div>
          </div>

          <div className="testimonials__nav">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`testimonials__dot ${active === i ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`View testimonial ${i + 1}`}
                style={active === i ? { background: TESTIMONIALS[i].accentColor, boxShadow: `0 0 10px ${TESTIMONIALS[i].accentColor}60` } : {}}
              />
            ))}
          </div>

          <div className="testimonials__mini-list">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={i}
                type="button"
                className={`testimonials__mini-card ${active === i ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
                style={active === i ? { borderColor: item.accentColor, background: `${item.accentColor}08` } : {}}
              >
                <div className="testimonials__mini-avatar" style={{ background: `${item.accentColor}20`, color: item.accentColor }}>{item.avatar}</div>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.company}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
