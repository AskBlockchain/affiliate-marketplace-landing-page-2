import { Check, X } from "lucide-react"

export function ComparisonSection() {
  const comparisons = [
    {
      feature: "Payment Speed",
      traditional: "30-90 days",
      ours: "Instant withdrawal anytime",
      isAdvantage: true,
    },
    {
      feature: "Transparency",
      traditional: "Opaque algorithms",
      ours: "100% on-chain verification",
      isAdvantage: true,
    },
    {
      feature: "Minimum Payout",
      traditional: "$50-$100 typical",
      ours: "No minimum",
      isAdvantage: true,
    },
    {
      feature: "Attribution",
      traditional: "Cookie-based (fragile)",
      ours: "Wallet-based (fraud-proof)",
      isAdvantage: true,
    },
    {
      feature: "Geographic Access",
      traditional: "Restricted by processors",
      ours: "Global, permissionless",
      isAdvantage: true,
    },
    {
      feature: "Commission Changes",
      traditional: "Unilateral platform decisions",
      ours: "Governed by smart contract",
      isAdvantage: true,
    },
    {
      feature: "Payment Fees",
      traditional: "5-7% typical",
      ours: "Gas fees only (~$2-5)",
      isAdvantage: true,
    },
    {
      feature: "Platform Control",
      traditional: "Can suspend accounts arbitrarily",
      ours: "Decentralized, no deplatforming",
      isAdvantage: true,
    },
  ]

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-balance text-4xl font-bold md:text-5xl">
          Traditional vs. Blockchain Affiliate Marketing
        </h2>

        <div className="mt-16 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2">
                <th className="p-4 text-left font-bold">Feature</th>
                <th className="p-4 text-left font-bold">Traditional Platforms</th>
                <th className="p-4 text-left font-bold text-primary">AffiliateMarketplace</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((comparison, index) => (
                <tr key={comparison.feature} className={index % 2 === 0 ? "bg-muted/30" : ""}>
                  <td className="p-4 font-medium">{comparison.feature}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <X className="h-5 w-5 flex-shrink-0 text-destructive" />
                      <span className="text-muted-foreground">{comparison.traditional}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Check className="h-5 w-5 flex-shrink-0 text-secondary" />
                      <span className="font-medium">{comparison.ours}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
