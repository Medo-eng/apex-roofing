import { HardHat, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t-2 border-amber-core/30 bg-obsidian text-sand">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 mix-blend-overlay bg-[url('/shingle-texture.png')] bg-[length:280px]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center border-2 border-amber-core bg-amber-core text-obsidian">
              <HardHat className="size-5" strokeWidth={2.25} aria-hidden="true" />
            </span>
            <span className="font-heading text-xl font-bold uppercase tracking-[0.1em]">
              Apex <span className="text-amber-core">Roofing</span>
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-sand/60">
            Premium structural roofing for clients who demand permanence — residential, commercial, and
            emergency storm response across the region.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-amber-core">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-sand/65">
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-amber-core" aria-hidden="true" />
              (555) 123-4567
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-amber-core" aria-hidden="true" />
              hello@apexroofing.com
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 shrink-0 text-amber-core" aria-hidden="true" />
              Serving premium markets nationwide
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-amber-core">Hours</h3>
          <ul className="mt-4 space-y-2 text-sm text-sand/65">
            <li>Mon – Fri: 7:00 AM – 6:00 PM</li>
            <li>Saturday: 8:00 AM – 2:00 PM</li>
            <li className="font-semibold text-amber-core">Emergency Storm Line: 24/7</li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs uppercase tracking-[0.12em] text-sand/40 sm:px-6 lg:px-8">
          &copy; {new Date().getFullYear()} Apex Roofing. All rights reserved. Licensed &amp; Insured.
        </div>
      </div>
    </footer>
  )
}
