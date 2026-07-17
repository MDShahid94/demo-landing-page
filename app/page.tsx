'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header className="border-b border-border">
        <nav className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">Minimal</div>
          <div className="flex gap-8 items-center">
            <Link href="#features" className="text-sm hover:text-muted-foreground transition-colors">
              Features
            </Link>
            <Link href="#about" className="text-sm hover:text-muted-foreground transition-colors">
              About
            </Link>
            <Button variant="outline" className="text-sm">Get Started</Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-8 py-24 md:py-32">
        <div className="max-w-4xl w-full text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
              Clean design, alive with possibility.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A contemporary landing page showcasing the power of simplicity. Strategic whitespace, refined typography, and elegant restraint.
            </p>
          </div>

          <div className="flex gap-4 justify-center pt-4">
            <Button className="px-8 py-6 text-base">Explore</Button>
            <Button variant="outline" className="px-8 py-6 text-base">Learn More</Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-border px-8 py-24 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="space-y-3">
              <div className="text-4xl font-bold text-muted-foreground">01</div>
              <h3 className="text-lg font-semibold">Minimal Design</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every element serves a purpose. Nothing is wasted. Everything contributes to the overall experience.
              </p>
            </div>
            <div className="space-y-3">
              <div className="text-4xl font-bold text-muted-foreground">02</div>
              <h3 className="text-lg font-semibold">Modern Typography</h3>
              <p className="text-muted-foreground leading-relaxed">
                Thoughtfully selected typefaces that enhance readability and establish visual hierarchy with elegance.
              </p>
            </div>
            <div className="space-y-3">
              <div className="text-4xl font-bold text-muted-foreground">03</div>
              <h3 className="text-lg font-semibold">Responsive Layout</h3>
              <p className="text-muted-foreground leading-relaxed">
                Seamlessly adapts to any screen size. From mobile to desktop, the experience remains consistent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-t border-border px-8 py-24 md:py-32 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              This is your sanctuary. A return to fundamentals for anyone who believes in architectural simplicity.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              In an era of digital noise and complexity, we return to what matters most: clarity, purpose, and beauty through restraint. Every pixel, every line, every color choice has been considered with care.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border px-8 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Ready to embrace simplicity?
          </h2>
          <Button className="px-8 py-6 text-base">Start Your Journey</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-auto px-8 py-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-sm text-muted-foreground">
          <p>&copy; 2026 Minimal. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
