# Jigar Patel — Full Stack Developer Portfolio

Interactive Full Stack Developer portfolio built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**, configured for automated deployment to **GitHub Pages** via **GitHub Actions**.

- **Live URL:** https://jigarpatel1507.github.io/PortFolio/
- **Stack:** React · TypeScript · Vite · Tailwind CSS · Framer Motion · Lucide React

## Features

- **Developer Workbench Hero:** Switch cleanly between **Profile**, **developer.ts**, and a live interactive **Terminal** (`help`, `whoami`, `skills`, `projects`, `experience`, `contact`, `theme`, `clear`).
- **Command Palette (`Ctrl+K` / `⌘K`):** Keyboard-navigable quick launcher for sections, case studies, resume preview, email copy, and theme switching.
- **Engineering DNA Bento Grid:** Role progression card, live IST clock, live public GitHub repo counter (with graceful fallback), and core principles.
- **Filterable Skills Matrix:** Accurate brand SVG icons (including proper Next.js logo) organized across Frontend, Backend, Databases, Languages, Tools, and Architecture.
- **Project Case Study Drawer:** Interactive **System Architecture Flow** (click any layer: `Client → State → API → Security → Database`) plus core REST route overview and engineering highlights.
- **Interactive API Inspector:** Read-only JSON explorer (`GET /api/v1/profile`, `/skills`, `/projects`, `/experience`) with copy button and payload size.
- **Resume Quick-View Modal:** Inline Google Drive PDF preview plus one-click open/download.
- **Accessible Dark & Light Modes:** Verified contrast across every section, drawer, modal, and CTA, honoring `prefers-reduced-motion`.
- **AJAX Contact Form:** Formspree submission with validation, loading state, spam honeypot, toast notifications, and click-to-reveal phone number.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run typecheck
npm run build
npm run preview
```

## Deployment (GitHub Pages)

Automated via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) with `base: '/PortFolio/'` in [`vite.config.ts`](./vite.config.ts).

1. In GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions** (one-time setup).
2. Merge or push your changes to `main`.
3. GitHub Actions automatically runs `npm ci`, `npm run build`, and deploys `dist/` to GitHub Pages.

## How to Add or Edit Content

All personal info, skills, experience, projects, architecture nodes, and API snapshots live in a single typed file:

- [`src/data/portfolio.ts`](./src/data/portfolio.ts)
