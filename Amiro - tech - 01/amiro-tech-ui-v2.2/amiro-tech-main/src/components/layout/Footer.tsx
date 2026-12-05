import { Container } from '../common'
import { office } from '../../routes/office'

const groups = [
  {
    label: 'Services',
    links: [
      { href: '/services#product-platform-engineering', label: 'Custom Software' },
      { href: '/services#intelligence-automation', label: 'AI & Voice AI' },
      { href: '/services#intelligence-automation', label: 'Automation' },
      { href: '/services#integration-insight', label: 'Integration & Reporting' },
    ],
  },
  {
    label: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/process', label: 'Delivery process' },
      { href: '/case-studies', label: 'Case study' },
      { href: '/products', label: 'Products' },
      { href: '/careers', label: 'Careers' },
    ],
  },
  {
    label: 'Contact',
    links: [
      { href: 'mailto:info@amirotechsolutions.com', label: 'info@amirotechsolutions.com' },
      { href: '/contact?type=consultation', label: 'Book a consultation' },
      { href: '/contact?type=product-demo', label: 'Request a product demo' },
      { href: office.mapUrl, label: 'Office on Google Maps', external: true },
    ],
  },
]

const social = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/amirotechsolutions',
    icon: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7m0-10v.01M12 17v-4a3 3 0 0 1 6 0v4m-6 0v-7" /></>,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/amirotechsolutions',
    icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></>,
  },
]

export function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer__top">
          <div className="footer__identity">
            <a href="/" aria-label="Amiro Tech Solutions — home">
              <img className="footer__logo" src="/amiro-logo.svg" alt="Amiro Tech Solutions" width="152" height="44" />
            </a>
            <p>Custom software, AI, Voice AI and workflow automation for growing businesses.</p>
            <address>
              {office.companyName}
              <br />
              {office.name}, {office.street}
              <br />
              {office.city}, {office.region} {office.postalCode}, {office.country}
            </address>
            <div className="footer__social">
              {social.map((item) => (
                <a aria-label={item.label} href={item.href} key={item.label} rel="noopener noreferrer" target="_blank">
                  <svg aria-hidden="true" viewBox="0 0 24 24">{item.icon}</svg>
                </a>
              ))}
            </div>
          </div>
          {groups.map((group) => (
            <nav aria-label={`Footer ${group.label.toLowerCase()}`} key={group.label}>
              <p className="footer__title">{group.label}</p>
              <div className="footer__links">
                {group.links.map((link) => (
                  <a
                    href={link.href}
                    key={link.label}
                    {...('external' in link && link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
          ))}
        </div>
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {office.companyName}. All rights reserved.</p>
          <nav aria-label="Legal" className="footer__legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-and-conditions">Terms &amp; Conditions</a>
            <a href="/cookie-policy">Cookies &amp; External Services</a>
          </nav>
        </div>
      </Container>
    </footer>
  )
}
