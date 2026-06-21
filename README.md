# Tanishq Khandelwal — Portfolio

A modern, dark-themed personal portfolio built with **React + Vite**, featuring a
physics-based skills playground, scroll-driven animations, live LeetCode stats, and a
working contact form.

## Stack

- **React 18 + Vite** — fast dev server & code-splitting
- **Tailwind CSS** — custom design tokens (colors, spacing, typography)
- **framer-motion** — scroll reveals, staggered entrances, animated counters, progress ring/bars, micro-interactions
- **matter.js** — physics "bouncy balls" for the Core Stack section
- **lucide-react** — all icons
- **Web3Forms** — contact-form delivery (no backend needed)

## Features

- Fully responsive (mobile → desktop) with a hamburger menu below `lg`
- Lazy-loaded sections (`React.lazy` + `Suspense`) — each ships as its own chunk
- Hover / focus / tap micro-interactions on every button, link, and card
- Scroll progress bar, animated stat counters, animated LeetCode ring & bars
- **Live LeetCode stats** fetched at runtime (falls back to last-known values)
- Physics-based skill balls on pointer devices; animated grid fallback on touch / reduced-motion
- Respects `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

## Project structure

```
public/
  favicon.svg
  projects/             # project screenshots referenced by the cards
src/
  data/portfolio.js     # ALL content lives here — copy, links, projects, skills, etc.
  lib/
    motion.js           # shared framer-motion variants
    sendMessage.js      # contact-form submission helper
  components/            # Navbar, Hero, About, Education, Experience, Skills,
                         # BouncyBalls, LeetCode, Projects, ContactSection, Footer, ...
  App.jsx               # composition + lazy loading
```

> Update names, links, projects, education, experience, and skills in
> **`src/data/portfolio.js`** — the components read everything from there.

## Configuration notes

- **Contact form:** `web3formsKey` in `src/data/portfolio.js` is a public Web3Forms
  access key (safe to commit). Submissions are delivered to the email registered with it.
- **LeetCode:** the username lives in `portfolio.js` → `leetcode.username`.
- **Project images:** drop screenshots in `public/projects/` and reference them as
  `/projects/<file>` in the project's `image` field.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. On [Vercel](https://vercel.com), **New Project → import the repo**.
3. Vercel auto-detects Vite — build command `npm run build`, output dir `dist`.
4. Every push to `main` triggers an automatic production deploy; other branches/PRs get
   preview URLs.
