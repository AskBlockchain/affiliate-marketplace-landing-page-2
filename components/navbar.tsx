import { ThemeToggle } from "@/components/theme-toggle"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <a href="#" className="text-lg font-bold tracking-tight">
          AffiliateMarketplace
        </a>
        <ThemeToggle />
      </div>
    </nav>
  )
}
