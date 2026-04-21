import { useRef } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { Typer } from '@/components/typer'
import { Doodles } from '@/components/doodles'
import { burstFrom, celebrate } from '@/lib/confetti'

export function Hero() {
  const ctaRef = useRef<HTMLButtonElement>(null)

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[640px] aurora-light dark:aurora-dark" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-60" aria-hidden="true" />

      {/* Clickable doodles */}
      <Doodles className="hidden md:block" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-24 md:grid-cols-[1.1fr_1fr] md:gap-16 md:pb-28 md:pt-32">
        <div>

          <h1 className="text-4xl font-semibold leading-[1.04] tracking-tight md:text-6xl lg:text-[64px]">
            Code is a language.{' '}
            <span className="grad-text">We teach it</span>{' '}
            peer-to-peer.
          </h1>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground md:text-xl">
            A free, 3-year coding program for high schoolers — taught by university students.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ShimmerButton
              ref={ctaRef}
              onClick={(e) => {
                burstFrom(e.currentTarget, { strength: 1.1 })
                const target = document.getElementById('program')
                target?.scrollIntoView({ behavior: 'smooth' })
              }}
              shimmerColor="#00E1FF"
              className="text-white"
              background="hsl(226 32% 11%)"
            >
              See how we teach <ArrowRight className="h-4 w-4" />
            </ShimmerButton>

            <Button asChild variant="outline" size="lg" className="border-2">
              <a href="#involved">Get involved</a>
            </Button>

            <button
              onClick={celebrate}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-git-rose focus-visible:text-git-rose focus-visible:outline-none"
              aria-label="Celebrate"
            >
              <Sparkles className="h-4 w-4" />
              <span className="font-mono text-xs">psst — click me</span>
            </button>
          </div>
        </div>

        <div className="relative self-center">
          <Typer />
        </div>
      </div>
    </section>
  )
}
