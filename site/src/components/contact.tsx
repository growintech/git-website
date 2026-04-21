import { Card, CardContent } from '@/components/ui/card'

const CONTACTS = [
  { role: 'Schools & universities', name: 'Alberto Fava',   title: 'Vice President', email: 'alberto.fava@growintech.it' },
]

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-24 pt-12">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-30" style={{ background: 'radial-gradient(closest-side, rgba(0,225,255,0.55), transparent 70%)' }} />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full opacity-25" style={{ background: 'radial-gradient(closest-side, rgba(0,97,255,0.55), transparent 70%)' }} />

        <div className="relative grid gap-10 lg:grid-cols-2">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Contact</div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              Let's grow something.
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Partnerships, sponsorships, mentorship — pick the right door below.
            </p>
          </div>

          <div className="grid gap-3">
            {CONTACTS.map((c) => (
              <Card key={c.email}>
                <CardContent className="p-5">
                  <div className="font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">{c.role}</div>
                  <div className="mt-3 font-semibold">{c.name}</div>
                  <div className="text-sm text-muted-foreground">{c.title}</div>
                  <a
                    href={`mailto:${c.email}`}
                    className="mt-3 block break-all text-sm text-foreground transition-colors hover:text-git-cyan"
                  >
                    {c.email}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
