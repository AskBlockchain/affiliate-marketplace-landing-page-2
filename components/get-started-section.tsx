import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function GetStartedSection() {
  const steps = [
    {
      number: "1",
      title: "Connect Your Wallet",
      description:
        'Install MetaMask or use any Web3 wallet. Click "Connect Wallet" and approve the connection. Your wallet address becomes your affiliate ID.',
    },
    {
      number: "2",
      title: "Register as Affiliate",
      description:
        "One-click registration transaction (costs ~$3 in gas fees). Once confirmed, you're officially registered and your unique referral link is generated.",
    },
    {
      number: "3",
      title: "Share & Earn",
      description:
        "Copy your referral link and share it anywhere—social media, blog posts, newsletters, Discord. Every purchase through your link earns you 5% commission, tracked automatically on-chain.",
    },
  ]

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-balance text-4xl font-bold md:text-5xl">
          Start Earning in 3 Simple Steps
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <Card key={step.number} className="relative border-2 bg-card">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground">
                  {step.number}
                </div>
                <h3 className="mb-3 text-xl font-bold">{step.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" className="gap-2">
            Get Started Now (Free to Join)
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
