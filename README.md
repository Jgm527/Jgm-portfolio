# Javier Guisande Moreira — Portfolio

Personal portfolio built with Astro, TypeScript and GSAP. One home page plus one
case-study page per work entry.

## Requirements

- Node.js LTS (22.23.4 or newer)
- npm

## Commands

| Command               | What it does                                  |
| --------------------- | --------------------------------------------- |
| `npm run dev`         | Start the dev server on http://localhost:4321 |
| `npm run build`       | Build the static site into `dist/`            |
| `npm run preview`     | Preview the production build                  |
| `npm run check`       | Type-check the project with `astro check`     |
| `npm run lint`        | Run ESLint                                    |
| `npm run format`      | Format with Prettier                          |
| `npm run check:todos` | List every open TODO placeholder              |

## How to change things

- **Add a project, talk or workshop:** create `src/content/work/<slug>.md` with
  the frontmatter defined in `src/content.config.ts` and set `order`.
- **Hide an entry temporarily:** set `draft: true` in its frontmatter.
- **Reorder projects:** change `order`.
- **Reorder or remove a home section:** edit `src/config/sections.ts`.
- **Change the accent colour:** set `theme` in `src/config/site.ts` or edit
  `--accent` in `src/styles/tokens.css`.
- **Disable an effect:** set `enabled: false` in `src/config/motion.config.ts`.
- **Change copy:** edit the Markdown or data file where it lives, never a
  component.
- **Add the CV:** put the PDF in `public/cv/` and set `cv` in `src/config/site.ts`.

## Project structure

```
scripts/check-todos.mjs   TODO scanner
public/                   static assets (favicon, og image, cv, media)
src/config/               site identity, section order, motion config
src/data/                 experience, toolbox, education, copy
src/content/work/         one Markdown file per work entry
src/layouts/              Base and CaseStudy layouts
src/components/           sections and UI building blocks
src/pages/                home, case studies, 404
src/motion/               GSAP effects, registry and Lenis setup
src/styles/               tokens, base, layout and utilities
```

## Deploy

The site is fully static: run `npm run build` and publish `dist/`.

The production domain is still to be decided. When you have it, build with
`SITE_URL` set so the sitemap and canonical URLs switch on:

```
SITE_URL=https://your-domain.example npm run build
```

Hosting is not chosen yet (Cloudflare Pages or Netlify are the candidates).

## Status

Phases 0–8 of the build plan are done: setup, design tokens, content model,
static sections, case studies, SEO, motion infrastructure, effects and QA.
Pending: real contact details (email, GitHub, LinkedIn), CV, media, and the
deploy decisions (domain and host).

## TODO policy

Missing data is stored as `null` or an HTML comment with a `TODO` marker. It is
never rendered in production. Run `npm run check:todos` to see what is pending.
