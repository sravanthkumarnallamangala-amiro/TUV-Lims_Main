import { type ReactNode, useEffect } from 'react'
import { ChatWidget } from '../chat/ChatWidget'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

type PageLayoutProps = { activePath?: string; children?: ReactNode; className?: string }

/** Fades `.reveal` elements in as they scroll into view. Content stays visible if scripts fail. */
function useReveal() {
  useEffect(() => {
    const root = document.documentElement
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (!targets.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.classList.add('reveal-ready')
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target) }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    targets.forEach(target => observer.observe(target))
    const failSafe = window.setTimeout(() => targets.forEach(target => target.classList.add('in')), 4000)
    return () => { observer.disconnect(); window.clearTimeout(failSafe) }
  }, [])
}

export function PageLayout({ activePath = '/', children, className }: PageLayoutProps) {
  useReveal()
  return (
    <div className={['app-shell', className].filter(Boolean).join(' ')}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar activePath={activePath} />
      <main className="app-shell__main" id="main-content">{children}</main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
