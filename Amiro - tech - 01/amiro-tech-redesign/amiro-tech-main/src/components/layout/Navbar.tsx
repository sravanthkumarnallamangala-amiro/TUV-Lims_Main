import { useEffect, useRef, useState } from 'react'
import { Icon } from '../brand/Icon'
import { Logo } from '../brand/Logo'
import { openChat } from '../chat/ChatWidget'
import { Container } from '../common'

type NavItem = { href: string; label: string }

const defaultItems: NavItem[] = [
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/process', label: 'Process' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
]

export function Navbar({ activePath = '/', items = defaultItems }: { activePath?: string; items?: NavItem[] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setIsMenuOpen(false); toggleRef.current?.focus() }
    }
    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeOnDesktop = () => { if (desktop.matches) setIsMenuOpen(false) }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [isMenuOpen])

  return (
    <header className={['navbar', scrolled ? 'navbar--scrolled' : ''].filter(Boolean).join(' ')} ref={headerRef}>
      <Container>
        <nav aria-label="Primary" className="navbar__inner">
          <a aria-label="Amiro Tech Solutions, home" className="navbar__brand" href="/"><Logo /></a>

          <div className="navbar__links">
            {items.map(item => (
              <a aria-current={activePath === item.href ? 'page' : undefined} className="navbar__link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="navbar__actions">
            <button className="navbar__ask" onClick={() => openChat()} type="button">
              <Icon name="sparkle" /> Ask AI
            </button>
            <a className="button button--primary button--sm" href="/contact">Contact us</a>
          </div>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
            className="navbar__menu-button"
            onClick={() => setIsMenuOpen(current => !current)}
            ref={toggleRef}
            type="button"
          >
            <Icon name={isMenuOpen ? 'close' : 'menu'} />
          </button>
        </nav>

        <div className={['navbar__mobile', isMenuOpen ? 'navbar__mobile--open' : ''].filter(Boolean).join(' ')} id="mobile-navigation">
          {items.map(item => (
            <a aria-current={activePath === item.href ? 'page' : undefined} className="navbar__mobile-link" href={item.href} key={item.href} onClick={() => setIsMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <div className="navbar__mobile-actions">
            <button className="button button--secondary" onClick={() => { setIsMenuOpen(false); openChat() }} type="button"><Icon name="sparkle" /> Ask Amiro AI</button>
            <a className="button button--primary" href="/contact?type=consultation">Book a strategy call</a>
          </div>
        </div>
      </Container>
    </header>
  )
}
