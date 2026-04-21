import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { Year } from './showcase'
import { Button } from '@/components/ui/button'
import { Palette, RotateCw, MoveRight, Trash2, Circle, Check, MousePointer2 } from 'lucide-react'

const COLORS = ['#00E1FF', '#0061FF', '#FF8A3D', '#FF5A8A', '#B8F04A', '#C8A8FF']
const BORDERS = ['#0f172a', '#ffffff', '#00E1FF', '#FF5A8A', '#B8F04A']

type JsAction = 'color' | 'rotate' | 'move' | null
type Rect = {
  id: string
  x: number; y: number; w: number; h: number
  color: string; borderRadius: number; borderWidth: number; borderColor: string
  rotation: number; jsAction: JsAction
}
type Ball = { id: number; x: number; y: number; vx: number; vy: number; r: number; color: string }

const BASE_W = 600
const BASE_H = 400

const INITIAL_POS = (w: number, h: number): Rect[] => [
  { id: 'a', x: w * 0.12, y: h * 0.22, w: Math.min(140, w * 0.22), h: Math.min(140, h * 0.32), color: COLORS[0], borderRadius: 18, borderWidth: 2, borderColor: '#0f172a', rotation: 0, jsAction: null },
  { id: 'b', x: w * 0.40, y: h * 0.55, w: Math.min(150, w * 0.24), h: Math.min(110, h * 0.26), color: COLORS[2], borderRadius: 10, borderWidth: 2, borderColor: '#0f172a', rotation: 0, jsAction: null },
  { id: 'c', x: w * 0.70, y: h * 0.18, w: Math.min(120, w * 0.20), h: Math.min(150, h * 0.38), color: COLORS[4], borderRadius: 26, borderWidth: 2, borderColor: '#0f172a', rotation: 0, jsAction: null },
]

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n))

export function DoodleRectangles({ year }: { year: Year }) {
  const [dims, setDims] = useState<{ w: number; h: number }>({ w: BASE_W, h: BASE_H })
  const [rects, setRects] = useState<Rect[]>(INITIAL_POS(BASE_W, BASE_H))
  const [selectedId, setSelectedId] = useState<string>('a')
  const [balls, setBalls] = useState<Ball[]>([])
  const [gravity, setGravity] = useState(0.4)
  const [bounciness, setBounciness] = useState(0.82)
  const [friction, setFriction] = useState(0.995)
  const [interacted, setInteracted] = useState(false)

  const canvasRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ id: string; ox: number; oy: number } | null>(null)
  const nextBallId = useRef(0)
  const initializedRef = useRef(false)
  const rectsRef = useRef(rects)
  const dimsRef = useRef(dims)
  rectsRef.current = rects
  dimsRef.current = dims

  useEffect(() => {
    if (!canvasRef.current) return
    const el = canvasRef.current
    const ro = new ResizeObserver(entries => {
      const r = entries[0].contentRect
      setDims({ w: r.width, h: r.height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (dims.w < 80 || dims.h < 80) return
    if (!initializedRef.current) {
      initializedRef.current = true
      setRects(INITIAL_POS(dims.w, dims.h))
      return
    }
    setRects(rs => rs.map(r => ({
      ...r,
      x: clamp(r.x, 0, Math.max(0, dims.w - r.w)),
      y: clamp(r.y, 0, Math.max(0, dims.h - r.h)),
    })))
  }, [dims.w, dims.h])

  useEffect(() => {
    if (year !== 'y3') return
    let raf = 0
    const step = () => {
      setBalls(prev => {
        if (prev.length === 0) return prev
        const rs = rectsRef.current
        const { w: W, h: H } = dimsRef.current
        const out: Ball[] = []
        for (const b of prev) {
          let { x, y, vx, vy, r } = b
          vy += gravity
          vx *= friction
          vy *= friction
          x += vx
          y += vy
          if (x < r) { x = r; vx = -vx * bounciness }
          if (x > W - r) { x = W - r; vx = -vx * bounciness }
          if (y < r) { y = r; vy = -vy * bounciness }
          if (y > H - r) { y = H - r; vy = -vy * bounciness; vx *= 0.985 }
          for (const rect of rs) {
            const cx = clamp(x, rect.x, rect.x + rect.w)
            const cy = clamp(y, rect.y, rect.y + rect.h)
            const dx = x - cx, dy = y - cy
            const d2 = dx * dx + dy * dy
            if (d2 < r * r && d2 > 0.0001) {
              const d = Math.sqrt(d2)
              const nx = dx / d, ny = dy / d
              x = cx + nx * r
              y = cy + ny * r
              const dot = vx * nx + vy * ny
              if (dot < 0) {
                vx = (vx - 2 * dot * nx) * bounciness
                vy = (vy - 2 * dot * ny) * bounciness
              }
            }
          }
          out.push({ ...b, x, y, vx, vy })
        }
        return out
      })
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [year, gravity, bounciness, friction])

  const onRectPointerDown = (e: React.PointerEvent, rect: Rect) => {
    e.stopPropagation()
    setInteracted(true)
    setSelectedId(rect.id)
    if (year === 'y1') {
      const box = canvasRef.current!.getBoundingClientRect()
      dragRef.current = { id: rect.id, ox: e.clientX - box.left - rect.x, oy: e.clientY - box.top - rect.y }
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    } else if (year === 'y2' && rect.jsAction) {
      runAction(rect)
    }
  }
  const onCanvasPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return
    const box = canvasRef.current!.getBoundingClientRect()
    const x = e.clientX - box.left - dragRef.current.ox
    const y = e.clientY - box.top - dragRef.current.oy
    setRects(rs => rs.map(r => {
      if (r.id !== dragRef.current!.id) return r
      return { ...r, x: clamp(x, 0, dimsRef.current.w - r.w), y: clamp(y, 0, dimsRef.current.h - r.h) }
    }))
  }
  const onCanvasPointerUp = () => { dragRef.current = null }

  const runAction = (rect: Rect) => {
    setRects(rs => rs.map(r => {
      if (r.id !== rect.id) return r
      if (r.jsAction === 'color') {
        const i = COLORS.indexOf(r.color)
        return { ...r, color: COLORS[(i + 1) % COLORS.length] }
      }
      if (r.jsAction === 'rotate') return { ...r, rotation: r.rotation + 90 }
      if (r.jsAction === 'move') {
        const nx = r.x + 40 > dimsRef.current.w - r.w ? 0 : r.x + 40
        return { ...r, x: nx }
      }
      return r
    }))
  }

  const onCanvasClick = (e: React.MouseEvent) => {
    if (year !== 'y3') return
    setInteracted(true)
    if (balls.length >= 40) return
    const box = canvasRef.current!.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    setBalls(b => [...b, {
      id: nextBallId.current++,
      x, y,
      vx: (Math.random() - 0.5) * 5,
      vy: (Math.random() - 0.5) * 2,
      r: 8 + Math.random() * 5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }])
  }

  const assignAction = (a: JsAction) => {
    setInteracted(true)
    setRects(rs => rs.map(r => r.id === selectedId ? { ...r, jsAction: r.jsAction === a ? null : a } : r))
  }

  const selected = rects.find(r => r.id === selectedId) ?? rects[0]
  const updateSelected = (patch: Partial<Rect>) => {
    setInteracted(true)
    setRects(rs => rs.map(r => r.id === selectedId ? { ...r, ...patch } : r))
  }

  const defaultRects = INITIAL_POS(dims.w, dims.h)
  const defaultOf = (id: string) => defaultRects.find(r => r.id === id)!

  const steps: Record<Year, { label: string; done: boolean }[]> = {
    y1: [
      { label: 'Drag a rectangle across the canvas', done: rects.some(r => Math.abs(r.x - defaultOf(r.id).x) > 4 || Math.abs(r.y - defaultOf(r.id).y) > 4) },
      { label: 'Change a fill color',               done: rects.some(r => r.color !== defaultOf(r.id).color) },
      { label: 'Tweak border radius, width or color', done: rects.some(r => r.borderRadius !== defaultOf(r.id).borderRadius || r.borderWidth !== defaultOf(r.id).borderWidth || r.borderColor !== defaultOf(r.id).borderColor) },
    ],
    y2: [
      { label: 'Pick a target rect',                   done: selectedId !== 'a' || interacted },
      { label: 'Attach a "when clicked" block',        done: rects.some(r => r.jsAction !== null) },
      { label: 'Click the rect to run its script',     done: rects.some(r => r.rotation !== 0 || r.x !== defaultOf(r.id).x) },
    ],
    y3: [
      { label: 'Click the canvas to spawn balls',   done: balls.length > 0 },
      { label: 'Slide gravity or bounciness',        done: gravity !== 0.4 || bounciness !== 0.82 },
      { label: 'Watch rectangles block them',         done: balls.length >= 5 },
    ],
  }

  // Ghost cursor path per year — fractions of canvas
  const ghostPath = (() => {
    if (dims.w < 50) return null
    const rA = rects.find(r => r.id === 'a')
    if (!rA) return null
    const cx = rA.x + rA.w / 2
    const cy = rA.y + rA.h / 2
    if (year === 'y1') {
      const tx = Math.min(dims.w - rA.w / 2 - 20, cx + dims.w * 0.28)
      return {
        x: [cx - 40, cx, cx, tx, tx, cx - 40],
        y: [cy - 40, cy, cy, cy + 20, cy + 20, cy - 40],
        scale: [1, 1, 0.78, 0.78, 1, 1],
        duration: 4.2,
      }
    }
    if (year === 'y2') {
      return {
        x: [cx - 50, cx, cx, cx - 50, cx - 50],
        y: [cy - 50, cy, cy, cy - 50, cy - 50],
        scale: [1, 1, 0.72, 1, 1],
        duration: 2.8,
      }
    }
    const spots = [
      [dims.w * 0.25, dims.h * 0.35],
      [dims.w * 0.55, dims.h * 0.25],
      [dims.w * 0.75, dims.h * 0.55],
      [dims.w * 0.35, dims.h * 0.7],
    ]
    return {
      x: [...spots.map(s => s[0]), spots[0][0]],
      y: [...spots.map(s => s[1]), spots[0][1]],
      scale: [1, 0.72, 1, 0.72, 1],
      duration: 3.6,
    }
  })()

  return (
    <div className="flex flex-col lg:flex-row h-full w-full p-5 gap-5">
      <div className="flex-1 flex flex-col gap-3 min-w-0">
        <div
          ref={canvasRef}
          onPointerMove={onCanvasPointerMove}
          onPointerUp={onCanvasPointerUp}
          onPointerLeave={onCanvasPointerUp}
          onClick={onCanvasClick}
          className="relative flex-1 w-full rounded-xl border border-border bg-muted/5 overflow-hidden"
          style={{ cursor: year === 'y3' ? 'crosshair' : 'default', minHeight: 320 }}
        >
          <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />

          {rects.map((r, i) => {
            const isSelected = r.id === selectedId && year !== 'y3'
            const isDragging = dragRef.current?.id === r.id
            const idle = !isDragging && year !== 'y3'
            return (
              <motion.div
                key={r.id}
                animate={{ x: r.x, y: r.y, rotate: r.rotation, width: r.w, height: r.h }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="absolute top-0 left-0"
                style={{ pointerEvents: 'none' }}
              >
                <motion.div
                  onPointerDown={(e) => onRectPointerDown(e, r)}
                  animate={idle ? { y: [0, -3, 0] } : { y: 0 }}
                  transition={idle ? { duration: 2.6 + i * 0.6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
                  whileHover={year !== 'y3' ? { scale: 1.03 } : undefined}
                  whileTap={year !== 'y3' ? { scale: 0.96 } : undefined}
                  className="relative w-full h-full select-none touch-none"
                  style={{
                    pointerEvents: 'auto',
                    backgroundColor: r.color,
                    borderRadius: r.borderRadius,
                    borderWidth: r.borderWidth,
                    borderStyle: 'solid',
                    borderColor: r.borderColor,
                    cursor: year === 'y1' ? (isDragging ? 'grabbing' : 'grab') : year === 'y2' ? 'pointer' : 'default',
                    boxShadow: isSelected
                      ? '0 0 0 3px rgba(0,225,255,0.45), 0 12px 30px -12px rgba(0,0,0,0.25)'
                      : '0 6px 16px -8px rgba(0,0,0,0.2)',
                  }}
                >
                  {year === 'y2' && r.jsAction && (
                    <div className="absolute -top-2.5 -right-2.5 h-7 w-7 rounded-full bg-background border-2 border-foreground/10 shadow-md flex items-center justify-center">
                      {r.jsAction === 'color' && <Palette className="h-3.5 w-3.5 text-git-cyan" />}
                      {r.jsAction === 'rotate' && <RotateCw className="h-3.5 w-3.5 text-git-rose" />}
                      {r.jsAction === 'move' && <MoveRight className="h-3.5 w-3.5 text-git-amber" />}
                    </div>
                  )}
                  <div className="absolute top-1.5 left-2 text-[10px] font-mono uppercase tracking-wider opacity-60 mix-blend-difference text-white">
                    {r.id}
                  </div>
                </motion.div>
              </motion.div>
            )
          })}

          {balls.map(b => (
            <div
              key={b.id}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: b.x - b.r,
                top: b.y - b.r,
                width: b.r * 2,
                height: b.r * 2,
                background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), ${b.color})`,
                boxShadow: `0 2px 10px -2px ${b.color}aa`,
              }}
            />
          ))}

          {!interacted && ghostPath && (
            <GhostCursor path={ghostPath} />
          )}
        </div>

        <div className="text-[11px] font-mono text-muted-foreground">
          {year === 'y1' && 'Mode: style & layout'}
          {year === 'y2' && 'Mode: event scripting'}
          {year === 'y3' && `Mode: physics · balls ${balls.length}/40`}
        </div>
      </div>

      <div className="w-full lg:w-80 bg-card border border-border rounded-xl p-5 shadow-sm">
        {year === 'y1' && (
          <div className="space-y-5">
            <Tutorial title="HTML / CSS" accent="#00E1FF" steps={steps.y1} />
            <div className="text-[12px] font-mono text-muted-foreground">selected: <span className="text-git-cyan">rect.{selected.id}</span></div>
            <Row label="Fill">
              <div className="grid grid-cols-6 gap-2">
                {COLORS.map(c => (
                  <button key={c} onClick={() => updateSelected({ color: c })}
                    className={`h-8 rounded-md border transition-transform hover:scale-110 ${selected.color === c ? 'ring-2 ring-foreground' : 'border-border'}`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </Row>
            <Row label={`Border radius · ${selected.borderRadius}px`}>
              <input type="range" min={0} max={60} value={selected.borderRadius}
                onChange={e => updateSelected({ borderRadius: parseInt(e.target.value) })}
                className="w-full h-1 bg-muted rounded-lg appearance-none cursor-pointer accent-git-cyan" />
            </Row>
            <Row label={`Border width · ${selected.borderWidth}px`}>
              <input type="range" min={0} max={10} value={selected.borderWidth}
                onChange={e => updateSelected({ borderWidth: parseInt(e.target.value) })}
                className="w-full h-1 bg-muted rounded-lg appearance-none cursor-pointer accent-git-cyan" />
            </Row>
            <Row label="Border color">
              <div className="grid grid-cols-5 gap-2">
                {BORDERS.map(c => (
                  <button key={c} onClick={() => updateSelected({ borderColor: c })}
                    className={`h-8 rounded-md border transition-transform hover:scale-110 ${selected.borderColor === c ? 'ring-2 ring-foreground' : 'border-border'}`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </Row>
          </div>
        )}

        {year === 'y2' && (
          <div className="space-y-5">
            <Tutorial title="JavaScript" accent="#FF5A8A" steps={steps.y2} />
            <div className="space-y-2">
              <ActionBlock
                icon={<Palette className="h-4 w-4" />}
                label="when clicked → change color"
                active={selected.jsAction === 'color'}
                onClick={() => assignAction('color')}
                hex="#00E1FF"
              />
              <ActionBlock
                icon={<RotateCw className="h-4 w-4" />}
                label="when clicked → rotate 90°"
                active={selected.jsAction === 'rotate'}
                onClick={() => assignAction('rotate')}
                hex="#FF5A8A"
              />
              <ActionBlock
                icon={<MoveRight className="h-4 w-4" />}
                label="when clicked → move +40 px"
                active={selected.jsAction === 'move'}
                onClick={() => assignAction('move')}
                hex="#FF8A3D"
              />
            </div>
            <div className="pt-3 border-t border-border space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">Target rect</div>
              <div className="flex gap-2">
                {rects.map(r => (
                  <button key={r.id} onClick={() => { setInteracted(true); setSelectedId(r.id) }}
                    className={`flex-1 h-9 rounded-md border text-[12px] font-mono transition-colors ${
                      selectedId === r.id ? 'border-foreground bg-muted/50' : 'border-border hover:bg-muted/30'
                    }`}
                  >
                    rect.{r.id}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {year === 'y3' && (
          <div className="space-y-5">
            <Tutorial title="Python" accent="#FF8A3D" steps={steps.y3} />
            <Row label={`gravity · ${gravity.toFixed(2)}`}>
              <input type="range" min={0} max={1.2} step={0.05} value={gravity}
                onChange={e => { setInteracted(true); setGravity(parseFloat(e.target.value)) }}
                className="w-full h-1 bg-muted rounded-lg appearance-none cursor-pointer accent-git-amber" />
            </Row>
            <Row label={`bounciness · ${bounciness.toFixed(2)}`}>
              <input type="range" min={0.2} max={1} step={0.02} value={bounciness}
                onChange={e => { setInteracted(true); setBounciness(parseFloat(e.target.value)) }}
                className="w-full h-1 bg-muted rounded-lg appearance-none cursor-pointer accent-git-amber" />
            </Row>
            <Row label={`air drag · ${(1 - friction).toFixed(3)}`}>
              <input type="range" min={0.97} max={1} step={0.002} value={friction}
                onChange={e => { setInteracted(true); setFriction(parseFloat(e.target.value)) }}
                className="w-full h-1 bg-muted rounded-lg appearance-none cursor-pointer accent-git-amber" />
            </Row>
            <Button variant="outline" size="sm" className="w-full gap-2 text-[12px]" onClick={() => setBalls([])}>
              <Trash2 className="h-4 w-4" /> Clear balls
            </Button>
            <div className="pt-3 border-t border-border text-[11px] font-mono text-muted-foreground flex items-center justify-between">
              <span className="flex items-center gap-1.5"><Circle className="h-3 w-3 text-git-amber fill-git-amber" /> balls</span>
              <span className="text-foreground">{balls.length} / 40</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function GhostCursor({ path }: { path: { x: number[]; y: number[]; scale: number[]; duration: number } }) {
  return (
    <motion.div
      className="absolute top-0 left-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 1, 1, 0.9, 0] }}
      transition={{ duration: path.duration, repeat: Infinity, ease: 'linear' }}
    >
      <motion.div
        animate={{ x: path.x, y: path.y, scale: path.scale }}
        transition={{ duration: path.duration, repeat: Infinity, ease: 'easeInOut', times: path.x.map((_, i) => i / (path.x.length - 1)) }}
        className="relative"
      >
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: [0, 1.8], opacity: [0.6, 0] }}
          transition={{ duration: 0.7, repeat: Infinity, repeatDelay: path.duration - 0.7, ease: 'easeOut' }}
        >
          <div className="h-8 w-8 rounded-full border-2 border-git-cyan" />
        </motion.div>
        <MousePointer2
          className="relative h-5 w-5 text-foreground"
          style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25))', fill: 'white' }}
        />
      </motion.div>
    </motion.div>
  )
}

function Tutorial({ title, accent, steps }: { title: string; accent: string; steps: { label: string; done: boolean }[] }) {
  const total = steps.length
  const complete = steps.filter(s => s.done).length
  const pct = Math.round((complete / total) * 100)
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
          {title}
        </div>
        <span className="text-[11px] font-mono text-muted-foreground">{complete}/{total}</span>
      </div>
      <div className="mt-2.5 h-1.5 w-full rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: accent }}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        />
      </div>
      <ol className="mt-4 space-y-2.5">
        {steps.map((s, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <motion.span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-semibold transition-all"
              animate={{
                borderColor: s.done ? accent : 'hsl(var(--border))',
                backgroundColor: s.done ? accent : 'transparent',
                color: s.done ? '#0a0c10' : 'hsl(var(--muted-foreground))',
              }}
              transition={{ duration: 0.3 }}
            >
              {s.done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
            </motion.span>
            <span className="relative pt-0.5 text-[13px] leading-snug text-foreground">
              <span>{s.label}</span>
              <motion.span
                aria-hidden
                className="absolute left-0 top-[11px] h-[1.5px] rounded-full"
                style={{ background: accent }}
                initial={false}
                animate={{ width: s.done ? '100%' : '0%' }}
                transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
              />
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">{label}</label>
      {children}
    </div>
  )
}

function ActionBlock({ icon, label, active, onClick, hex }: {
  icon: React.ReactNode; label: string; active: boolean; onClick: () => void; hex: string
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-2.5 px-3 py-3 rounded-lg border-2 text-[13px] font-mono transition-all text-left hover:scale-[1.02]"
      style={{
        borderColor: active ? hex : undefined,
        background: active ? `${hex}1a` : undefined,
      }}
    >
      <span style={{ color: active ? hex : undefined }} className={active ? '' : 'text-muted-foreground'}>{icon}</span>
      <span>{label}</span>
    </button>
  )
}
