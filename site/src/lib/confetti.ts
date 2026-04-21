import confetti from 'canvas-confetti'

const PALETTE = ['#00E1FF', '#0061FF', '#FF8A3D', '#FF5A8A', '#B8F04A', '#C8A8FF']

export function burstFrom(el: HTMLElement | null, opts?: { strength?: number }) {
  if (!el) return fallbackBurst(opts)
  const rect = el.getBoundingClientRect()
  const x = (rect.left + rect.width / 2) / window.innerWidth
  const y = (rect.top + rect.height / 2) / window.innerHeight
  const strength = opts?.strength ?? 1
  confetti({
    particleCount: Math.round(70 * strength),
    spread: 70,
    startVelocity: 42,
    ticks: 180,
    gravity: 0.9,
    origin: { x, y },
    colors: PALETTE,
    scalar: 0.95,
    disableForReducedMotion: true,
  })
}

export function fallbackBurst(opts?: { strength?: number }) {
  const strength = opts?.strength ?? 1
  confetti({
    particleCount: Math.round(90 * strength),
    spread: 80,
    origin: { y: 0.7 },
    colors: PALETTE,
    disableForReducedMotion: true,
  })
}

export function sideBurst(side: 'left' | 'right' = 'left') {
  confetti({
    particleCount: 50,
    angle: side === 'left' ? 60 : 120,
    spread: 55,
    origin: { x: side === 'left' ? 0 : 1 },
    colors: PALETTE,
    disableForReducedMotion: true,
  })
}

export function celebrate() {
  const end = Date.now() + 700
  const frame = () => {
    confetti({ particleCount: 6, angle: 60,  spread: 55, origin: { x: 0 }, colors: PALETTE, disableForReducedMotion: true })
    confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }, colors: PALETTE, disableForReducedMotion: true })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
}
