# Aditya Choudhary — Portfolio

Personal portfolio of **Aditya Choudhary**, AI/ML developer and full-stack engineer based in Gujarat, India.

**Live site:** https://adityachoudhary.vercel.app

A single-page site designed as an engineer's **lab notebook**: warm graph paper, blue-black ink, a red
margin rule and handwritten notes. The hero plots a hand-annotated training-loss curve, projects are
written up as taped-in experiment pages (objective, results, what I built, apparatus, caveats), and the
contact section is a postcard. Sections, in order: About, Education & Certifications, Selected Work, Contact. There is no backend,
database or contact form — all content lives in typed data files and the page is prerendered as static HTML.

## Tech stack

| Area      | Choice                                                                            |
| --------- | --------------------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Cache Components)                   |
| Language  | TypeScript (strict)                                                               |
| Styling   | Tailwind CSS 4 (theme tokens in `src/app/globals.css`)                            |
| Motion    | Framer Motion (`LazyMotion` + `domAnimation`), CSS keyframes for the hero         |
| Icons     | Lucide                                                                            |
| Fonts     | Bricolage Grotesque, IBM Plex Mono, Caveat via `next/font` (self-hosted at build) |
| Hosting   | Vercel (free Hobby plan)                                                          |

## Getting started

Requirements: **Node.js 20.9 or newer** and npm.

```bash
git clone https://github.com/Aditya43Ux/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000.

### Scripts

| Command                           | What it does                                                      |
| --------------------------------- | ----------------------------------------------------------------- |
| `npm run dev`                     | Development server with hot reload                                |
| `npm run build`                   | Production build (static prerender)                               |
| `npm run start`                   | Serve the production build locally                                |
| `npm run typecheck`               | TypeScript check (`tsc --noEmit`)                                 |
| `npm run lint`                    | ESLint (Next.js core-web-vitals + TypeScript rules)               |
| `npm run format` / `format:check` | Prettier                                                          |
| `npm run check`                   | Typecheck, lint, format check and build — run this before pushing |

No environment variables are needed, so there is no `.env` file.

## Project structure

```
src/
  app/
    layout.tsx            Fonts, metadata (SEO, Open Graph, canonical), JSON-LD Person schema
    page.tsx              The single page: assembles all sections
    globals.css           Paper/ink tokens, notebook components (tape, stamp, marker), keyframes
    opengraph-image.tsx   Social sharing image (generated at build time)
    apple-icon.tsx        iOS home-screen icon (generated at build time)
    icon.svg              Favicon
    sitemap.ts, robots.ts sitemap.xml and robots.txt
    not-found.tsx         404 page
  components/
    site-header.tsx       Fixed header, active-section highlight, mobile menu
    hero/                 Hero, hand-annotated training curve (server SVG), local time
    work/                 Selected Work: index, project entries, SVG illustrations, parallax frame
    about.tsx             About, approach, grouped skills
    education.tsx         Education timeline and certifications
    contact/              Contact section and copy-email button
    reveal.tsx            Scroll-reveal helpers (fade-up, line mask, stagger)
    motion-provider.tsx   LazyMotion + reduced-motion config
  data/
    site.ts               Name, links, email, availability, public URL
    projects.ts           Projects shown in Selected Work
    profile.ts            About text, skills, education, certifications, languages
```

## Updating content

All text lives in `src/data/`. You rarely need to touch components.

### Links, email, availability — `src/data/site.ts`

- **LinkedIn:** paste your profile URL into `linkedin: ""`. While it is empty, LinkedIn links are hidden
  everywhere (hero, menu, contact, structured data). Once set, they appear automatically.
- **Availability badge:** set `availability.open` to `false` to hide it, or change `availability.label`.
- **Public URL:** if you move to another domain, change `url`. Canonical links, the sitemap, robots.txt and
  Open Graph tags all follow it.

### Projects — `src/data/projects.ts`

Each project is one object. To add one, copy an existing entry and change:

- `number` — next number in sequence (`"05"`).
- `name`, `tagline`, `category`, `description`.
- `figures` (optional) — large stats. Only use numbers you can back up.
- `highlights` — 3–5 short bullet points.
- `stack` — technologies, shown as tags.
- `note` (optional) — status or data caveats (for example "uses synthetic sample data").
- `repo` — GitHub URL. `demo` (optional) — add only when a public demo works end to end.
- `visual` — one of `"pipeline"`, `"grid"`, `"forecast"`, `"network"` (illustrations in
  `src/components/work/project-visuals.tsx`), and a `caption` for it.

Reorder projects by reordering the array. The index at the top of Selected Work updates automatically.

### About, skills, education, certifications — `src/data/profile.ts`

Edit the arrays (`skillGroups`, `education`, `certifications`, `spokenLanguages`, `approach`, ...). Skill
groups render as rows; add or remove groups freely.

### Colours and fonts

Colour tokens (`--color-paper`, `--color-ink`, `--color-accent`, `--color-ballpoint`, `--color-marker`, ...) are defined in the
`@theme` block of `src/app/globals.css`. Fonts are configured in `src/app/layout.tsx`.

## Deployment

The site is deployed on **Vercel** from the `main` branch of this repository.

### Automatic deploys

The Vercel project is connected to this GitHub repository, so:

- every push to `main` deploys to production (https://adityachoudhary.vercel.app);
- every other branch or pull request gets its own preview URL.

### Manual deploy with the CLI

```bash
npm i -g vercel        # or use npx vercel
vercel login
vercel                 # preview deployment
vercel --prod          # production deployment
```

`vercel.json` pins the framework preset to Next.js (build command `next build`, Node.js 20+), so no
dashboard configuration is needed.

### Other hosts

The page is fully static, but the generated Open Graph image, sitemap and icons are Next.js route handlers,
so use a host with a Next.js adapter (Vercel, Netlify, Cloudflare via OpenNext).

## Accessibility and performance

- Semantic landmarks, one `h1`, ordered headings, skip link, visible focus styles, labelled links
  ("opens in a new tab"), keyboard-operable mobile menu with focus trap and Escape to close.
- `prefers-reduced-motion` disables the hero pen strokes and scroll animations.
- No raster images: all visuals are inline SVG; fonts are self-hosted by `next/font`.
- The page is prerendered as static HTML; only the header, scroll reveals, local clock and copy button
  hydrate on the client.

## Maintenance

- Run `npm run check` before every push.
- Update dependencies occasionally with `npm outdated` and `npm update`; after a Next.js major upgrade,
  read the upgrade guide in `node_modules/next/dist/docs/`.
- Update `COPYRIGHT_YEAR` in `src/components/site-footer.tsx` each year.
