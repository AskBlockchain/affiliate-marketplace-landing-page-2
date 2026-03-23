import { Check } from "lucide-react"

export function RiskReversalSection() {
  const benefits = [
    "No credit card required",
    "No subscription fees",
    "No contracts to sign",
    "No minimum commitments",
    "Withdraw anytime with no penalties",
    "Cancel anytime (though there's nothing to cancel—just stop sharing links)",
  ]

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-balance text-4xl font-bold md:text-5xl">Zero Risk, All Reward</h2>

        <div className="mx-auto mt-16 max-w-2xl">
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-secondary" />
                <span className="text-pretty leading-relaxed">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
