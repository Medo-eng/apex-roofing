"use client"

import { useEffect, useState } from "react"
import { HardHat, Menu, X } from "lucide-react"

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Protection", href: "#trust" },
  { label: "Estimate", href: "#inspection" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
        scrolled || open
          ? "border-b border-white/10 bg-obsidian shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center border-2 border-amber-core bg-amber-core text-obsidian">
            <HardHat className="size-5" strokeWidth={2.25} aria-hidden="true" />
          </span>
          <span className="font-heading text-xl font-bold uppercase tracking-[0.12em] text-sand sm:text-2xl">
            Apex <span className="text-amber-core">Roofing</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-sand/75 transition-colors duration-300 hover:text-amber-core"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#inspection"
            className="inline-flex items-center border-2 border-amber-core bg-amber-core px-6 py-2.5 font-heading text-sm font-bold uppercase tracking-[0.14em] text-obsidian shadow-[0_6px_0_#92400e] transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-deep hover:border-amber-deep hover:shadow-[0_8px_0_#78350f] active:translate-y-0.5 active:shadow-[0_3px_0_#92400e]"
          >
            Get an Estimate
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center border-2 border-sand/30 p-2 text-sand md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-obsidian md:hidden">
          <ul className="flex flex-col px-4 py-3 sm:px-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-heading text-base font-semibold uppercase tracking-[0.12em] text-sand/80 transition-colors hover:text-amber-core"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 pb-3">
              <a
                href="#inspection"
                onClick={() => setOpen(false)}
                className="block border-2 border-amber-core bg-amber-core px-5 py-3.5 text-center font-heading text-sm font-bold uppercase tracking-[0.14em] text-obsidian"
              >
                Get an Estimate
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
