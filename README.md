# AXIOM — Intelligence in motion

Landing page on Nuxt 4, Vite and SCSS.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL from the terminal (usually http://localhost:3000/).

## Project structure

- `app/pages/index.vue` — page composition
- `app/components/` — layout, chrome and section components
- `app/data/content.ts` — navigation and section copy
- `app/composables/useAxiomExperience.ts` — boots canvas, scroll and UI behaviour
- `app/lib/experience/` — preloader, cursor, scroll scenes, motion and assembly
- `app/assets/scss/` — tokens and cascade-ordered partials
- `public/` — images, favicon, robots and sitemap

## Build

```bash
npm run build
npm run preview
```

The previous static source is kept in `legacy/`. Canonical URLs still point at the published domain; update them in `nuxt.config.ts`, `public/robots.txt` and `public/sitemap.xml` if you deploy elsewhere.
