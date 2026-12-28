import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LandingShowcase } from "@/components/LandingShowcase";
import { ThemeToggle } from "@/components/ThemeToggle";

const FEATURES = [
  {
    title: "Front & back themes",
    description:
      "Five double-sided layouts including Cyber Neon, Code Editor, and Obsidian Matte — with live QR codes on every back.",
  },
  {
    title: "Built-in geometric logos",
    description:
      "Choose from Hex Cube, Ribbon S, Block S, Code Braces S, and Neural Mesh S — or upload your own PNG or SVG mark.",
  },
  {
    title: "Print-ready 3x PNG export",
    description:
      "Download Front, Back, or a side-by-side sheet at crisp 3x resolution, ready for print or sharing online.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-fg">
      <header className="border-b border-white/8">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-fg"
          >
            <span className="h-2.5 w-2.5 rounded-sm bg-zinc-100" />
            <span>Cardmaker</span>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/create"
              className="text-sm text-fg-secondary hover:text-fg transition-colors"
            >
              Open studio
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center">
        <section className="max-w-6xl w-full mx-auto px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono text-xs text-fg-muted">
                Double-sided business cards
              </p>

              <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-fg">
                Developer contact cards, built for front and back
              </h1>

              <p className="text-base text-fg-secondary leading-relaxed max-w-md">
                Customize your details, logo mark, theme, and live QR code, then
                export crisp PNGs for print or sharing.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/create"
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition-colors"
                >
                  Create a card
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center h-10 px-4 rounded-md border border-white/10 text-sm text-fg-secondary hover:text-fg hover:border-white/20 transition-colors"
                >
                  What&apos;s included
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LandingShowcase />
            </div>
          </div>
        </section>

        <section id="features" className="max-w-6xl w-full mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/8">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="space-y-2">
                <h2 className="text-sm font-medium text-fg">{feature.title}</h2>
                <p className="text-sm text-fg-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between text-xs text-fg-muted">
          <span>Cardmaker</span>
          <span className="font-mono">520 × 300 · Front &amp; Back · 3x PNG</span>
        </div>
      </footer>
    </div>
  );
}
