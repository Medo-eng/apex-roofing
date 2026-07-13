"use client"

import { HardHat, ShieldAlert, Star } from "lucide-react"
import { Reveal } from "@/components/reveal"

const BADGES = [
  {
    icon: HardHat,
    title: "Certified Field Engineers",
    subtitle: "Licensed crews trained for structural load and weather extremes",
  },
  {
    icon: ShieldAlert,
    title: "Lifetime Structural Protection",
    subtitle: "Workmanship and material warranties engineered to endure",
  },
  {
    icon: Star,
    title: "5.0 Rating (200+ Storm-Tested Reviews)",
    subtitle: "Proven under real weather — rated by homeowners who stayed dry",
  },
]

export function TrustBadges() {
  return (
    <section id="trust" className="relative overflow-hidden bg-obsidian py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay bg-[url('/shingle-texture.png')] bg-[length:280px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(217,119,6,0.12),_transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-amber-core">
            Proven Under Pressure
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold uppercase tracking-tight text-sand text-balance sm:text-4xl">
            Stamped Credentials. Structural Trust.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {BADGES.map((badge, i) => (
            <Reveal key={badge.title} delay={0.12 * (i + 1)}>
              <div className="group relative h-full border-2 border-stone-600/80 bg-[#252a33] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_28px_rgba(0,0,0,0.35)] transition-all duration-500 hover:border-amber-core hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_rgba(0,0,0,0.45)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-15 mix-blend-overlay bg-[url('/shingle-texture.png')] bg-[length:200px]"
                />
                <div className="relative">
                  <span className="inline-flex size-14 items-center justify-center border-2 border-amber-core/60 bg-obsidian text-amber-core transition-colors duration-500 group-hover:border-amber-core group-hover:bg-amber-core group-hover:text-obsidian">
                    <badge.icon className="size-7" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-bold uppercase tracking-wide text-sand">
                    {badge.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand/60">{badge.subtitle}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
