import { Icon } from '../brand/Icon'
import { Logo } from '../brand/Logo'
import { Container } from '../common'
import { office } from '../../routes/office'

type FooterLink = { href: string; label: string }

const company: FooterLink[] = [
  { href: '/about', label: 'About' },
  { href: '/process', label: 'Our Process' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
]
const services: FooterLink[] = [
  { href: '/services', label: 'Custom Software' },
  { href: '/services', label: 'AI & Generative AI' },
  { href: '/services', label: 'Voice AI' },
  { href: '/services', label: 'Automation & Integration' },
  { href: '/services', label: 'Cloud & Data' },
]
const products: FooterLink[] = [
  { href: '/products', label: 'IMS for NDT Labs' },
  { href: '/products', label: 'HR Management System' },
  { href: '/products', label: 'Voice AI Agent Platform' },
  { href: '/products', label: 'Business Operations Platform' },
]

function LinkGroup({ label, links }: { label: string; links: FooterLink[] }) {
  return (
    <nav aria-label={`Footer ${label.toLowerCase()}`} className="footer__group">
      <p className="footer__group-title">{label}</p>
      <ul>
        {links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}
      </ul>
    </nav>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer__grid">
          <div className="footer__identity">
            <a aria-label="Amiro Tech Solutions, home" href="/"><Logo tone="light" /></a>
            <p>Software, AI, Voice AI, automation and digital platforms for modern businesses.</p>
            <address>
              <span><Icon name="pin" /> {office.name}, {office.city}</span>
              <a href="mailto:info@amirotechsolutions.com"><Icon name="mail" /> info@amirotechsolutions.com</a>
            </address>
            <div className="footer__social">
              <a aria-label="Amiro Tech on LinkedIn" href="https://www.linkedin.com/company/amirotechsolutions" rel="noopener noreferrer" target="_blank"><Icon name="linkedin" /></a>
              <a aria-label="Amiro Tech on Instagram" href="https://www.instagram.com/amirotechsolutions" rel="noopener noreferrer" target="_blank"><Icon name="instagram" /></a>
            </div>
          </div>
          <LinkGroup label="Company" links={company} />
          <LinkGroup label="Services" links={services} />
          <LinkGroup label="Products" links={products} />
        </div>

        <div className="footer__bottom">
          <p>© 2026 {office.companyName}. All rights reserved.</p>
          <nav aria-label="Legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-and-conditions">Terms &amp; Conditions</a>
            <a href="/cookie-policy">Cookies &amp; External Services</a>
          </nav>
        </div>
      </Container>
    </footer>
  )
}
