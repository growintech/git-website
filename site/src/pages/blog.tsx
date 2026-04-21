import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail } from 'lucide-react'
import { POSTS } from '@/content/posts'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function Blog() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:pt-28">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-12">
        <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full opacity-40" style={{ background: 'radial-gradient(closest-side, rgba(0,225,255,0.6), transparent 70%)' }} />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full opacity-35" style={{ background: 'radial-gradient(closest-side, rgba(255,90,138,0.5), transparent 70%)' }} />

        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-git-rose">Newsletter</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-5xl">Field notes from the classroom.</h1>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Dispatches on teaching code, running a non-profit, and what 80+ students are cooking up this term.
            </p>
          </div>
          <form
            className="flex w-full max-w-sm items-center gap-2"
            onSubmit={(e) => { e.preventDefault() }}
          >
            <label className="sr-only" htmlFor="nl-email">Email</label>
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="nl-email"
                type="email"
                placeholder="you@school.edu"
                className="h-10 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm outline-none transition-colors focus:border-git-cyan/60"
              />
            </div>
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {POSTS.map((p) => (
          <Link key={p.slug} to={`/blog/${p.slug}`} className="group">
            <Card className="h-full transition-all hover:-translate-y-0.5 hover:border-git-cyan/40">
              <CardContent className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className={cn('rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-widest', `chip-${p.tone}`)}>
                    {formatDate(p.date)}
                  </span>
                  <span className="font-mono text-[10.5px] text-muted-foreground">{p.readingTime}</span>
                </div>
                <h2 className="mt-4 text-lg font-semibold leading-snug">{p.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm text-foreground">
                  Read
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
