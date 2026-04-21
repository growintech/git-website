import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code, Zap, Database } from 'lucide-react'
import { DoodleRectangles } from './doodle-rectangles'

export type Year = 'y1' | 'y2' | 'y3'

const YEARS: { id: Year; label: string; sub: string; icon: typeof Code; accent: string }[] = [
  { id: 'y1', label: 'Year 1', sub: 'HTML / CSS',   icon: Code,     accent: '#00E1FF' },
  { id: 'y2', label: 'Year 2', sub: 'JavaScript',   icon: Zap,      accent: '#FF5A8A' },
  { id: 'y3', label: 'Year 3', sub: 'Python',       icon: Database, accent: '#FF8A3D' },
]

const FOCUS: Record<Year, string> = {
  y1: 'Structure rectangles, style fills and borders — the grammar of every web page.',
  y2: 'Attach event scripts — teach the page how to react to clicks, just like Scratch.',
  y3: 'Spawn balls, tune gravity, watch your rectangles become an obstacle course.',
}

export function ProgramShowcase() {
  const [year, setYear] = useState<Year>('y1')

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col items-center gap-3 relative">
        <div className="relative bg-muted/40 p-1 rounded-full border border-border inline-flex shadow-sm">
          {YEARS.map(y => {
            const Icon = y.icon
            const active = year === y.id
            return (
              <button
                key={y.id}
                onClick={() => setYear(y.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-mono flex items-center gap-2 transition-colors ${
                  active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="year-pill"
                    className="absolute inset-0 rounded-full bg-background shadow-sm ring-1 ring-border"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5" style={{ color: active ? y.accent : undefined }} />
                  <span className="font-semibold">{y.label}</span>
                  <span className="opacity-60">· {y.sub}</span>
                </span>
              </button>
            )
          })}
        </div>

      </div>

      <div className="relative min-h-[500px] bg-card rounded-2xl border border-border shadow-xl overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20 pointer-events-none" />
        <AnimatePresence mode="wait">
          <motion.div
            key={year}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative h-full w-full"
          >
            <DoodleRectangles year={year} />
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="text-center text-[11px] font-mono text-muted-foreground uppercase tracking-widest">
        {FOCUS[year]}
      </p>
    </div>
  )
}
