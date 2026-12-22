'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { navItems } from '@/lib/portfolio-data'
import { ProfilePanel } from './profile-panel'

const ease = [0.22, 1, 0.36, 1] as const
const letters = 'ARYAN'.split('')

export function Hero() {
  return (
    <section id="home" className="grid min-h-svh grid-cols-1 lg:grid-cols-[1fr_30%]">
      <div className="relative flex min-h-svh flex-col overflow-hidden bg-background">
        <header className="relative z-30 flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
          <a
            href="#home"
            className="font-display text-xl tracking-wide text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            ARYAN<span className="text-primary">.</span>DEV
          </a>
          <nav aria-label="Primary mobile" className="lg:hidden">
            <ul className="flex items-center gap-4 text-[11px] font-semibold tracking-[0.2em] uppercase">
              {navItems.slice(1).map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <span className="hidden text-xs font-semibold tracking-[0.3em] text-muted-foreground uppercase lg:block">
            Portfolio — 2026
          </span>
        </header>

        <h1 className="sr-only">Aryan Singh — AI Engineer &amp; Developer</h1>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[22%] z-0 flex justify-center select-none md:top-[18%]"
        >
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: '40%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.15 + i * 0.08, ease }}
              className="font-display text-[34vw] leading-[0.8] text-foreground lg:text-[24vw]"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 z-[5] h-[70%] w-[80%] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]"
        />

        <motion.div
          initial={{ opacity: 0, y: 60, clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.4, delay: 0.5, ease }}
          className="absolute bottom-0 left-1/2 z-10 aspect-square w-[140vw] -translate-x-1/2 sm:w-[80vw] lg:h-[88%] lg:w-auto"
        >
          <div
            className="relative h-full w-full"
            style={{
              maskImage:
                'linear-gradient(to top, transparent 0%, #000 30%), linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to top, transparent 0%, #000 30%), linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in',
            }}
          >
            <Image
              src="/images/aryan-cutout.png"
              alt="Portrait of Aryan Singh wearing glasses, a black suit and tie"
              fill
              priority
              sizes="(min-width: 1024px) 34vw, 82vw"
              className="object-contain object-bottom [filter:sepia(0.25)_saturate(1.15)_contrast(1.05)_drop-shadow(0_0_1.5px_rgba(232,148,58,0.95))_drop-shadow(0_0_10px_rgba(232,148,58,0.55))_drop-shadow(0_0_40px_rgba(232,148,58,0.3))]"
            />
          </div>
        </motion.div>

        <div className="relative z-20 mt-auto flex flex-col gap-6 px-6 pb-20 md:flex-row md:items-end md:justify-between md:px-10 md:pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease }}
            className="flex flex-col gap-5"
          >
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-foreground uppercase">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              AI Engineer &amp; Developer
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 bg-primary px-5 py-3 text-xs font-bold tracking-[0.2em] text-primary-foreground uppercase transition-transform hover:-translate-y-0.5"
              >
                View My Work
                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-foreground/40 bg-background/40 px-5 py-3 text-xs font-bold tracking-[0.2em] text-foreground uppercase backdrop-blur-sm transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                Get In Touch
              </a>
            </div>
          </motion.div>

          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="hidden items-center gap-3 text-[11px] font-semibold tracking-[0.3em] text-muted-foreground uppercase transition-colors hover:text-foreground md:flex"
          >
            Scroll
            <span className="relative flex h-10 w-px overflow-hidden bg-border" aria-hidden="true">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-primary"
                animate={{ y: ['-100%', '200%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
            <ArrowDown className="size-3" aria-hidden="true" />
          </motion.a>
        </div>
      </div>

      <ProfilePanel />
    </section>
  )
}
