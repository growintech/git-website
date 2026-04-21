import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/lib/utils'

/**
 * ShimmerButton — 21st.dev / MagicUI-style animated border button.
 * Solid surface + conic-gradient sheen that rotates on the border.
 */

type ShimmerButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean
  shimmerColor?: string
  shimmerSize?: string
  shimmerDuration?: string
  borderRadius?: string
  background?: string
}

export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      className,
      children,
      asChild = false,
      shimmerColor = '#00E1FF',
      shimmerSize = '0.08em',
      shimmerDuration = '2.6s',
      borderRadius = '10px',
      background = 'hsl(var(--foreground))',
      style,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        style={{
          '--spread': '90deg',
          '--shimmer-color': shimmerColor,
          '--radius': borderRadius,
          '--speed': shimmerDuration,
          '--cut': shimmerSize,
          '--bg': background,
          ...style,
        } as React.CSSProperties}
        className={cn(
          'group relative z-0 flex cursor-pointer items-center justify-center gap-2 overflow-hidden whitespace-nowrap px-6 py-3 text-sm font-medium',
          '[background:var(--bg)] [border-radius:var(--radius)]',
          'text-background dark:text-foreground',
          'transform-gpu transition-transform active:translate-y-px',
          'shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_-1px_0_0_rgba(0,0,0,0.15)_inset]',
          className,
        )}
        {...props}
      >
        {/* shimmer container */}
        <div
          className={cn(
            'absolute inset-0 overflow-visible [container-type:size]',
            '[border-radius:var(--radius)]',
          )}
        >
          <div className="absolute inset-0 h-[100cqh] animate-shimmer-spin [aspect-ratio:1] [border-radius:0] [mask:none]">
            <div className="absolute -inset-full w-auto rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))] [translate:0_0]" />
          </div>
        </div>

        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>

        {/* highlight overlay */}
        <div className="pointer-events-none absolute inset-0 -z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: 'radial-gradient(80% 120% at 50% 0%, rgba(0,225,255,0.22), transparent 60%)' }} />

        {/* inner backdrop — hides the spinning ring except at the border */}
        <div
          className={cn(
            'absolute [inset:var(--cut)] rounded-[calc(var(--radius)-var(--cut))]',
            '[background:var(--bg)]',
          )}
        />
      </Comp>
    )
  },
)
ShimmerButton.displayName = 'ShimmerButton'
