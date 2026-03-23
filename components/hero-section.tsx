import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight md:text-7xl">
            Affiliate Marketing, Reimagined for Web3
          </h1>
          <p className="mb-8 text-balance text-xl text-muted-foreground md:text-2xl">
            Transparent commissions. Instant payouts. Zero trust required.
          </p>
          <p className="mx-auto mb-10 max-w-3xl text-pretty text-base leading-relaxed text-foreground/80 md:text-lg">
            Traditional affiliate programs keep you waiting 30-90 days for commissions, hidden behind opaque tracking
            systems and unreliable payment schedules. AffiliateMarketplace changes everything. Built on Ethereum smart
            contracts, your referrals are recorded immutably on-chain, commissions calculate automatically, and you
            withdraw earnings anytime—all without trusting a middleman.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="w-full gap-2 sm:w-auto">
              Connect Wallet & Start Earning
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="w-full gap-2 sm:w-auto bg-transparent">
              <Play className="h-4 w-4" />
              See How It Works
            </Button>
          </div>

          {/* Dashboard mockup */}
          <div className="mt-16 rounded-xl border bg-card p-4 shadow-2xl">
            <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 flex items-center justify-center">
              <div className="text-center">
                <div className="mb-4 text-6xl">📊</div>
                <p className="text-sm text-muted-foreground">Real-time commission tracking dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>
    </section>
  )
}
