import { ExternalLink } from "lucide-react"

export function Footer() {
  const links = ["Documentation", "Smart Contract", "Audit Report", "FAQ", "Discord Community", "Twitter"]

  return (
    <footer className="border-t bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h3 className="mb-2 text-2xl font-bold">AffiliateMarketplace</h3>
          <p className="text-sm text-muted-foreground">Decentralized Affiliate Marketing Infrastructure</p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-6">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link}
              <ExternalLink className="h-3 w-3" />
            </a>
          ))}
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-secondary" />
            <span>Ethereum Mainnet Live</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-secondary" />
            <span>Polygon Live</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-yellow-500" />
            <span>Arbitrum Coming Soon</span>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-xs text-muted-foreground">
          <p className="mb-2">
            Smart contract deployed at <code className="rounded bg-muted px-2 py-1 font-mono">0x1234...5678</code>
          </p>
          <p>
            Always verify contract addresses before interacting. Cryptocurrency earnings may be subject to tax
            obligations in your jurisdiction.
          </p>
        </div>
      </div>
    </footer>
  )
}
