import { Card, CardContent } from "@/components/ui/card"

export function SocialProofSection() {
  const stats = [
    { value: "$2.4M", label: "Total Volume Processed" },
    { value: "1,847", label: "Active Affiliates" },
    { value: "12,534", label: "Purchases Tracked" },
    { value: "$127K", label: "Commissions Paid Out" },
    { value: "< 2 min", label: "Average Withdrawal Time" },
  ]

  const testimonials = [
    {
      quote: "Finally, an affiliate program that actually respects affiliates.",
      author: "Sarah Chen",
      role: "Crypto Content Creator",
      detail: "Previously waited 60+ days for payments. Now withdraws weekly.",
    },
    {
      quote: "The transparency alone is worth it. I can verify every single referral.",
      author: "Marcus Thompson",
      role: "NFT Influencer",
      detail: "Tracked $45K in referrals, earned $2,250 in commissions—all verifiable on Etherscan.",
    },
    {
      quote: "No more payment processor rejecting my country. True global access.",
      author: "Priya Desai",
      role: "DeFi Educator (India)",
      detail: "First affiliate program that actually pays her directly without intermediaries.",
    },
  ]

  return (
    <section className="bg-muted/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-balance text-4xl font-bold md:text-5xl">Trusted by the Web3 Community</h2>

        {/* Stats */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-2 bg-card text-center">
              <CardContent className="pt-6">
                <div className="mb-2 text-4xl font-bold text-primary">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.author} className="border-2 bg-card">
              <CardContent className="pt-6">
                <p className="mb-6 text-pretty text-lg font-medium leading-relaxed">"{testimonial.quote}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{testimonial.detail}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
