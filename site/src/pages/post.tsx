import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { findPost } from '@/content/posts'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function Post() {
  const { slug = '' } = useParams()
  const post = findPost(slug)

  if (!post) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-28 text-center">
        <h1 className="text-2xl font-semibold">Post not found.</h1>
        <p className="mt-2 text-muted-foreground">It may have moved. Try the newsletter index.</p>
        <Button asChild className="mt-6"><Link to="/blog">Back to newsletter</Link></Button>
      </section>
    )
  }

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-20 md:pt-28">
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to newsletter
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className={cn('rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-widest', `chip-${post.tone}`)}>
          {formatDate(post.date)}
        </span>
        <span className="font-mono text-[10.5px] text-muted-foreground">{post.readingTime} · {post.author}</span>
      </div>

      <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
        {post.title}
      </h1>

      <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>

      <div className="mt-10 space-y-5 text-[17px] leading-[1.75] text-foreground/90">
        {post.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>

      <div className="mt-16 rounded-xl border border-border bg-card p-6">
        <div className="font-mono text-[10.5px] uppercase tracking-widest text-git-rose">Stay looped in</div>
        <h3 className="mt-2 text-xl font-semibold">Get the next one in your inbox.</h3>
        <form
          className="mt-4 flex max-w-md items-center gap-2"
          onSubmit={(e) => { e.preventDefault() }}
        >
          <input
            type="email"
            placeholder="you@school.edu"
            className="h-10 flex-1 rounded-md border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-git-cyan/60"
          />
          <Button type="submit">Subscribe</Button>
        </form>
      </div>
    </article>
  )
}
