'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2 as Github } from 'lucide-react'
import { projects, type Project } from '@/lib/portfolio-data'
import { Reveal, SectionLabel } from './reveal'

function ProjectCard({ project, i }: { project: Project; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group flex flex-col border border-border bg-card transition-colors hover:border-primary/60"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image || '/placeholder.svg'}
          alt={`Preview of ${project.title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 font-display text-5xl text-foreground/90">{project.index}</span>
        {project.status && (
          <span className="absolute top-4 right-4 bg-primary px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-primary-foreground uppercase">
            {project.status}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex flex-col gap-1">
          <p className="text-[11px] font-bold tracking-[0.25em] text-primary uppercase">{project.subtitle}</p>
          <h3 className="font-display text-3xl tracking-wide uppercase">{project.title}</h3>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t} className="bg-secondary px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex gap-3 pt-2">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 bg-foreground px-4 py-3 text-xs font-bold tracking-[0.2em] text-background uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              View Project
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 border border-dashed border-border px-4 py-3 text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase"
            >
              Coming Soon
            </span>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-border px-4 py-3 text-xs font-bold tracking-[0.2em] uppercase transition-colors hover:border-foreground"
          >
            <Github className="size-4" aria-hidden="true" />
            GitHub
            <span className="sr-only">repository for {project.title}</span>
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  return (
    <section id="work" className="border-t border-border px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-8">
            <SectionLabel label="Selected Work" />
            <h2 className="font-display text-6xl leading-[0.9] md:text-8xl">Projects.</h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            Things I&apos;ve built and things I&apos;m building — from learning tools to AI-assisted developer
            workflows.
          </p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
