import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { FeaturesSection } from "@/components/features-section"
import { SocialProofSection } from "@/components/social-proof-section"
import { ComparisonSection } from "@/components/comparison-section"
import { TrustSection } from "@/components/trust-section"
import { GetStartedSection } from "@/components/get-started-section"
import { FAQSection } from "@/components/faq-section"
import { RiskReversalSection } from "@/components/risk-reversal-section"
import { FinalCTASection } from "@/components/final-cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <SocialProofSection />
      <ComparisonSection />
      <TrustSection />
      <GetStartedSection />
      <FAQSection />
      <RiskReversalSection />
      <FinalCTASection />
      <Footer />
    </main>
  )
}
