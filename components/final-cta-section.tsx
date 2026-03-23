import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-accent to-secondary py-20 text-primary-foreground md:py-32">
      <div className="container relative z-10 mx-auto px-4 text-center">
        <h2 className="mb-4 text-balance text-4xl font-bold md:text-5xl">
          Join 1,800+ Affiliates Earning Transparently
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-balance text-lg text-primary-foreground/90 md:text-xl">
          The future of affiliate marketing is transparent, instant, and trustless. Be part of it.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" variant="secondary" className="w-full gap-2 sm:w-auto">
            Connect Wallet & Register Now
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full gap-2 border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
          >
            <Play className="h-4 w-4" />
            View Demo Video
          </Button>
        </div>

        <p className="mt-6 text-sm text-primary-foreground/80">Takes less than 2 minutes. Start earning today.</p>
      </div>

      {/* Decorative background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>
    </section>
  )
}
