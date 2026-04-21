import { cn } from '@/lib/utils'

const VALUES: { label: string; tone: 'cyan' | 'blue' | 'amber' | 'rose' | 'lime' | 'lilac' }[] = [
  { label: 'Peer-to-peer',       tone: 'cyan'  },
  { label: 'Learn by doing',     tone: 'lime'  },
  { label: 'Continuous feedback',tone: 'blue'  },
  { label: 'Non-hierarchical',   tone: 'lilac' },
  { label: 'Fair pay',           tone: 'amber' },
  { label: 'Accessible & free',  tone: 'rose'  },
  { label: 'Whole-person growth',tone: 'cyan'  },
  { label: 'Optimism',           tone: 'amber' },
]

export function Values() {
  return (
    <section id="values" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-16">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-git-amber">Values</div>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
            Commitments,<br/>not aspirations.
          </h2>
        </div>
        <div className="flex flex-wrap content-start gap-2">
          {VALUES.map((v) => (
            <span
              key={v.label}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-transform hover:-translate-y-0.5',
                `chip-${v.tone}`,
              )}
            >
              {v.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
