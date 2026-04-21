import { useRef } from 'react'
import { Check } from 'lucide-react'
import { ProgramShowcase } from './program/showcase'

/* ---------- Year 1: live HTML/CSS preview ---------- */


export function Program() {
  const okRef = useRef<HTMLButtonElement>(null)
  return (
    <section id="program" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-git-rose">Our program</div>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
            Three years. Try each one.
          </h2>
        </div>
        <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          60 hrs / year · in English
        </div>
      </div>

      <div className="mt-10">
        <ProgramShowcase />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-wider text-git-blue">Turin · Wed</div>
            <div className="mt-0.5 text-sm font-medium">ITC Sommeiller</div>
          </div>
          <Check className="h-4 w-4 text-git-lime" />
        </div>
        <div className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-wider text-git-amber">Chieri (TO) · Fri</div>
            <div className="mt-0.5 text-sm font-medium">Liceo Augusto Monti</div>
          </div>
          <Check className="h-4 w-4 text-git-lime" />
        </div>
      </div>

      <button ref={okRef} className="sr-only" aria-hidden="true" tabIndex={-1} />
    </section>
  )
}
