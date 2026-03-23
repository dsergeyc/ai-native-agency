# AI Native Agency — marketing (Next.js 15)

Functional minimalism: dark `#0A0A0A` / text `#EDEDED`, Geist typography, Framer Motion reveals, magnetic CTAs, Lucide icons.

## Scripts

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export → ./out
```

## Deploy

- **Vercel / Netlify:** connect the `marketing` folder as the app root; `next.config.ts` uses `output: "export"`.
- **GitHub Pages (project site):** set `basePath: "/ai-native-agency"` in `next.config.ts`, rebuild, upload `out/` to the `gh-pages` branch or use Actions.

## Shadcn/ui

Not wired by default (Tailwind v4). To add components:

```bash
npx shadcn@latest init
npx shadcn@latest add button
```

Then swap custom buttons for `<Button>` where useful.

## Legacy static site

The repo root still has `index.html` / `styles.css` for GitHub Pages. Migrate by replacing those files with the contents of `marketing/out/` after `npm run build`, or point hosting at the Next export.
