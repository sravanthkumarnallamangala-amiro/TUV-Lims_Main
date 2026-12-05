import { useEffect, useMemo } from 'react'
import { PageLayout } from '../components/layout'
import { PrivacyPolicyPage, TermsPage, CookiePolicyPage } from '../pages/LegalPages'
import {
  AboutPage,
  CareersPage,
  CaseStudiesPage,
  ContactPage,
  HomePage,
  ProcessPage,
  ProductsPage,
  ServicesPage,
} from '../pages'

import { pageSeo, siteUrl } from './seo'

const routes = [
  { path: '/privacy-policy', Component: PrivacyPolicyPage },
  { path: '/terms-and-conditions', Component: TermsPage },
  { path: '/cookie-policy', Component: CookiePolicyPage },
  { path: '/careers', Component: CareersPage },
  { path: '/', Component: HomePage },
  { path: '/services', Component: ServicesPage },
  { path: '/products', Component: ProductsPage },
  { path: '/about', Component: AboutPage },
  { path: '/process', Component: ProcessPage },
  { path: '/case-studies', Component: CaseStudiesPage },
  { path: '/contact', Component: ContactPage },
]

function setMeta(selector: string, attribute: 'content' | 'href', value: string) {
  const element = document.head.querySelector(selector)

  if (element) {
    element.setAttribute(attribute, value)
  }
}

export function AppRoutes({ pathname }: { pathname?: string }) {
  const path = (pathname ?? window.location.pathname).replace(/\/+$/, '') || '/'
  const matched = routes.find((item) => item.path === path)
  const route = useMemo(() => pageSeo.find(item => item.path === path) ?? { path, title: 'Page Not Found | Amiro Tech Solutions', description: 'The requested page could not be found.' }, [path])
  const Page = matched?.Component

  useEffect(() => {
    const canonical = `${siteUrl}${route.path}`

    document.title = route.title
    setMeta('meta[name="robots"]', 'content', matched ? 'index, follow' : 'noindex, follow')
    setMeta('meta[name="description"]', 'content', route.description)
    setMeta('meta[property="og:title"]', 'content', route.title)
    setMeta('meta[property="og:description"]', 'content', route.description)
    setMeta('meta[property="og:url"]', 'content', canonical)
    setMeta('meta[name="twitter:title"]', 'content', route.title)
    setMeta('meta[name="twitter:description"]', 'content', route.description)
    setMeta('link[rel="canonical"]', 'href', canonical)
  }, [route, matched])

  return (
    <PageLayout activePath={route.path}>
      {Page ? <Page /> : <section className="not-found"><div className="container"><p className="eyebrow">404</p><h1>Page not found</h1><p className="lead">This page may have moved or no longer exists.</p><div className="actions"><a className="button button--primary" href="/">Return to home</a><a className="button button--secondary" href="/contact">Contact us</a></div></div></section>}
    </PageLayout>
  )
}
