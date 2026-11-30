# robche.com

Personal website for Robert Chen, built with [Astro](https://astro.build) and hosted on GitHub Pages in English (`/`) and German (`/de/`).

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # runs astro check and builds static output to dist/
npm run preview  # preview the built site locally
```

## Structure

- `src/i18n/ui.ts`: English and German site copy (home bio, research direction, software descriptions, and travel favorites)
- `src/data/research.ts`: publications (grouped by topic and authorship) and presentations
- `src/data/places.json`, `flights.json`, `airports.json`: travel map data
- `src/components/`: page templates (`HomePage`, `ResearchPage`, `SoftwarePage`, `TravelPage`, `TravelMap`)
- `src/pages/`: English routes and `/de/` German routes
- `src/styles/global.css`: shared typography, layout, and light/dark theme variables

## Deployment

Pushing to `main` builds and deploys the site to GitHub Pages via `.github/workflows/deploy.yml`.
