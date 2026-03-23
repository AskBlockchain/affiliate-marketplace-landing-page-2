import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Zap, Wallet } from "lucide-react"

export function SolutionSection() {
  const solutions = [
    {
      icon: CheckCircle2,
      title: "Instant Attribution, Forever Verified",
      description:
        'Your wallet address becomes your unique affiliate ID. When someone clicks your referral link and makes a purchase, the smart contract records the transaction on-chain—immutable, transparent, and verifiable by anyone. No more "sorry, we couldn\'t track that conversion".',
    },
    {
      icon: Zap,
      title: "Automatic Commission Distribution",
      description:
        "The moment a purchase completes, the smart contract automatically calculates your 5% commission and adds it to your pending balance. No waiting. No manual processing. No errors. It's coded into the blockchain.",
    },
    {
      icon: Wallet,
      title: "Withdraw Anytime, Pay Nothing",
      description:
        "Your commissions are yours. Withdraw $10 or $10,000—there's no minimum threshold, no monthly cycle, no approval needed. Click withdraw, sign the transaction, and funds hit your wallet in seconds.",
    },
  ]

  return (
    <section className="bg-muted/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-balance text-4xl font-bold md:text-5xl">
          How AffiliateMarketplace Solves This
        </h2>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {solutions.map((solution) => (
            <Card key={solution.title} className="border-2 bg-card">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
                  <solution.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="mb-3 text-xl font-bold">{solution.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{solution.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Flow diagram */}
        <div className="mt-16 rounded-xl border-2 bg-card p-8">
          <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
            <div className="text-center">
              <div className="mb-2 text-3xl">🔗</div>
              <p className="text-sm font-medium">User clicks link</p>
            </div>
            <div className="text-2xl text-muted-foreground">→</div>
            <div className="text-center">
              <div className="mb-2 text-3xl">✅</div>
              <p className="text-sm font-medium">Smart contract verifies</p>
            </div>
            <div className="text-2xl text-muted-foreground">→</div>
            <div className="text-center">
              <div className="mb-2 text-3xl">💳</div>
              <p className="text-sm font-medium">Purchase processed</p>
            </div>
            <div className="text-2xl text-muted-foreground">→</div>
            <div className="text-center">
              <div className="mb-2 text-3xl">💰</div>
              <p className="text-sm font-medium">Commission calculated</p>
            </div>
            <div className="text-2xl text-muted-foreground">→</div>
            <div className="text-center">
              <div className="mb-2 text-3xl">🎉</div>
              <p className="text-sm font-medium">Withdraw anytime</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
