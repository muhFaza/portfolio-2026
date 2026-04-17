# muhfaza.my.id

Personal portfolio for Muhammad Faza. Next.js 16 (App Router) · TypeScript · Tailwind v4.

## Develop

Requires Node 20 (see `.nvmrc`) and pnpm 10+.

```bash
pnpm install
pnpm build      # production build
pnpm start      # serve the build at http://localhost:3000
pnpm lint       # eslint
pnpm lint:fix   # eslint --fix + prettier --write
```

`pnpm dev` is available but not the primary verification path — use `pnpm build` + `pnpm start` for testing.

## Structure

- `src/app/` — App Router routes, layout, global CSS.
- `src/components/` — shared primitives (Container, Heading, Link, MonoLabel, etc.).
- `src/content/work/` — MDX case studies (added in Phase 4).
- `src/lib/` — typed data (projects, case-study loader, site constants).

## Design tokens

Defined as CSS custom properties on `:root` in `src/app/globals.css` and exposed to Tailwind via `@theme inline`:

- `--color-background`, `--color-foreground`, `--color-muted`, `--color-rule`
- `--color-accent` — Persimmon `#E85D3C`
- `--font-display` (Fraunces), `--font-sans` (Inter), `--font-mono` (JetBrains Mono) — loaded via `next/font`.

Dark mode: system preference + manual `data-theme` override persisted in `localStorage`. A no-flash init script runs in `<head>` before paint.

## Deploy — TODO (Phase 7)

- Connect the GitHub repo in Vercel.
- Set the production domain to `muhfaza.my.id`.
- Configure DNS: `CNAME` @ → `cname.vercel-dns.com`.
- Set environment variables in Vercel (none required for v1).
- Add Plausible analytics domain: `muhfaza.my.id`.
- Drop the CV PDF into `public/cv-muhammad-faza.pdf`.

## Source documents

- `faza-portfolio-claude-code-prompt.md` — design, structure, content spec (authoritative).
- `CV2026_Muhammad_Faza.md` — facts and dates (authoritative for data).
