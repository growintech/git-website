import { useRef } from 'react'
import { burstFrom } from '@/lib/confetti'
import { cn } from '@/lib/utils'

/**
 * Floating SVG doodles. Click one → confetti burst.
 * Absolutely positioned by parent (relative) — this component fills it.
 */

type DoodleProps = {
  className?: string
}

function Doodle({
  x, y, rotate = 0, anim = 'float-slow', color, children, title,
}: {
  x: string; y: string; rotate?: number; anim?: 'float-slow' | 'drift' | 'wiggle'
  color: string; children: React.ReactNode; title: string
}) {
  const ref = useRef<HTMLButtonElement>(null)
  return (
    <button
      ref={ref}
      type="button"
      aria-label={title}
      onClick={() => burstFrom(ref.current, { strength: 0.55 })}
      className={cn(
        'absolute select-none rounded-full p-2 outline-none transition-transform hover:scale-125 focus-visible:ring-2 focus-visible:ring-git-cyan',
        anim === 'float-slow' && 'animate-float-slow',
        anim === 'drift'      && 'animate-drift',
        anim === 'wiggle'     && 'animate-wiggle',
      )}
      style={{ left: x, top: y, transform: `rotate(${rotate}deg)`, color }}
    >
      {children}
    </button>
  )
}

export function Doodles({ className }: DoodleProps) {
  return (
    <div className={cn('pointer-events-none absolute inset-0', className)} aria-hidden="false">
      {/* Each doodle is pointer-events-auto via button */}
      <div className="pointer-events-auto">
        <Doodle x="6%" y="14%" rotate={-8} color="#FF8A3D" anim="float-slow" title="sparkle">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
          </svg>
        </Doodle>

        <Doodle x="88%" y="18%" rotate={12} color="#FF5A8A" anim="drift" title="squiggle">
          <svg width="44" height="18" viewBox="0 0 44 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M2 9 Q 7 1, 12 9 T 22 9 T 32 9 T 42 9" />
          </svg>
        </Doodle>

        <Doodle x="80%" y="72%" rotate={-14} color="#B8F04A" anim="wiggle" title="arrow">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="M13 6l6 6-6 6" />
          </svg>
        </Doodle>

        <Doodle x="10%" y="78%" rotate={0} color="#C8A8FF" anim="float-slow" title="orbit">
          <svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6">
            <ellipse cx="17" cy="17" rx="14" ry="6" transform="rotate(-22 17 17)" />
            <circle cx="17" cy="17" r="2.5" fill="currentColor" />
          </svg>
        </Doodle>

        <Doodle x="48%" y="90%" rotate={0} color="#00E1FF" anim="drift" title="braces">
          <svg width="34" height="20" viewBox="0 0 34 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 2 Q 5 2, 5 7 Q 5 10, 2 10 Q 5 10, 5 13 Q 5 18, 10 18" />
            <path d="M24 2 Q 29 2, 29 7 Q 29 10, 32 10 Q 29 10, 29 13 Q 29 18, 24 18" />
          </svg>
        </Doodle>
      </div>
    </div>
  )
}
