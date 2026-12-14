# Ansari Codes — Portfolio

Personal portfolio of **Muhammad Abu Bakar Siddique Ansari** — a curious web and
software developer building with Python, TypeScript, Vue, and creative ideas.

**Live site:** [ansari-codes.github.io](https://ansari-codes.github.io)

![Ansari Codes portfolio homepage](src/assets/projects/portfolio-screenshot.png)

## About

This repository contains the source for the Ansari Codes portfolio: a fast,
static single-page application that presents Abu Bakar's background, skills,
services, and a curated archive of **18 projects** — web apps, Python tools,
programming-language experiments, and local-AI utilities. Each project in the
archive has its own write-up covering what it is, how it was built, how to use
it, its stack, and its milestones, with links to source code and live demos
where available.

Featured work in the archive includes:

- **ManimScript** — a declarative scripting language that transpiles `.manim`
  files into Python for Manim animations
- **FinCalc** — a collection of interactive financial calculators
- **HSK Plus** — an interactive Mandarin Chinese learning platform
- **DotMuted** — an experimental full-stack social platform
- **PAWM** — a local-first, bring-your-own-key language-model workbook
- **PySb3**, **Ablop Lang**, **Funlang**, **ProgressivePy** — language and
  Python experiments

## Features

- **Landing page** with hero, about, experience, toolkit, skills, certificates,
  featured projects, interests, services, and contact sections
- **Project archive** at `/projects` with filtering by group (web, Python,
  local, language, other) and a detailed view for every project
- **Certificates** at `/certificates` — verified credentials (Packt/Coursera
  FastAPI, Harvard CS50x) with a skills write-up and verification link for each
- **Resumes** at `/resumes` — three role-focused one-page resumes
  (`/resume/python-ai`, `/resume/ai-automation`, `/resume/web-designing`) with
  print-to-PDF download; no binary files in the repo
- **Dark mode** that follows the visitor's system preference on first visit
  and remembers their choice afterwards
- **Scroll-reveal animations** that respect `prefers-reduced-motion`
- **Accessible by default** — skip-to-content link, visible focus states,
  semantic landmarks, and reduced-motion support
- **Lazy-loaded sections** so the landing page paints fast
- **Fully responsive** from mobile to large desktop screens
- **Zero-backend deployment** — a static build served by GitHub Pages

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Routing | [Vue Router](https://router.vuejs.org/) (HTML5 history mode) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) via the Vite plugin |
| Build tool | [Vite](https://vite.dev/) |
| Type checking | `vue-tsc` |
| Hosting / CI | GitHub Pages + GitHub Actions |

## Getting Started

### Prerequisites

- Node.js `^22.18.0` or `>=24.12.0` (see `engines` in `package.json`)
- npm

### Install and run

```sh
git clone https://github.com/Ansari-Codes/Ansari-Codes.github.io.git
cd Ansari-Codes.github.io
npm install
npm run dev
```

The dev server prints a local URL (by default `http://localhost:5173`).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check (`vue-tsc`) and build for production into `dist/` |
| `npm run build-only` | Production build without the type-check step |
| `npm run preview` | Preview the production build locally |
| `npm run type-check` | Run TypeScript type checking only |

## Project Structure

```text
.
├── .github/workflows/main.yml   # GitHub Pages deployment workflow
├── index.html                   # HTML shell, meta tags, theme bootstrap
├── src/
│   ├── App.vue                  # Root component (router outlet)
│   ├── main.ts                  # App entry point
│   ├── constants.ts             # Name, email, and social links
│   ├── reveal.ts                # Scroll-reveal directive
│   ├── styles.css               # Tailwind theme and global styles
│   ├── router/index.ts          # Routes: /, /projects, /certificates, /resumes
│   ├── Data/projects.data.ts    # Typed project archive (18 projects)
│   ├── Data/certificates.data.ts # Typed certificates with skills write-ups
│   ├── Data/resumes.data.ts     # Resume bodies (print-to-PDF download)
│   ├── Pages/                   # Landing, Projects, Certificates, Resume pages
│   ├── Components/              # Header, footer, landing/project/cert sections
│   ├── Widgets/                 # Small reusable UI primitives
│   └── assets/                  # Images, icons, project screenshots
├── package.json
└── vite.config.ts               # Vue + Tailwind plugins, @ alias for src/
```

## Editing Content

Most content changes need no component work:

- **Identity and social links** — edit `src/constants.ts` (name, email,
  GitHub, LinkedIn, and other profiles).
- **Projects** — add or edit entries in the `projects` array in
  `src/Data/projects.data.ts`. Each entry is typed (`Project` interface) and
  supports a description, group, technologies, repository/live links, icon,
  banner, screenshots, blog-style write-up sections, and milestones. Drop any
  new screenshots into `src/assets/projects/` and reference them the same way
  as the existing entries.
- **Certificates** — add or edit entries in the `certificates` array in
  `src/Data/certificates.data.ts`. Each entry is typed (`Certificate`
  interface) with issuer, date, credential ID, verification URL, skills,
  blog-style write-up sections, and milestones; it appears on the landing
  page and at `/certificates?cert=<id>` automatically.
- **Landing sections** — each section is its own component under
  `src/Components/Landing/` (hero, about, experience, tools, skills,
  certificates, projects, interests, services, contact).
- **Theme and global styles** — `src/styles.css`, including the dark-mode
  palette.

## Deployment

Pushing to the `main` branch automatically deploys the site through GitHub
Actions (`.github/workflows/main.yml`):

1. Check out the repository and set up Node.js 22 with npm caching.
2. Install dependencies with `npm ci`.
3. Build with `npm run build` (type-check included).
4. Copy `dist/index.html` to `dist/404.html` so direct visits to SPA routes
   like `/projects` resolve correctly on GitHub Pages.
5. Publish `dist/` to GitHub Pages.

The workflow can also be run manually from the repository's **Actions** tab
(`workflow_dispatch`).

## Contact

- **Email:** [ansaricodes@gmail.com](mailto:ansaricodes@gmail.com)
- **GitHub:** [github.com/Ansari-Codes](https://github.com/Ansari-Codes)
- **LinkedIn:** [linkedin.com/in/ansari-codes](https://www.linkedin.com/in/ansari-codes)
- **YouTube:** [youtube.com/@ansaricode](https://www.youtube.com/@ansaricode)
- **Medium:** [medium.com/@ansaricodes](https://medium.com/@ansaricodes)

Open to opportunities — if you have a project, collaboration, or role in mind,
the contact section on the [live site](https://ansari-codes.github.io) is the
fastest way to reach out.

## License

No license file is included in this repository. The code, writing, and assets
remain the property of Muhammad Abu Bakar Siddique Ansari; please get in touch
before reusing them.
