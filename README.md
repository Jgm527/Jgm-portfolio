# Javier Guisande Moreira — Portfolio

Personal portfolio built with Astro, TypeScript and GSAP. One home page plus one
case-study page per work entry.

## Requirements

- Node.js LTS (22.23.4 or newer)
- npm

## Commands

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Start the dev server on http://localhost:4321 |
| `npm run build`        | Build the static site into `dist/`            |
| `npm run preview`      | Preview the production build                  |
| `npm run check`        | Type-check the project with `astro check`     |
| `npm run lint`         | Run ESLint                                    |
| `npm run format`       | Format with Prettier                          |
| `npm run check:todos`  | List every open TODO placeholder              |
| `npm run spotify:auth` | One-time Spotify authorization (About page)   |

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

The site is static except for `/api/spotify`, a serverless function used by
the About page, so it deploys to **Vercel** (the `@astrojs/vercel` adapter is
already configured):

1. Import the repository in Vercel.
2. Add the environment variables: `SITE_URL` (production domain, switches the
   sitemap and canonical URLs on) and the three Spotify ones (see below).
3. Deploy. Everything else is served as static files.

## Spotify (About page)

The listening section reads from `/api/spotify`, which needs credentials:

1. Create an app at https://developer.spotify.com/dashboard and add
   `http://127.0.0.1:8888/callback` as a redirect URI.
2. Copy `.env.example` to `.env` and fill in `SPOTIFY_CLIENT_ID` and
   `SPOTIFY_CLIENT_SECRET`.
3. Run `npm run spotify:auth` and paste the printed refresh token into `.env`
   as `SPOTIFY_REFRESH_TOKEN`.
4. Add the same three variables to the Vercel project settings.

Locally, without credentials, the section shows mock data with a `MOCK` badge.

Refresh tokens expire (Spotify currently gives them ~180 days): when the
section stops working, rerun `npm run spotify:auth`, update
`SPOTIFY_REFRESH_TOKEN` in Vercel and redeploy.

## Status

Phases 0–8 of the build plan are done: setup, design tokens, content model,
static sections, case studies, SEO, motion infrastructure, effects and QA.
Pending: CV, media for the entries, and the deploy decisions (domain).

## TODO policy

Missing data is stored as `null` or an HTML comment with a `TODO` marker. It is
never rendered in production. Run `npm run check:todos` to see what is pending.
