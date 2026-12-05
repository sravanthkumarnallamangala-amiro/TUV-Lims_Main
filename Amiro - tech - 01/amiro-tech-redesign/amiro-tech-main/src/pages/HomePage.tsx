import { AssistantSpotlight, CaseStudySection, HeroSection, ProcessSection, ServicesSection, StatsStrip, TechSection, TestimonialsSection, TrustBar, WhySection } from '../components/home'
import { CtaBand } from '../components/sections/CtaBand'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <StatsStrip />
      <ServicesSection />
      <AssistantSpotlight />
      <WhySection />
      <ProcessSection />
      <CaseStudySection />
      <TestimonialsSection />
      <TechSection />
      <CtaBand
        description="Tell us about your business challenge, software requirement, or AI initiative. A senior software architect will evaluate technical feasibility and recommend the clearest next step within 24 hours."
        eyebrow="Direct Architect Engagement"
        primary={{ href: '/contact?type=consultation', label: 'Book a strategy call' }}
        secondary={{ href: '/services', label: 'Explore capabilities' }}
        title={<>Have a business challenge? <span>Let's architect the right solution.</span></>}
      />
    </>
  )
}
