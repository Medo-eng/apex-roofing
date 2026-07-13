"use client"

import { Building2, CloudLightning, Home, ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

const SERVICES = [
  {
    icon: Home,
    title: "Residential",
    description:
      "Precision replacements and fortifications for premium homes — architectural shingles, structural underlayment, and finishes built for decades of weather.",
  },
  {
    icon: Building2,
    title: "Commercial",
    description:
      "Engineered flat and low-slope systems that protect high-value assets with minimal downtime and industrial-grade membrane performance.",
  },
  {
    icon: CloudLightning,
    title: "Emergency Storm Tarping",
    description:
      "Rapid-response crews on site to seal breaches, stabilize decks, and document damage before secondary water intrusion compounds the loss.",
  },
]

export function Services() {
  return (
    <section id="services" className="relative bg-sand py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-core/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-amber-deep">
            The Services Matrix
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold uppercase tracking-tight text-obsidian text-balance sm:text-4xl lg:text-5xl">
            Structural Work. Zero Compromise.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-muted">
            Three mission-critical service lines — each executed by certified field engineers with materials
            rated for the worst the climate can deliver.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={0.1 * (i + 1)}>
              <a
                href="#inspection"
                className="group relative flex h-full flex-col border-2 border-obsidian/20 bg-white p-7 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-amber-core hover:bg-obsidian hover:shadow-[8px_8px_0_#b45309]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-20 bg-[url('/shingle-texture.png')] bg-[length:220px]"
                />
                <span className="relative inline-flex size-14 items-center justify-center border-2 border-obsidian bg-sand text-obsidian transition-all duration-500 group-hover:border-amber-core group-hover:bg-amber-core group-hover:text-obsidian">
                  <service.icon className="size-7" strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="relative mt-6 font-heading text-2xl font-bold uppercase tracking-wide text-obsidian transition-colors duration-500 group-hover:text-sand">
                  {service.title}
                </h3>
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-slate-muted transition-colors duration-500 group-hover:text-sand/70">
                  {service.description}
                </p>
                <span className="relative mt-6 inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-[0.14em] text-amber-deep transition-colors duration-500 group-hover:text-amber-core">
                  Request Coverage
                  <ArrowRight
                    className="size-4 transition-transform duration-500 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
