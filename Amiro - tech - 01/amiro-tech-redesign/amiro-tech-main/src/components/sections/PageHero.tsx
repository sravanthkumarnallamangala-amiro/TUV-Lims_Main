import type { ReactNode } from 'react'
import { Container } from '../common'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  description: string
  actions?: ReactNode
  aside?: ReactNode
  extra?: ReactNode
}

export function PageHero({ eyebrow, title, description, actions, aside, extra }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div aria-hidden="true" className="page-hero__glow" />
      <Container>
        <div className={['page-hero__layout', aside ? 'page-hero__layout--split' : ''].filter(Boolean).join(' ')}>
          <div className="page-hero__content">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="page-hero__title">{title}</h1>
            <p className="lead">{description}</p>
            {actions ? <div className="actions">{actions}</div> : null}
            {extra}
          </div>
          {aside ? <div className="page-hero__aside">{aside}</div> : null}
        </div>
      </Container>
    </section>
  )
}
