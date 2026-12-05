import { useState } from 'react'
import { Icon } from '../brand/Icon'
import { Container, Section, SectionHeader } from '../common'

type Testimonial = {
  quote: string
  author: string
  role: string
  company: string
  impact: string
  metricLabel: string
  rating: number
  tag: string
}

const testimonials: Testimonial[] = [
  {
    company: 'Scientech Services',
    tag: 'Laboratory & NDT Operations',
    role: 'Operations & Quality Director',
    author: 'R. K. Sharma',
    rating: 5,
    quote:
      'Amiro Tech transformed our entire inventory, calibration and audit workflow. What previously took days of manual paperwork is now completely digitized and audit-ready in minutes.',
    impact: '98% faster audit preparation',
    metricLabel: 'Audit Readiness',
  },
  {
    company: 'B2B Logistics Platform',
    tag: 'Workflow Automation',
    role: 'Head of Technology',
    author: 'Vikram Mehta',
    rating: 5,
    quote:
      'The engineering discipline that Amiro Tech brings is rare. They helped us replace fragile spreadsheet handoffs with robust Python/FastAPI services and a clean React dashboard that our ground staff loves.',
    impact: '4.2x operational throughput',
    metricLabel: 'Processing Speed',
  },
  {
    company: 'Healthcare & Wellness Group',
    tag: 'Conversational Voice AI',
    role: 'Managing Partner',
    author: 'Dr. Anita Rao',
    rating: 5,
    quote:
      'Our AI voice receptionist now manages patient inquiries and schedules appointments 24/7 with zero dropped calls. It integrated directly into our calendar and CRM smoothly.',
    impact: 'Zero missed inbound calls',
    metricLabel: '24/7 Coverage',
  },
]

export function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const current = testimonials[active]

  return (
    <Section className="testimonials-section" tone="soft">
      <Container>
        <SectionHeader
          align="center"
          description="Real outcomes from businesses that trust Amiro Tech to engineer their mission-critical software, automation, and AI platforms."
          eyebrow="Proven Impact"
          title="Engineered for business performance & trust"
        />

        <div className="testimonials-card reveal">
          <div className="testimonials-card__badge-row">
            <span className="testimonials-tag">
              <Icon name="shield" /> {current.tag}
            </span>
            <div className="testimonials-stars" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: current.rating }).map((_, i) => (
                <Icon key={i} name="star" />
              ))}
            </div>
          </div>

          <blockquote className="testimonials-quote">
            “{current.quote}”
          </blockquote>

          <div className="testimonials-footer">
            <div className="testimonials-author">
              <strong>{current.author}</strong>
              <span>
                {current.role} · <em>{current.company}</em>
              </span>
            </div>

            <div className="testimonials-metric">
              <span className="testimonials-metric__label">{current.metricLabel}</span>
              <strong className="testimonials-metric__val">
                <Icon name="check" /> {current.impact}
              </strong>
            </div>
          </div>

          <div className="testimonials-nav" role="tablist" aria-label="Client testimonial selector">
            {testimonials.map((t, idx) => (
              <button
                key={t.company}
                type="button"
                role="tab"
                aria-selected={active === idx}
                aria-label={`View testimonial from ${t.company}`}
                className={['testimonials-dot', active === idx ? 'testimonials-dot--active' : ''].filter(Boolean).join(' ')}
                onClick={() => setActive(idx)}
              >
                <span>{t.company}</span>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}

