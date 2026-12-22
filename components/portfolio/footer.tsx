import { profile } from '@/lib/portfolio-data'

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border px-6 pt-16 pb-8 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <p aria-hidden="true" className="font-display text-[22vw] leading-[0.8] text-foreground/[0.06] select-none">
          ARYAN.DEV
        </p>
        <div className="flex flex-col gap-4 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase md:flex-row md:items-center md:justify-between">
          <span className="font-display text-lg tracking-wide text-foreground normal-case">
            ARYAN<span className="text-primary">.</span>DEV
          </span>
          <span>© 2026 {profile.name}</span>
          <a href="#home" className="transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
