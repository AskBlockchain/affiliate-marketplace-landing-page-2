import { Clock, HelpCircle, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function ProblemSection() {
  const problems = [
    {
      icon: Clock,
      title: "Payment Delays",
      description:
        "Wait 30-90 days for your hard-earned commissions. Monthly payment cycles mean your money sits in their account, not yours.",
    },
    {
      icon: HelpCircle,
      title: "Zero Transparency",
      description:
        "Cookie tracking, attribution disputes, and black-box algorithms. You never really know if you're getting paid fairly.",
    },
    {
      icon: Globe,
      title: "Geographic Barriers",
      description:
        "Payment processors exclude entire countries. Minimum thresholds and high fees eat into your earnings.",
    },
  ]

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-balance text-4xl font-bold md:text-5xl">
          The Broken Promise of Traditional Affiliate Programs
        </h2>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {problems.map((problem) => (
            <Card key={problem.title} className="border-2">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                  <problem.icon className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="mb-3 text-xl font-bold">{problem.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{problem.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
