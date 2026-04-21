import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/#about',    label: 'About' },
  { href: '/#program',  label: 'Program' },
  { href: '/#values',   label: 'Values' },
  { href: '/#involved', label: 'Get involved' },
  { href: '/blog',      label: 'Newsletter' },
  { href: '/#contact',  label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const resolve = (href: string) => {
    if (!href.includes('#')) return { type: 'route' as const, to: href }
    if (location.pathname === '/' && href.startsWith('/#')) return { type: 'anchor' as const, to: href.slice(1) }
    return { type: 'route' as const, to: href }
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-[background,border-color,backdrop-filter] duration-200',
        scrolled
          ? 'backdrop-blur-md bg-background/75 border-b border-border'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="Grow in Tech — home">
          <img src="/logo.svg" alt="" className="h-10 w-auto" aria-hidden="true" />
          <span className="sr-only">Grow in Tech</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm md:flex">
          {LINKS.map((l) => {
            const r = resolve(l.href)
            return r.type === 'anchor' ? (
              <a
                key={l.href}
                href={r.to}
                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                to={r.to}
                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
              >
                {l.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button asChild size="sm" variant="default" className="ml-1 hidden sm:inline-flex">
            <a href={location.pathname === '/' ? '#involved' : '/#involved'}>Partner with us</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <img src="/logo.svg" alt="Grow in Tech" className="h-8 w-auto" />
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-4">
                {LINKS.map((l) => (
                  <a key={l.href} href={l.href} className="text-base text-foreground/80 hover:text-foreground">
                    {l.label}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
