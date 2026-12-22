import { interests } from '@/lib/portfolio-data'
import { Reveal, SectionLabel } from './reveal'

export function About() {
  return (
    <section id="about" className="border-t border-border px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <Reveal className="flex flex-col gap-8">
          <SectionLabel label="About" />
          <h2 className="font-display text-6xl leading-[0.9] text-balance md:text-8xl lg:text-[9rem]">
            More about <span className="text-primary">me.</span>
          </h2>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <Reveal delay={0.1} className="flex flex-col gap-8">
            <p className="text-2xl leading-snug font-medium text-pretty md:text-4xl md:leading-tight">
              I&apos;m Aryan Singh, a Computer Science Engineering student pursuing my B.Tech at{' '}
              <span className="text-primary">MITRC</span>, affiliated with Bikaner Technical University.
            </p>
            <div className="flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-8">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold tracking-[0.25em] text-muted-foreground uppercase">
                  Degree
                </span>
                <span className="font-semibold">B.Tech, Computer Science</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold tracking-[0.25em] text-muted-foreground uppercase">
                  Graduating
                </span>
                <span className="font-display text-3xl text-primary">2028</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold tracking-[0.25em] text-muted-foreground uppercase">
                  University
                </span>
                <span className="font-semibold">Bikaner Technical University</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="flex flex-col gap-4">
            <p className="text-[11px] font-bold tracking-[0.25em] text-muted-foreground uppercase">
              What I&apos;m drawn to
            </p>
            <ul className="flex flex-col">
              {interests.map((interest) => (
                <li
                  key={interest}
                  className="group flex items-center justify-between border-b border-border py-4 transition-colors hover:text-primary"
                >
                  <span className="font-display text-3xl tracking-wide uppercase md:text-4xl">{interest}</span>
                  <span
                    className="h-px w-0 bg-primary transition-all duration-500 group-hover:w-12"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
