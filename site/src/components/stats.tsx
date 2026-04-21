const STATS = [
  { k: 'students',    v: '80+', note: 'learning' },
  { k: 'instructors', v: '13',  note: 'university students' },
  { k: 'cities',      v: '2',   note: 'Turin · Chieri' },
  { k: 'years',       v: '3',   note: 'progressive' },
]

export function Stats() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 pb-8">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.k} className="bg-background p-6">
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{s.k}</div>
            <div className="mt-2 text-3xl font-semibold grad-text md:text-4xl">{s.v}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.note}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
