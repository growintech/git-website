import { ArrowUpRight, School, GraduationCap, Coins, Briefcase, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type Tone = 'cyan' | 'blue' | 'amber' | 'rose' | 'lime'

const TONE: Record<Tone, { hex: string; glow: string; tint: string }> = {
  cyan:  { hex: '#00E1FF', glow: 'rgba(0,225,255,0.35)',   tint: 'rgba(0,225,255,0.06)'   },
  blue:  { hex: '#0061FF', glow: 'rgba(0,97,255,0.35)',    tint: 'rgba(0,97,255,0.05)'    },
  amber: { hex: '#FF8A3D', glow: 'rgba(255,138,61,0.35)',  tint: 'rgba(255,138,61,0.06)'  },
  rose:  { hex: '#FF5A8A', glow: 'rgba(255,90,138,0.35)',  tint: 'rgba(255,90,138,0.06)'  },
  lime:  { hex: '#B8F04A', glow: 'rgba(184,240,74,0.4)',   tint: 'rgba(184,240,74,0.08)'  },
}

const OPTIONS: { k: string; t: string; d: string; tone: Tone; Icon: typeof School }[] = [
  { k: 'Schools',       t: 'Host our program',      d: 'Curriculum + instructors + funding conversation — we bring it.',       tone: 'cyan',  Icon: School         },
  { k: 'Universities',  t: 'Send student teachers', d: 'Real teaching experience. Our classrooms gain mentors.',                tone: 'blue',  Icon: GraduationCap  },
  { k: 'Sponsors',      t: 'Fund a classroom',      d: 'Transparent budgets. Measurable impact. No logo placement.',            tone: 'amber', Icon: Coins          },
  { k: 'Professionals', t: 'Guest-teach',           d: 'Share a craft or career story. One lesson is enough.',                  tone: 'rose',  Icon: Briefcase      },
  { k: 'Donors',        t: 'Support directly',      d: 'Every euro funds instructor pay and materials. Reporting included.',    tone: 'lime',  Icon: HeartHandshake },
]

export function Involved() {
  return (
    <section id="involved" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-git-blue">Get involved</div>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Pick your door.</h2>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {OPTIONS.map((o) => {
          const t = TONE[o.tone]
          return (
            <Link key={o.k} to={`/get-involved/${o.k.toLowerCase()}`} className="group">
              <Card
                className="relative h-full overflow-hidden transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: t.tint,
                  borderColor: 'hsl(var(--border))',
                  ['--tone' as string]: t.hex,
                  ['--tone-glow' as string]: t.glow,
                }}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  style={{ background: `linear-gradient(90deg, ${t.hex}, ${t.hex}00)` }}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: t.glow }}
                />
                <CardContent className="relative flex h-full flex-col p-6">
                  <div className="flex items-start justify-between">
                    <span className={cn('rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-widest', `chip-${o.tone}`)}>
                      {o.k}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      style={{ color: undefined }}
                    />
                  </div>
                  <div
                    className="mt-5 flex h-10 w-10 items-center justify-center rounded-xl border transition-colors"
                    style={{ borderColor: t.hex + '55', background: t.tint, color: t.hex }}
                  >
                    <o.Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 text-lg font-medium">{o.t}</div>
                  <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.d}</div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
