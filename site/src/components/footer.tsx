import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="" aria-hidden="true" className="h-6 w-auto opacity-90" />
          <span className="sr-only">Grow in Tech</span>
          <span className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} Grow in Tech · Non-profit · Turin, Italy
          </span>
        </div>
        <nav aria-label="Footer" className="flex items-center gap-6 text-sm">
          <a href="/#program"  className="text-muted-foreground transition-colors hover:text-foreground">Program</a>
          <a href="/#values"   className="text-muted-foreground transition-colors hover:text-foreground">Values</a>
          <a href="/#involved" className="text-muted-foreground transition-colors hover:text-foreground">Get involved</a>
          <Link to="/blog"     className="text-muted-foreground transition-colors hover:text-foreground">Newsletter</Link>
          <a href="/#contact"  className="text-muted-foreground transition-colors hover:text-foreground">Contact</a>
        </nav>
      </div>
    </footer>
  )
}
