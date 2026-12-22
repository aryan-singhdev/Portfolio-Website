import { MapPin } from 'lucide-react'
import { experience } from '@/lib/portfolio-data'
import { Reveal, SectionLabel } from './reveal'

export function Experience() {
  return (
    <section id="experience" className="border-t border-border px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <Reveal className="flex flex-col gap-8">
          <SectionLabel label="Experience" />
          <h2 className="font-display text-6xl leading-[0.9] md:text-8xl">Where I work.</h2>
        </Reveal>

        <ol className="relative flex flex-col gap-10 border-l border-border pl-8 md:pl-12">
          {experience.map((job, i) => (
            <li key={job.company} className="relative">
              <span
                className="absolute top-3 -left-[calc(2rem+5px)] size-2.5 rounded-full bg-primary ring-4 ring-background md:-left-[calc(3rem+5px)]"
                aria-hidden="true"
              />
              <Reveal delay={i * 0.1}>
                <article className="grid gap-8 border border-border bg-card p-6 transition-colors hover:border-primary/60 md:grid-cols-[1fr_1.4fr] md:p-10">
                  <div className="flex flex-col gap-3">
                    <p className="text-xs font-bold tracking-[0.25em] text-primary uppercase">{job.period}</p>
                    <h3 className="font-display text-4xl leading-none md:text-5xl">{job.company}</h3>
                    <p className="text-lg font-semibold">{job.position}</p>
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="size-4" aria-hidden="true" />
                      {job.type}
                    </p>
                  </div>
                  <div className="flex flex-col gap-6">
                    <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{job.summary}</p>
                    <ul className="flex flex-wrap gap-2" aria-label="Focus areas">
                      {job.focus.map((f) => (
                        <li
                          key={f}
                          className="border border-border px-3 py-1.5 text-xs font-semibold tracking-wider uppercase"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
