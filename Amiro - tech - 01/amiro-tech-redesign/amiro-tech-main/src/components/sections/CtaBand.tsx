import type { ReactNode } from 'react'
import { Icon } from '../brand/Icon'
import { Button, Container, Section } from '../common'
import { openChat } from '../chat/ChatWidget'

type CtaBandProps = {
  eyebrow?: string
  title: ReactNode
  description: string
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
  askAi?: boolean
}

export function CtaBand({ eyebrow = 'Next step', title, description, primary, secondary, askAi = true }: CtaBandProps) {
  return (
    <Section className="cta-band">
      <Container>
        <div className="cta-band__panel reveal">
          <div aria-hidden="true" className="cta-band__glow" />
          <p className="eyebrow eyebrow--light">{eyebrow}</p>
          <h2>{title}</h2>
          <p>{description}</p>
          <div className="actions actions--center">
            <Button href={primary.href} size="lg" variant="accent">{primary.label} <Icon name="arrow" /></Button>
            {secondary ? <Button href={secondary.href} size="lg" variant="ghost-light">{secondary.label}</Button> : null}
            {askAi ? <Button onClick={() => openChat()} size="lg" variant="ghost-light"><Icon name="sparkle" /> Ask Amiro AI</Button> : null}
          </div>

          {/* Trust Guarantees Row */}
          <div className="cta-trust-grid" aria-label="Amiro delivery guarantees">
            <div className="cta-trust-pill">
              <Icon name="zap" />
              <span>&lt; 24h SLA Response</span>
            </div>
            <div className="cta-trust-pill">
              <Icon name="shield" />
              <span>Strict Bilateral NDA</span>
            </div>
            <div className="cta-trust-pill">
              <Icon name="code" />
              <span>100% Code Ownership</span>
            </div>
            <div className="cta-trust-pill">
              <Icon name="heart" />
              <span>60-Day Warranty</span>
            </div>
          </div>

          {/* Quick Direct Line */}
          <div className="cta-contact-bar">
            <span>
              <Icon name="pin" /> Bangalore Engineering HQ · Mon – Sat, 9 AM – 7 PM IST
            </span>
            <a href="mailto:info@amirotechsolutions.com">
              <Icon name="mail" /> info@amirotechsolutions.com
            </a>
          </div>
        </div>
      </Container>
    </Section>
  )
}
