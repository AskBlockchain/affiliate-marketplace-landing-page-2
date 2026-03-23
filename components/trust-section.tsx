import { Card, CardContent } from "@/components/ui/card"
import { Shield, Code, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

export function TrustSection() {
  const trustIndicators = [
    {
      icon: Shield,
      title: "Smart Contract Audited",
      description:
        "Security audit by leading firms. Contract source code verified on Etherscan. View the audit report and contract code yourself—complete transparency.",
    },
    {
      icon: Code,
      title: "Built with Industry Standards",
      description:
        "Powered by OpenZeppelin security libraries. ReentrancyGuard, Pausable, and Ownable patterns protect your funds. Battle-tested code used by thousands of protocols.",
    },
    {
      icon: Lock,
      title: "Non-Custodial by Design",
      description:
        "We never hold your funds. Commissions accumulate in the smart contract and transfer directly to your wallet when you withdraw. You maintain full custody.",
    },
  ]

  return (
    <section className="bg-muted/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-balance text-4xl font-bold md:text-5xl">
          Security & Transparency You Can Verify
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {trustIndicators.map((indicator) => (
            <Card key={indicator.title} className="border-2 bg-card">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20">
                  <indicator.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-xl font-bold">{indicator.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{indicator.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" className="gap-2 bg-transparent">
            View Smart Contract on Etherscan
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
