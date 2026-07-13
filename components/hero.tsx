"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Phone } from "lucide-react"

export function Hero() {
  const reduceMotion = useReducedMotion()

  const fadeUp = (delay: number) =>
    reduceMotion
      ? undefined
      : {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-obsidian">
      <div className="absolute inset-0">
        <Image
          src="/roofers-hero.png"
          alt="Apex Roofing crew installing a heavy-duty residential roof"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/88 to-obsidian/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.12] mix-blend-overlay bg-[url('/shingle-texture.png')] bg-[length:320px]"
        />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-20 pt-32 sm:px-6 sm:pb-24 lg:justify-center lg:px-8 lg:pb-28 lg:pt-28">
        <div className="max-w-3xl">
          <motion.p
            className="font-heading text-4xl font-bold uppercase tracking-[0.08em] text-amber-core sm:text-5xl lg:text-6xl"
            {...fadeUp(0.1)}
          >
            Apex Roofing
          </motion.p>

          <motion.h1
            className="mt-4 font-heading text-5xl font-bold uppercase leading-[0.95] tracking-tight text-sand text-balance sm:text-6xl lg:text-7xl xl:text-8xl"
            {...fadeUp(0.25)}
          >
            Built to Outlast the Storm.
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-sand/75 text-pretty sm:text-lg"
            {...fadeUp(0.4)}
          >
            Heavy-duty warranties and elite field craftsmanship for high-value homes and commercial structures
            that demand structural permanence.
          </motion.p>

          <motion.div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center" {...fadeUp(0.55)}>
            <a
              href="#inspection"
              className="group inline-flex items-center justify-center gap-2 border-2 border-amber-core bg-amber-core px-8 py-4 font-heading text-sm font-bold uppercase tracking-[0.16em] text-obsidian shadow-[0_8px_0_#92400e,0_16px_40px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-deep hover:border-amber-deep hover:shadow-[0_12px_0_#78350f,0_20px_48px_rgba(0,0,0,0.5)] active:translate-y-0 active:shadow-[0_4px_0_#92400e,0_8px_24px_rgba(0,0,0,0.4)]"
            >
              Secure Free Inspection
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="tel:+15551234567"
              className="inline-flex items-center justify-center gap-2 border-2 border-sand/35 bg-obsidian/50 px-8 py-4 font-heading text-sm font-bold uppercase tracking-[0.16em] text-sand shadow-[0_8px_0_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-core hover:text-amber-core hover:shadow-[0_12px_0_rgba(0,0,0,0.55)] active:translate-y-0 active:shadow-[0_4px_0_rgba(0,0,0,0.45)]"
            >
              <Phone className="size-4" aria-hidden="true" />
              (555) 123-4567
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
