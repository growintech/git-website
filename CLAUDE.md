# CLAUDE.md — Grow in Tech website

## Stack
- Vite + React 19 + TypeScript, in `site/`
- Tailwind 3 (class-based dark mode, **light is default**) + shadcn/ui (new-york style)
- Routing: `react-router-dom` — `/`, `/blog`, `/blog/:slug`
- Confetti: `canvas-confetti` (wrappers in `@/lib/confetti`)
- Path alias: `@/*` → `site/src/*`
- Fonts: DM Sans / DM Mono (Google Fonts)
- Brand accents: cyan `#00E1FF`, blue `#0061FF`, amber `#FF8A3D`, rose `#FF5A8A`, lime `#B8F04A`, lilac `#C8A8FF`

## Naming
**Never** call the program "Net@". Use "our program" / "the program" / "our 3-year program".

## UI rules

1. **No gradient fills on buttons.** Use solid `<Button>` variants (`default`, `outline`, `secondary`, `ghost`) or `<ShimmerButton>` for the hero CTA.
2. **Prefer `@/components/ui/*` first.** shadcn-based, 21st.dev-compatible.
3. **For custom blocks (hero, pricing, bento…):** search 21st.dev, propose the exact `npx shadcn@latest add "<url>"` command, then use.
4. **Color chips:** use `.chip-cyan` / `-blue` / `-amber` / `-rose` / `-lime` / `-lilac` utility classes from `index.css`. Don't hand-roll pill styles.
5. **Theme tokens are HSL CSS variables** in `src/index.css` (`:root` = light, `.dark` = dark). Extend in `tailwind.config.js` `theme.extend.colors`. Named brand colors live under `git.*`.
6. **Confetti / doodles: be sparing.** Reserved for meaningful moments (primary CTA, nth interaction). Respect `prefers-reduced-motion` — our helpers do this.
7. **Dark mode:** toggle via `.dark` class on `<html>`. Bootstrapped in `index.html` (defaults to `light`). Persisted in `localStorage('git-theme')`.

## Components

`src/components/ui/` (shadcn + custom):
- `button`, `card`, `tabs`, `badge`, `separator`, `tooltip`, `sheet`
- `shimmer-button` — MagicUI/21st.dev-style animated border button

`src/components/` (domain):
- `navbar` — sticky, responsive sheet menu, theme toggle, route-aware anchors
- `theme-toggle` — sun/moon swap
- `hero` — headline, typer, **ShimmerButton**, clickable doodles, confetti CTA
- `typer` — animated terminal cycling HTML / JS / Python
- `doodles` — floating SVG doodles (sparkle, squiggle, arrow, orbit, braces) that burst confetti on click
- `stats` — 4-up impact grid (`#about`)
- `program` — live playground: Y1 HTML editor + iframe, Y2 JS counter + console (confetti on every 5th click), Y3 Python REPL
- `values` — colored chip cluster
- `involved` — 5 audience cards with color-coded categories
- `contact` — glowing gradient panel with board contacts
- `footer` — compact nav

`src/pages/`:
- `home` — landing composition
- `blog` — newsletter index + subscribe form (3 lorem-ipsum posts)
- `post` — article view with subscribe CTA

`src/content/posts.ts` — hardcoded `POSTS` array. Swap for CMS / MD later.

## Adding a 21st.dev component

```bash
cd site
npx shadcn@latest add "https://21st.dev/r/<author>/<component-slug>"
```

Then:
```tsx
import { ThatThing } from '@/components/ui/that-thing'
<ThatThing />
```

## Adding a standard shadcn component

```bash
cd site
npx shadcn@latest add <name>   # dialog, dropdown-menu, input, form, select, ...
```

## Dev

```bash
cd site
npm run dev       # http://localhost:5173
npm run build     # tsc + vite build → site/dist
npm run preview   # serve built bundle
```

## Content source of truth

Org info comes from `grow-in-tech-notion-website/` (Notion export). Visual direction comes from `DESIGN.md` (lesson-page system) — inspiration only, not a literal copy.

## Legacy

`site-legacy/` — original static HTML. Reference only. Canonical source is `site/`.
