import {
  AnimatedStatsBar,
  CaseStudyPreviewSection,
  FinalCTASection,
  HeroSection,
  ProcessPreviewSection,
  ServicesOverviewSection,
  StudioTeaserSection,
  TechnologySection,
  TrustMarquee,
  WhyAmiroBento,
} from '../components/home'

export function HomePage() {
  return (
    <>
      {/* 1. High-Impact Hero with Live Command Deck */}
      <HeroSection />

      {/* 2. Real-Time Operational Performance Metrics */}
      <AnimatedStatsBar />

      {/* 3. Enterprise Clients & Ecosystem Trust Marquee */}
      <TrustMarquee />

      {/* 4. Core Offerings: Software, AI, Voice AI, Automation */}
      <ServicesOverviewSection />

      {/* 5. Why Amiro Engineering Bento (Speed, Zero Tech Debt, Security) */}
      <WhyAmiroBento />

      {/* 6. Interactive AI Studio & ROI Simulator Callout */}
      <StudioTeaserSection />

      {/* 7. Audited Client Case Studies & Production Proof */}
      <CaseStudyPreviewSection />

      {/* 8. Clear 5-Step Delivery Journey */}
      <ProcessPreviewSection />

      {/* 9. Enterprise-Grade Technology Stack */}
      <TechnologySection />

      {/* 10. Conversion Closing CTA */}
      <FinalCTASection />
    </>
  )
}
