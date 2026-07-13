"use client"

import { useState, type FormEvent } from "react"
import { CheckCircle2, Wrench } from "lucide-react"
import { Reveal } from "@/components/reveal"

const FIELDS = [
  { id: "name", label: "Full Name", type: "text", placeholder: "John Smith", autoComplete: "name" },
  { id: "phone", label: "Phone", type: "tel", placeholder: "(555) 123-4567", autoComplete: "tel" },
  { id: "zip", label: "Zip Code", type: "text", placeholder: "10001", autoComplete: "postal-code" },
  { id: "roofAge", label: "Roof Age (years)", type: "number", placeholder: "e.g. 12", autoComplete: "off" },
] as const

export function InspectionForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="inspection" className="relative overflow-hidden bg-obsidian py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay bg-[url('/shingle-texture.png')] bg-[length:300px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-amber-core/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="inline-flex size-14 items-center justify-center border-2 border-amber-core bg-amber-core text-obsidian">
              <Wrench className="size-7" strokeWidth={2.25} aria-hidden="true" />
            </div>
            <h2 className="mt-6 font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-sand text-balance sm:text-4xl lg:text-5xl">
              Secure Your Free Permit &amp; Inspection
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-sand/65">
              Lock in a no-obligation site assessment. Our field engineers evaluate structure, weather exposure,
              and permit readiness — typically within one business day.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-sand/70">
              {[
                "On-site structural evaluation",
                "Storm-damage documentation support",
                "Clear scope and timeline before any work begins",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 size-2 shrink-0 bg-amber-core" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="border-2 border-stone-600/70 bg-[#252a33] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.4)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-10 mix-blend-overlay bg-[url('/shingle-texture.png')] bg-[length:220px]"
              />

              {submitted ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <CheckCircle2 className="size-14 text-amber-core" aria-hidden="true" />
                  <p className="mt-5 font-heading text-2xl font-bold uppercase tracking-wide text-sand">
                    Request Locked In
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-sand/60">
                    Thanks — an Apex specialist will contact you shortly to schedule your free inspection.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative flex flex-col gap-5">
                  {FIELDS.map((field) => (
                    <div key={field.id} className="flex flex-col gap-2">
                      <label
                        htmlFor={field.id}
                        className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-sand/75"
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        name={field.id}
                        type={field.type}
                        required
                        autoComplete={field.autoComplete}
                        placeholder={field.placeholder}
                        className="border-[3px] border-stone-500/80 bg-obsidian px-4 py-3.5 text-sm text-sand placeholder:text-sand/35 outline-none transition-all duration-300 focus:border-amber-core focus:shadow-[0_0_0_3px_rgba(217,119,6,0.25)]"
                      />
                    </div>
                  ))}
                  <button
                    type="submit"
                    className="mt-2 border-2 border-amber-core bg-amber-core px-6 py-5 font-heading text-base font-bold uppercase tracking-[0.18em] text-obsidian shadow-[0_8px_0_#92400e] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-deep hover:border-amber-deep hover:shadow-[0_12px_0_#78350f] active:translate-y-0 active:shadow-[0_4px_0_#92400e]"
                  >
                    Lock In My Free Inspection
                  </button>
                  <p className="text-center text-xs text-sand/40">
                    By submitting, you agree to be contacted about your roofing project. No spam. No obligation.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
