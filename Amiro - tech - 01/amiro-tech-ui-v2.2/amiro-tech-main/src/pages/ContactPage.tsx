import { type FormEvent, useEffect, useMemo, useState } from 'react'

import { Button, Card, Container, Icon, PageHero, Section, SectionHeader } from '../components/common'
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

const nextSteps = [
  { title: 'Review', text: 'We read your enquiry and the business context you shared.' },
  { title: 'Discovery call', text: 'A short conversation to clarify goals, users and constraints.' },
  { title: 'Recommendation', text: 'We suggest the most practical approach and first step.' },
  { title: 'Proposal or demo', text: 'A scoped proposal, or a focused product demonstration.' },
]

const quickInquiryTypes = ['Custom Software', 'AI Solution', 'Voice AI', 'Product Demo', 'Automation']

const faqs = [
  {
    answer: 'Most projects begin with a focused discovery conversation and a clear next-step plan.',
    question: 'How does a project usually start?',
  },
  {
    answer: 'Yes. We can work from an existing workflow, spreadsheet, tool, or business challenge.',
    question: 'Can you help define the requirements?',
  },
  {
    answer: 'Yes. We build practical AI, Voice AI, automation, and software systems around real operations.',
    question: 'Do you build AI and automation systems?',
  },
  {
    answer: 'Yes. We work with clients in India and internationally, both remotely and in person.',
    question: 'Do you work with clients outside India?',
  },
  {
    answer: 'Please do not send passwords, payment details or confidential data through this form. If your project involves sensitive material, mention it and we will agree a secure way to share it.',
    question: 'What should I avoid sharing in the form?',
  },
]

export function ContactPage() {
  const [requirementType, setRequirementType] = useState('')
  const [productInterest, setProductInterest] = useState('Not Applicable')
  const [emailDraftOpened, setEmailDraftOpened] = useState(false)
  const [delivery, setDelivery] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const directSubmission = import.meta.env.VITE_CONTACT_DIRECT === 'true'

  useEffect(() => {
    const query = new URLSearchParams(window.location.search)
    const products: Record<string, string> = { ims: 'IMS for NDT Labs', hr: 'HR Management System', 'voice-ai': 'Voice AI Agent', 'business-ops': 'Business Operations Platform' }
    const intents: Record<string, string> = { 'product-demo': 'Product Demo', waitlist: 'Product Waitlist', 'early-access': 'Early Access', consultation: 'Consultation', 'product-enquiry': 'Other' }
    const service = query.get('service') ?? ''
    // Static HTML has no query string; apply browser-only defaults after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRequirementType(requirementTypes.includes(service) ? service : intents[query.get('type') ?? ''] ?? '')
    setProductInterest(products[query.get('product') ?? ''] ?? 'Not Applicable')
  }, [])

  const nextStepRecommendation = useMemo(() => {
    if (['Product Waitlist', 'Early Access'].includes(requirementType)) {
      return 'Send an interest request to our team. We will confirm availability and next steps; this does not automatically enroll you in a mailing list.'
    }
    if (productInterest === 'Other') {
      return 'Tell us which product or capability you have in mind in the project details below.'
    }
    if (requirementType === 'Product Demo') {
      return 'We will prepare a focused product demo conversation around your selected product.'
    }

    if (['AI Solution', 'Voice AI', 'AI Agent'].includes(requirementType)) {
      return 'We will map the AI use case, data flow, human handoff, and safest first implementation.'
    }

    if (['Automation', 'System Integration', 'Dashboard & Reporting'].includes(requirementType)) {
      return 'We will review the current workflow, tools, data sources, and automation opportunities.'
    }

    if (requirementType === 'Custom Software' || requirementType === 'SaaS Platform') {
      return 'We will clarify users, workflows, scope, architecture, and the best build path.'
    }

    return 'Choose a quick inquiry type or describe your requirement, and we will recommend the clearest next step.'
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
      website: String(formData.get('website') ?? ''),
    }

    if (directSubmission) {
      setDelivery('sending')
      try {
        const response = await fetch('/api/contact', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(inquiry), signal: AbortSignal.timeout(20000),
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
      `Requirement Type: ${inquiry.requirementType}`,
      `Product Interest: ${inquiry.productInterest}`,
      '',
      'Message:',
      inquiry.message,
    ].join('\n')

    setEmailDraftOpened(true)
    window.location.href = `mailto:info@amirotechsolutions.com?subject=${encodeURIComponent(
      'New Website Inquiry',
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact"
        title="Tell us what you need to build."
        lead="Share your business challenge, software requirement, AI initiative or the product you would like to explore. We will recommend a clear next step."
      />

      <Section id="contact-form">
        <Container>
          <div className="contact-layout">
            <div className="contact-info">
              <Card>
                <span>Email</span>
                <a href="mailto:info@amirotechsolutions.com">info@amirotechsolutions.com</a>
              </Card>
              <Card>
                <span id="office-location">Office</span>
                <address>
                  <strong style={{ color: 'var(--text)' }}>{office.companyName}</strong>
                  <br />{office.name}
                  <br />{office.street}
                  <br />{office.city}, {office.region} – {office.postalCode}, {office.country}
                </address>
                <a className="text-link" href={office.mapUrl} target="_blank" rel="noopener noreferrer">View on Google Maps <Icon name="external" /></a>
              </Card>
              <Card>
                <span>Coverage</span>
                <p>Based in Bengaluru, serving clients in India and internationally.</p>
              </Card>
            </div>

            <Card padding="spacious">
              <form className="form" onSubmit={handleSubmit}>
                <div hidden aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
                <div className="form__head">
                  <h2>Project enquiry</h2>
                  <p>A few details are enough to start. Fields marked * are required.</p>
                </div>
                <div className="field" role="group" aria-label="Quick inquiry choices">
                  <span>What is it about?</span>
                  <div className="chips">
                    {quickInquiryTypes.map((type) => (
                      <button aria-pressed={requirementType === type} className="chip" key={type} onClick={() => setRequirementType(type)} type="button">
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form__grid">
                  <label className="field">Name *<input autoComplete="name" name="name" placeholder="Your name" required type="text" /></label>
                  <label className="field"><span>Company <small>(optional)</small></span><input autoComplete="organization" name="company" placeholder="Company name" type="text" /></label>
                  <label className="field">Work email *<input autoComplete="email" name="email" placeholder="you@company.com" required type="email" /></label>
                  <label className="field"><span>Phone <small>(optional)</small></span><input autoComplete="tel" name="phone" placeholder="Phone number" type="tel" /></label>
                  <label className="field">
                    How can we help? *
                    <select name="requirementType" onChange={(event) => setRequirementType(event.target.value)} required value={requirementType}>
                      <option disabled value="">Select a requirement</option>
                      {requirementTypes.map((type) => <option key={type}>{type}</option>)}
                    </select>
                  </label>
                  <label className="field">
                    <span>Product interest <small>(optional)</small></span>
                    <select name="productInterest" onChange={(event) => setProductInterest(event.target.value)} value={productInterest}>
                      {productInterests.map((product) => <option key={product}>{product}</option>)}
                    </select>
                  </label>
                </div>
                <label className="field">
                  Project details *
                  <textarea name="message" placeholder="Describe the business challenge, current workflow, timeline or product interest." required rows={6} />
                </label>
                <div className="form__insight" aria-live="polite">
                  <Icon name="info" />
                  <p><b>Recommended next step</b>{nextStepRecommendation}</p>
                </div>
                <div className="actions">
                  <Button size="lg" type="submit" disabled={delivery === 'sending' || delivery === 'sent'}>
                    {delivery === 'sending' ? 'Sending…' : delivery === 'sent' ? 'Request submitted' : directSubmission ? 'Send enquiry' : 'Prepare email enquiry'}
                    {delivery === 'idle' ? <Icon name="arrow" /> : null}
                  </Button>
                  <a className="text-link" href="mailto:info@amirotechsolutions.com">Or email us directly</a>
                </div>
                <p className="form__note" role="status">
                  {directSubmission
                    ? delivery === 'sent' ? 'Your enquiry was accepted for email delivery. Our team will review your request.' : delivery === 'error' ? 'We could not confirm submission. Your details are still here. Please email us directly if you need help.' : 'Your enquiry will be emailed to our team when you select Send enquiry.'
                    : emailDraftOpened
                    ? 'Your email app should open with your enquiry. Please send the email there to complete your request. If nothing opens, email info@amirotechsolutions.com directly; your details remain in this form.'
                    : 'This opens a pre-filled draft in your email app. Review and send it to complete your enquiry — nothing is sent automatically.'}
                </p>
                <details className="form__privacy" id="enquiry-privacy">
                  <summary>How your enquiry details are used</summary>
                  <p>This form prepares or sends your contact details and message to Amiro Tech Solutions Pvt Ltd to respond to your enquiry. Direct submissions pass through our email delivery provider. Please do not include passwords, payment information, or confidential project data. For questions about your information, contact <a href="mailto:info@amirotechsolutions.com">info@amirotechsolutions.com</a>.</p>
                  <p>Read our <a href="/privacy-policy">Privacy Policy</a> and <a href="/terms-and-conditions">website terms</a>.</p>
                </details>
              </form>
            </Card>
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionHeader eyebrow="What happens next" title="From enquiry to a clear plan." description="After you get in touch, this is how we take it forward." />
          <ol className="steps steps--4" style={{ marginTop: 48 }}>
            {nextSteps.map((step, index) => (
              <li className="step" key={step.title}>
                <span className="step__num">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="split">
            <SectionHeader eyebrow="FAQ" title="Common questions." />
            <div className="faq">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
