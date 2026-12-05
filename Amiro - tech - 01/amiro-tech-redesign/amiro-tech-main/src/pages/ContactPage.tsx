import { type FormEvent, useEffect, useMemo, useState } from 'react'

import { Icon } from '../components/brand/Icon'
import { Button, Card, Container, FaqAccordion, Grid, Section, SectionHeader, Stack } from '../components/common'
import { PageHero } from '../components/sections/PageHero'
import { office } from '../routes/office'

const requirementTypes = [
  'Custom Software',
  'AI Solution',
  'Voice AI',
  'AI Agent',
  'Automation',
  'Product Demo',
  'Product Waitlist',
  'Early Access',
  'Consultation',
  'Cloud & Platform Engineering',
  'SaaS Platform',
  'Dashboard & Reporting',
  'System Integration',
  'Website',
  'Other',
]

const productInterests = [
  'Not Applicable',
  'IMS for NDT Labs',
  'HR Management System',
  'Voice AI Agent',
  'Business Operations Platform',
  'Other',
]

const nextSteps = ['Technical Review', 'Discovery Architecture Call', 'Solution Blueprint & Scope', 'Fixed-Price Proposal / Demo']

const trustItems = [
  '⚡ Guaranteed Response within 24 Hours',
  '100% Client Code & IP Ownership',
  'Headquartered in Bangalore · Serving Globally',
  '60-Day Post-Launch Warranty',
]

const quickInquiryTypes = ['Custom Software', 'AI Solution', 'Voice AI', 'Product Demo', 'Automation']

const timelineOptions = ['Urgent (< 30 Days)', 'Standard (1 – 3 Months)', 'Flexible / Ongoing']
const scopeOptions = ['Startup MVP', 'Operational System', 'Enterprise Platform']

const faqs = [
  {
    question: 'How fast can our project begin after inquiry?',
    answer:
      'We respond to every submission within 24 hours. After an initial discovery call to clarify your scope and architecture, a technical blueprint and sprint roadmap are delivered within 3 to 5 business days.',
  },
  {
    question: 'Do you sign Non-Disclosure Agreements (NDAs)?',
    answer:
      'Yes, absolutely. We routinely sign standard bilateral NDAs prior to reviewing proprietary business workflows, internal data sets, or technical specifications.',
  },
  {
    question: 'Who owns the intellectual property and code created?',
    answer:
      'You retain 100% complete ownership of all source code, database architectures, APIs, and design assets upon milestone completion. You receive full Git repository access with zero vendor lock-in.',
  },
  {
    question: 'Can you build custom AI and Voice AI agents for our operations?',
    answer:
      'Yes. We build specialized conversational voice receptionists, intelligent document RAG systems, and workflow automation agents engineered to run securely without leaking company data.',
  },
  {
    question: 'Where is your engineering team located?',
    answer:
      'Amiro Tech is headquartered in Bangalore, India, with senior software architects and engineers serving clients across North America, Europe, the Middle East, and Asia-Pacific.',
  },
]

export function ContactPage() {
  const [requirementType, setRequirementType] = useState('')
  const [productInterest, setProductInterest] = useState('Not Applicable')
  const [selectedTimeline, setSelectedTimeline] = useState('Standard (1 – 3 Months)')
  const [selectedScope, setSelectedScope] = useState('Operational System')
  const [emailDraftOpened, setEmailDraftOpened] = useState(false)
  const [delivery, setDelivery] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const directSubmission = import.meta.env.VITE_CONTACT_DIRECT === 'true'

  useEffect(() => {
    const query = new URLSearchParams(window.location.search)
    const products: Record<string, string> = {
      ims: 'IMS for NDT Labs',
      hr: 'HR Management System',
      'voice-ai': 'Voice AI Agent',
      'business-ops': 'Business Operations Platform',
    }
    const intents: Record<string, string> = {
      'product-demo': 'Product Demo',
      waitlist: 'Product Waitlist',
      'early-access': 'Early Access',
      consultation: 'Consultation',
      'product-enquiry': 'Other',
    }
    const service = query.get('service') ?? ''
    setRequirementType(requirementTypes.includes(service) ? service : intents[query.get('type') ?? ''] ?? '')
    setProductInterest(products[query.get('product') ?? ''] ?? 'Not Applicable')
  }, [])

  const nextStepRecommendation = useMemo(() => {
    if (['Product Waitlist', 'Early Access'].includes(requirementType)) {
      return 'Send an interest request to our team. We will confirm availability and demo access within 24 hours.'
    }
    if (productInterest === 'Other') {
      return 'Tell us which product or capability you have in mind in the project details below.'
    }
    if (requirementType === 'Product Demo') {
      return 'We will prepare a customized live product walkthrough focused on your specific operational requirements.'
    }
    if (['AI Solution', 'Voice AI', 'AI Agent'].includes(requirementType)) {
      return 'We will map the AI use case, sub-400ms voice latency feasibility, data integration boundaries, and safest rollout plan.'
    }
    if (['Automation', 'System Integration', 'Dashboard & Reporting'].includes(requirementType)) {
      return 'We will analyze your existing tools, database touchpoints, and pinpoint the highest-ROI automation opportunities.'
    }
    if (requirementType === 'Custom Software' || requirementType === 'SaaS Platform') {
      return 'We will evaluate target users, daily workflows, cloud architecture, and outline a fixed-scope sprint roadmap.'
    }
    return 'Select a project category above or share your requirements. A senior architect will recommend the cleanest, most cost-effective path forward.'
  }, [productInterest, requirementType])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (delivery === 'sending') return

    const formData = new FormData(event.currentTarget)
    const inquiry = {
      company: String(formData.get('company') ?? ''),
      email: String(formData.get('email') ?? ''),
      message: String(formData.get('message') ?? ''),
      name: String(formData.get('name') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      productInterest: String(formData.get('productInterest') ?? ''),
      requirementType: String(formData.get('requirementType') ?? ''),
      timeline: selectedTimeline,
      scope: selectedScope,
      website: String(formData.get('website') ?? ''),
    }

    if (directSubmission) {
      setDelivery('sending')
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(inquiry),
          signal: AbortSignal.timeout(20000),
        })
        const result = await response.json()
        if (!response.ok || result.accepted !== true) throw new Error('Submission not accepted')
        setDelivery('sent')
      } catch {
        setDelivery('error')
      }
      return
    }

    const body = [
      `Name: ${inquiry.name}`,
      `Company: ${inquiry.company}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone}`,
      `Target Solution: ${inquiry.requirementType}`,
      `Product Interest: ${inquiry.productInterest}`,
      `Estimated Timeline: ${inquiry.timeline}`,
      `Estimated Scope: ${inquiry.scope}`,
      '',
      'Project Details / Message:',
      inquiry.message,
    ].join('\n')

    setEmailDraftOpened(true)
    window.location.href = `mailto:info@amirotechsolutions.com?subject=${encodeURIComponent(
      `New Project Inquiry — ${inquiry.company || inquiry.name} (${inquiry.requirementType || 'Consultation'})`,
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="contact-redesign">
      <PageHero
        description="Connect with our senior software architects to discuss your technical roadmap, software development needs, AI initiatives, or product requirements."
        eyebrow="Contact & Project Discovery"
        extra={
          <ul className="hero__trust">
            {trustItems.map((item) => (
              <li key={item}>
                <Icon name="check" /> {item}
              </li>
            ))}
          </ul>
        }
        title={
          <>
            Let's architect your platform <span>with clarity &amp; certainty</span>
          </>
        }
      />

      <Section className="contact-section" id="contact-form">
        <Container>
          {/* Interactive Project Scope Estimator */}
          <div className="project-estimator reveal">
            <div className="estimator-header">
              <div>
                <p className="eyebrow" style={{ marginBottom: '0.2rem' }}>Quick Project Estimator</p>
                <h3>Configure Your Project Scope</h3>
              </div>
              <span className="estimator-sla-badge">
                <Icon name="zap" /> Guaranteed Response &lt; 24h
              </span>
            </div>

            <div className="estimator-group">
              <span className="estimator-group-label">1. Primary Target Solution</span>
              <div className="estimator-options">
                {quickInquiryTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={['estimator-pill', requirementType === type ? 'estimator-pill--active' : ''].filter(Boolean).join(' ')}
                    onClick={() => setRequirementType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))', gap: '1.25rem' }}>
              <div className="estimator-group">
                <span className="estimator-group-label">2. Target Timeline</span>
                <div className="estimator-options">
                  {timelineOptions.map((time) => (
                    <button
                      key={time}
                      type="button"
                      className={['estimator-pill', selectedTimeline === time ? 'estimator-pill--active' : ''].filter(Boolean).join(' ')}
                      onClick={() => setSelectedTimeline(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="estimator-group">
                <span className="estimator-group-label">3. Solution Scale</span>
                <div className="estimator-options">
                  {scopeOptions.map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      className={['estimator-pill', selectedScope === sc ? 'estimator-pill--active' : ''].filter(Boolean).join(' ')}
                      onClick={() => setSelectedScope(sc)}
                    >
                      {sc}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="estimator-summary">
              <div className="estimator-summary-text">
                Selected: <strong>{requirementType || 'Custom Solution'}</strong> · <strong>{selectedTimeline}</strong> · <strong>{selectedScope}</strong>
              </div>
              <span style={{ fontSize: '0.84rem', color: 'var(--blue-700)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Icon name="shield" /> 100% IP Handover · 60-Day Warranty
              </span>
            </div>
          </div>

          <div className="contact-layout contact-layout--premium">
            <Stack className="contact-sidebar" gap="xl">
              <SectionHeader
                description="Share your goals, ask technical questions, or request a system demo. We'll respond with a clear blueprint and immediate next steps."
                eyebrow="Direct Line"
                title="Speak directly with our engineering team."
              />
              <Grid columns={1} gap="sm">
                <Card className="contact-detail" padding="compact">
                  <span>Direct Technical Inquiry</span>
                  <a href="mailto:info@amirotechsolutions.com">info@amirotechsolutions.com</a>
                </Card>
                <Card className="contact-detail" padding="compact">
                  <span id="office-location">Bangalore Engineering HQ</span>
                  <p>
                    <strong>{office.companyName}</strong>
                    <br />
                    {office.name}
                    <br />
                    {office.street}
                    <br />
                    {office.city}, {office.region} – {office.postalCode}, {office.country}
                  </p>
                  <a href={office.mapUrl} target="_blank" rel="noopener noreferrer">
                    Open Bangalore office in Google Maps
                  </a>
                </Card>
                <Card className="contact-detail" padding="compact">
                  <span>Global Operations &amp; Availability</span>
                  <p>Serving clients across North America, Europe, Asia &amp; the Middle East</p>
                  <p style={{ marginTop: '0.4rem', fontSize: '0.84rem', color: 'var(--ink-700)' }}>
                    <strong>Hours:</strong> Mon – Sat, 9:00 AM – 7:00 PM IST
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--green-500)', fontWeight: 700 }}>
                    ⚡ 24-Hour Business Response Guarantee
                  </p>
                </Card>
              </Grid>
            </Stack>

            <Card className="contact-form-card" padding="spacious">
              <div className="contact-form-shell">
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div hidden aria-hidden="true">
                    <label>
                      Leave empty
                      <input name="website" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>
                  <Stack gap="sm">
                    <h2 className="contact-form__title">Tell us about your project</h2>
                    <p className="contact-form__helper">
                      A few details are enough to get started. Fields marked with * are required.
                    </p>
                  </Stack>

                  <div className="form-grid">
                    <label>
                      Name *
                      <input autoComplete="name" name="name" placeholder="Your name" required type="text" />
                    </label>
                    <label>
                      Company Name
                      <input autoComplete="organization" name="company" placeholder="Company name" type="text" />
                    </label>
                    <label>
                      Business Email *
                      <input autoComplete="email" name="email" placeholder="you@company.com" required type="email" />
                    </label>
                    <label>
                      Phone Number (optional)
                      <input autoComplete="tel" name="phone" placeholder="+1 (555) 000-0000" type="tel" />
                    </label>
                  </div>

                  <label>
                    How can we help? *
                    <select
                      name="requirementType"
                      onChange={(event) => setRequirementType(event.target.value)}
                      required
                      value={requirementType}
                    >
                      <option disabled value="">
                        Select a requirement
                      </option>
                      {requirementTypes.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Product interest (optional)
                    <select
                      name="productInterest"
                      onChange={(event) => setProductInterest(event.target.value)}
                      value={productInterest}
                    >
                      {productInterests.map((product) => (
                        <option key={product}>{product}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Project details &amp; goals *
                    <textarea
                      name="message"
                      placeholder="Tell us about your current operational challenges, technical stack, desired features, or timeline goals."
                      required
                      rows={5}
                    />
                  </label>

                  <div className="contact-form__insight" aria-live="polite">
                    <span>Recommended next step</span>
                    <p>{nextStepRecommendation}</p>
                  </div>

                  <div className="contact-form__actions">
                    <Button
                      className="contact-form__submit"
                      size="lg"
                      type="submit"
                      disabled={delivery === 'sending' || delivery === 'sent'}
                    >
                      {delivery === 'sending'
                        ? 'Sending…'
                        : delivery === 'sent'
                        ? 'Request submitted'
                        : directSubmission
                        ? 'Send enquiry'
                        : 'Submit Project Inquiry'}
                    </Button>
                    <a className="contact-form__email-link" href="mailto:info@amirotechsolutions.com">
                      Email us directly
                    </a>
                  </div>

                  <p className="contact-form__delivery-note" role="status">
                    {directSubmission
                      ? delivery === 'sent'
                        ? 'Your inquiry was received. An engineering architect will reach out within 24 hours.'
                        : delivery === 'error'
                        ? 'Submission issue. Please email us directly at info@amirotechsolutions.com.'
                        : 'Your inquiry will be transmitted securely to our engineering team.'
                      : emailDraftOpened
                      ? 'Your email client has opened with your inquiry details. Send it to complete the request.'
                      : 'Submitting prepares your inquiry for immediate review by our senior engineering team.'}
                  </p>

                  <details className="contact-form__privacy" id="enquiry-privacy">
                    <summary>How your inquiry details are protected</summary>
                    <p>
                      Read our <a href="/privacy-policy">Privacy Policy</a> and <a href="/terms-and-conditions">Website Terms</a>.
                    </p>
                    <p>
                      We uphold strict NDA and data privacy standards. Your specifications and contact information are strictly confidential and will never be shared or used for spam.
                    </p>
                  </details>
                </form>
              </div>

              <div className="contact-trust" aria-label="Trust indicators">
                {trustItems.map((item) => (
                  <span className="contact-trust__chip" key={item}>
                    <Icon name="check" /> {item}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* What Happens Next Roadmap */}
      <Section className="page-section page-section--soft">
        <Container>
          <Stack gap="xl">
            <SectionHeader
              description="From first contact to live deployment, we maintain full visibility and steady execution."
              eyebrow="What Happens Next"
              title="A clear, predictable engagement path"
            />
            <div className="contact-next">
              {nextSteps.map((step, index) => (
                <Card className="page-card contact-next__card" key={step}>
                  <Stack gap="sm">
                    <span className="page-card__number">{String(index + 1).padStart(2, '0')}</span>
                    <h2 className="page-card__title">{step}</h2>
                    <p className="page-card__text">
                      We clarify goals, define technical constraints, and deliver an actionable architecture roadmap.
                    </p>
                  </Stack>
                </Card>
              ))}
            </div>

            <SectionHeader
              align="center"
              description="Clear answers about how we start, build, and support your platform."
              eyebrow="Common Questions"
              title="Frequently asked inquiry questions"
            />
            <FaqAccordion items={faqs} />
          </Stack>
        </Container>
      </Section>
    </div>
  )
}
