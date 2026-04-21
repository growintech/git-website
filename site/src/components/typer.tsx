import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type Lang = 'html' | 'js' | 'py'
type Line = { label: string; lang: Lang; code: string; prefix?: string }

const LINES: Line[] = [
  { label: 'year 01 · html',       lang: 'html', prefix: '<!DOCTYPE html>\n', code: '<h1>Hello, world.</h1>' },
  { label: 'year 02 · javascript', lang: 'js',   code: 'const me = { learning: true, stuck: false }\nconsole.log("shipping it")' },
  { label: 'year 03 · python',     lang: 'py',   code: 'def grow(students):\n    return [s.confident for s in students]' },
]

type Rule = { re: RegExp; cls?: string }

const RULES: Record<Lang, Rule[]> = {
  html: [
    { re: /^<!--[\s\S]*?(-->|$)/,          cls: 'text-muted-foreground italic' },
    { re: /^<!DOCTYPE[^>]*>?/i,            cls: 'text-muted-foreground' },
    { re: /^<\/?[a-zA-Z][\w-]*/,           cls: 'text-git-rose' },
    { re: /^"[^"]*"?/,                     cls: 'text-git-lime' },
    { re: /^'[^']*'?/,                     cls: 'text-git-lime' },
    { re: /^[\w-]+(?==)/,                  cls: 'text-git-amber' },
    { re: /^=/,                            cls: 'text-muted-foreground' },
    { re: /^\/?>/,                         cls: 'text-muted-foreground' },
  ],
  js: [
    { re: /^\/\/[^\n]*/,                                              cls: 'text-muted-foreground italic' },
    { re: /^\/\*[\s\S]*?(\*\/|$)/,                                    cls: 'text-muted-foreground italic' },
    { re: /^"(?:\\.|[^"\\])*"?/,                                      cls: 'text-git-lime' },
    { re: /^'(?:\\.|[^'\\])*'?/,                                      cls: 'text-git-lime' },
    { re: /^`(?:\\.|[^`\\])*`?/,                                      cls: 'text-git-lime' },
    { re: /^(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|from|export|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of)\b/, cls: 'text-git-rose' },
    { re: /^(?:true|false|null|undefined|this|super)\b/,              cls: 'text-git-amber' },
    { re: /^\d+(?:\.\d+)?/,                                           cls: 'text-git-amber' },
    { re: /^[a-zA-Z_$][\w$]*(?=\s*\()/,                               cls: 'text-git-cyan' },
    { re: /^[a-zA-Z_$][\w$]*/                                                                  },
    { re: /^[{}[\](),;]+/,                                            cls: 'text-muted-foreground' },
    { re: /^[=+\-*/%<>!&|?:]+/,                                       cls: 'text-git-rose' },
  ],
  py: [
    { re: /^#[^\n]*/,                                                  cls: 'text-muted-foreground italic' },
    { re: /^[frbFRB]{0,2}"(?:\\.|[^"\\])*"?/,                          cls: 'text-git-lime' },
    { re: /^[frbFRB]{0,2}'(?:\\.|[^'\\])*'?/,                          cls: 'text-git-lime' },
    { re: /^(?:def|return|if|elif|else|for|while|in|not|and|or|is|class|import|from|as|pass|break|continue|try|except|finally|raise|with|yield|lambda|global|nonlocal)\b/, cls: 'text-git-rose' },
    { re: /^(?:True|False|None|self|cls)\b/,                           cls: 'text-git-amber' },
    { re: /^\d+(?:\.\d+)?/,                                            cls: 'text-git-amber' },
    { re: /^[a-zA-Z_]\w*(?=\s*\()/,                                    cls: 'text-git-cyan' },
    { re: /^[a-zA-Z_]\w*/                                                                    },
    { re: /^[{}[\](),;:]+/,                                            cls: 'text-muted-foreground' },
    { re: /^[=+\-*/%<>!]+/,                                            cls: 'text-git-rose' },
  ],
}

function highlight(code: string, lang: Lang, baseKey = 0): React.ReactNode[] {
  const rules = RULES[lang]
  const out: React.ReactNode[] = []
  let i = 0
  let key = baseKey
  let buf = ''
  const flush = () => { if (buf) { out.push(buf); buf = '' } }
  while (i < code.length) {
    const rest = code.slice(i)
    let matched: { cls?: string; v: string } | null = null
    for (const rule of rules) {
      const m = rest.match(rule.re)
      if (m && m.index === 0 && m[0].length > 0) {
        matched = { cls: rule.cls, v: m[0] }
        break
      }
    }
    if (matched) {
      if (matched.cls) {
        flush()
        out.push(<span key={`h${key++}`} className={matched.cls}>{matched.v}</span>)
      } else {
        buf += matched.v
      }
      i += matched.v.length
    } else {
      buf += code[i]
      i++
    }
  }
  flush()
  return out
}

export function Typer({ className }: { className?: string }) {
  const [idx, setIdx]   = useState(0)
  const [typed, setTyped] = useState('')
  const [phase, setPhase] = useState<'type' | 'hold' | 'erase'>('type')
  const timerRef = useRef<number | null>(null)

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reducedMotion) {
      setTyped(LINES[idx].code)
      return
    }
    const line = LINES[idx].code
    const step = () => {
      if (phase === 'type') {
        if (typed.length < line.length) {
          setTyped(line.slice(0, typed.length + 1))
          timerRef.current = window.setTimeout(step, 24 + Math.random() * 38)
        } else {
          setPhase('hold')
          timerRef.current = window.setTimeout(step, 1000)
        }
      } else if (phase === 'hold') {
        setPhase('erase')
        timerRef.current = window.setTimeout(step, 20)
      } else if (phase === 'erase') {
        if (typed.length > 0) {
          setTyped(line.slice(0, typed.length - 1))
          timerRef.current = window.setTimeout(step, 6)
        } else {
          setIdx((i) => (i + 1) % LINES.length)
          setPhase('type')
        }
      }
    }
    timerRef.current = window.setTimeout(step, 40)
    return () => { if (timerRef.current) window.clearTimeout(timerRef.current) }
  }, [typed, phase, idx, reducedMotion])

  const current = LINES[idx]

  return (
    <div className={cn('relative overflow-hidden rounded-xl border border-border bg-card shadow-[0_20px_60px_-30px_rgba(0,0,0,0.5)]', className)}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {current.label}
        </span>
      </div>
      <pre className="whitespace-pre-wrap break-words px-5 py-5 font-mono text-[13px] leading-relaxed text-foreground min-h-[150px]">
        {current.prefix && highlight(current.prefix, current.lang)}
        {highlight(typed, current.lang, 10_000)}
        <span className="ml-0.5 inline-block h-[1em] w-[7px] translate-y-[3px] animate-caret-blink bg-git-cyan align-middle" />
      </pre>
    </div>
  )
}
