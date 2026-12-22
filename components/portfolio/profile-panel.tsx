'use client'

import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { navItems, profile } from '@/lib/portfolio-data'

const ease = [0.22, 1, 0.36, 1] as const

const details = [
  { label: 'Name', value: profile.name },
  { label: 'Role', value: profile.role },
  { label: 'Location', value: profile.location },
]

export function ProfilePanel() {
  return (
    <motion.aside
      initial={{ x: 60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.3, ease }}
      className="flex flex-col justify-between gap-12 bg-panel px-6 py-10 text-panel-foreground md:px-10 lg:min-h-svh lg:py-8"
      aria-label="Profile"
    >
      <nav aria-label="Primary" className="hidden lg:block">
        <ul className="flex items-center justify-between text-[11px] font-bold tracking-[0.25em] uppercase">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative text-panel-muted transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-panel-foreground after:transition-all hover:text-panel-foreground hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-panel-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col gap-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease }}
          className="text-xs font-bold tracking-[0.3em] text-primary uppercase"
        >
          Introduction
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}
          className="font-display text-5xl leading-[0.95] text-balance md:text-6xl lg:text-[4.2vw]"
        >
          Hello, I&apos;m Aryan.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05, ease }}
          className="text-lg leading-relaxed font-medium text-pretty"
        >
          I build intelligent software and AI-powered applications, turning ideas into meaningful
          digital experiences.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15, ease }}
          className="text-sm leading-relaxed text-panel-muted text-pretty"
        >
          Computer Science Engineering student, AI Engineer Intern and aspiring software engineer.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.3, ease }}
        className="flex flex-col gap-8"
      >
        <dl className="flex flex-col border-t border-panel-border">
          {details.map((d) => (
            <div key={d.label} className="flex items-baseline justify-between gap-4 border-b border-panel-border py-3">
              <dt className="text-[11px] font-bold tracking-[0.25em] text-panel-muted uppercase">{d.label}</dt>
              <dd className="text-right text-sm font-semibold">{d.value}</dd>
            </div>
          ))}
        </dl>
        <a
          href={profile.cvUrl}
          download
          className="group flex items-center justify-between bg-panel-foreground px-6 py-5 text-sm font-bold tracking-[0.25em] text-panel uppercase transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-panel-foreground"
        >
          Download CV
          <Download className="size-5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
        </a>
      </motion.div>
    </motion.aside>
  )
}
