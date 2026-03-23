import { Card, CardContent } from "@/components/ui/card"
import { UserPlus, BarChart3, Shield, Globe2, DollarSign, Blocks } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: UserPlus,
      title: "Self-Service Registration",
      description:
        "Connect your Web3 wallet and you're registered. No applications, no approval waiting periods, no KYC hassles. Start promoting immediately.",
    },
    {
      icon: BarChart3,
      title: "Real-Time Dashboard",
      description:
        "Track every referral, view pending commissions, monitor conversion rates, and see your earning history—all updated live from blockchain events.",
    },
    {
      icon: Shield,
      title: "Fraud-Proof Tracking",
      description:
        "Wallet-based attribution eliminates cookie manipulation, promo code theft, and attribution disputes. If they used your link, you get credited—guaranteed.",
    },
    {
      icon: Globe2,
      title: "Global Accessibility",
      description:
        "Anyone with an internet connection and crypto wallet can participate. No bank account required, no geographic restrictions, no discrimination.",
    },
    {
      icon: DollarSign,
      title: "Transparent Commission Structure",
      description:
        "5% standard commission rate visible on-chain. Platform fees disclosed upfront. No hidden deductions, no surprise changes, no fine print.",
    },
    {
      icon: Blocks,
      title: "Composable & Permissionless",
      description:
        "Built as an open smart contract, not a walled garden. Integrate with any dApp, wallet, or Web3 platform. Your affiliate business, your rules.",
    },
  ]

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-balance text-4xl font-bold md:text-5xl">Built for Modern Affiliates</h2>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-2 transition-all hover:border-primary/50 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 text-lg font-bold">{feature.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
