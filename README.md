# Sealth

A sailing journal for the yacht *Sealth*. Built with Astro, styled with Tailwind, content-managed with TinaCMS, deployed on Vercel.

## Stack rationale

- **Astro 4** — Vite-flavored static site generator. Ships zero JS by default. Per-page meta and image optimization work without wiring.
- **Tailwind + custom tokens** — design system lives in `tailwind.config.mjs` + `src/styles/global.css`.
- **MDX content collections** — posts live in `src/content/journal/*.mdx` with frontmatter validated by the Zod schema in `src/content/config.ts`.
- **TinaCMS** — visual editor writing to the same MDX files. Runs at `/admin` in production.
- **Vercel** — static output with the `@astrojs/vercel/static` adapter; Web Analytics enabled.

## Local dev

```bash
npm install
npm run dev
```

That runs the Tina local dev server (CMS at `http://localhost:4001`) alongside Astro (site at `http://localhost:4321`).

If you only want the site without the CMS:

```bash
npm run dev:astro
```

## Adding a post without Tina

Drop a new `.mdx` file into `src/content/journal/`:

```mdx
---
title: "Title here"
date: 2026-05-01
location: "Falmouth, Cornwall"
excerpt: "One or two sentences."
cover: "/images/posts/whatever.jpg"
coverAlt: "Description"
tags: ["passage"]
draft: false
---

Body copy goes here.
```

## Images

The repo ships with themed SVG placeholders so the build is never broken:

- `/public/images/hero.svg` — full-bleed hero (replace with a ~2400px-wide JPG and swap the `src` in `src/pages/index.astro`)
- `/public/images/interior.svg` — saloon shot for the "Aboard" teaser
- `/public/images/og.svg` — social share card (swap for a 1200×630 JPG when you have one, and update the default in `src/layouts/Base.astro`)
- `/public/images/posts/*` — post covers, referenced from each MDX frontmatter

Astro will serve them directly. For production, move them to the `src/assets/` folder and use the `<Image>` component from `astro:assets` for automatic optimization.

## Setting up TinaCMS (for hosted editing)

1. Create a free project at [app.tina.io](https://app.tina.io), connect your GitHub repo.
2. Copy the Client ID and Token into `.env.local` (see `.env.example`).
3. Add the same vars to Vercel's project environment.
4. Deploy. `/admin` on the live site will be your dad's editor.

## Deploy to Vercel

```bash
vercel --prod
```

Or push to GitHub and import the repo in Vercel. The build command is `npm run build`, output dir is `dist/`.

## Structure

```
src/
├── components/     Nav, Footer, JournalCard
├── content/
│   ├── config.ts   Zod schema for posts
│   └── journal/    MDX posts
├── layouts/
│   └── Base.astro  Shell with meta tags and fonts
├── pages/
│   ├── index.astro       Home
│   ├── journal/          Listing + dynamic [...slug] post pages
│   ├── about.astro       About
│   ├── specs.astro       Specifications
│   ├── gallery.astro     Gallery of post covers
│   ├── 404.astro         Not-found page
│   └── rss.xml.js        RSS feed (pre-rendered)
├── styles/
│   └── global.css
tina/
└── config.ts       TinaCMS schema (mirrors content/config.ts)
```

## Design tokens

Palette and type scale in `tailwind.config.mjs`:

- `paper`, `paperDeep` — backgrounds
- `ink`, `hull`, `muted` — text
- `rule` — hairlines
- `brass`, `oak` — accents
- `font-display` — Fraunces (variable, expressive serif)
- `font-sans` — Instrument Sans
- `display-xl/lg/md` — responsive headline sizes

Don't fight the tokens. If you need a new color or size, add it to the config rather than one-off class values.
