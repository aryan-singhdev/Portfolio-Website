import { skillGroups } from '@/lib/portfolio-data'
import { Reveal, SectionLabel } from './reveal'

export function Skills() {
  return (
    <section id="skills" className="border-t border-border px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <Reveal className="flex flex-col gap-8">
          <SectionLabel label="Skills" />
          <h2 className="font-display text-6xl leading-[0.9] md:text-8xl">What I work with.</h2>
        </Reveal>
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.1} className="flex flex-col gap-6 border-t border-primary pt-6">
              <h3 className="text-xs font-bold tracking-[0.3em] text-primary uppercase">{group.title}</h3>
              <ul className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-display text-3xl leading-tight text-foreground/90 uppercase transition-colors hover:text-primary md:text-4xl"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
