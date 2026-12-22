'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Briefcase, Code2 as Github, Mail, Send } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { Reveal, SectionLabel } from './reveal'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'GitHub', value: 'aryan-singhdev', href: profile.github, icon: Github },
  { label: 'LinkedIn', value: 'Aryan Singh', href: profile.linkedin, icon: Briefcase },
]

const fieldClass =
  'w-full border-b border-input bg-transparent py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none'

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="border-t border-border px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <Reveal className="flex flex-col gap-8">
          <SectionLabel label="Contact" />
          <h2 className="font-display text-6xl leading-[0.9] text-balance md:text-8xl lg:text-[8.5rem]">
            Have an idea? <span className="text-primary">Let&apos;s build something.</span>
          </h2>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <ul className="flex flex-col">
              {links.map(({ label, value, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between gap-4 border-b border-border py-6 transition-colors hover:text-primary"
                  >
                    <span className="flex items-center gap-4">
                      <Icon className="size-5 text-primary" aria-hidden="true" />
                      <span className="flex flex-col">
                        <span className="text-[11px] font-bold tracking-[0.25em] text-muted-foreground uppercase">
                          {label}
                        </span>
                        <span className="text-lg font-semibold break-all">{value}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 transition-transform group-hover:rotate-45"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-bold tracking-[0.25em] text-muted-foreground uppercase">Name</span>
                  <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={fieldClass} />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-bold tracking-[0.25em] text-muted-foreground uppercase">Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="text-[11px] font-bold tracking-[0.25em] text-muted-foreground uppercase">Message</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  maxLength={2000}
                  placeholder="Tell me about your idea"
                  className={`${fieldClass} resize-none`}
                />
              </label>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-3 self-start bg-primary px-8 py-4 text-xs font-bold tracking-[0.25em] text-primary-foreground uppercase transition-transform hover:-translate-y-0.5"
              >
                Send Message
                <Send className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <p role="status" className="text-sm text-muted-foreground">
                {sent ? 'Your email app should open with the message ready to send.' : ''}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
