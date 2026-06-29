# BookGuild

Mobile-first PWA companion guide collection. The first guide is:

- `Fire Emblem: Three Houses`
- Houses: `Black Eagles`, `Blue Lions`, `Golden Deer`
- Mode: spoiler-safe first playthrough
- Per-house team, class tree, roadmap, routine, support, gift, tea, equipment, and checklist

The app is static only: no backend, no database, no copyrighted game images in the repo. Progress is saved in browser `localStorage`.

## Features

- iPhone-first responsive UI with safe-area bottom navigation
- Add to Home Screen support through PWA manifest and service worker
- House selector for switching one playthrough context at a time
- Team cards with original SVG portrait placeholders
- Class Tree accordion
- Chapter / Month Roadmap
- Daily / Weekly Routine checklist guidance
- Support / Romance notes with spoiler-safe toggle
- Searchable Gift, Tea Time, and Equipment guides
- Checklist progress with per-house localStorage
- Export / Import progress as JSON

## Development

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
  components/
  games/
    fire-emblem-three-houses/
      data.ts
  hooks/
  types.ts
public/
  assets/
    characters/
    items/
  manifest.webmanifest
  service-worker.js
```

Add a future game by creating another folder under `src/games/` and reusing the shared components.

## GitHub Pages

This project is ready for public GitHub Pages deployment through `.github/workflows/deploy.yml`.

For GitHub Free, use a public repository for Pages. Private repository Pages generally require a paid GitHub plan. If you want to keep the code private, use local preview or another hosting service that supports private source repositories on its free plan.

After pushing to GitHub:

1. Open the repository on GitHub.
2. Go to `Settings` -> `Pages`.
3. Set source to `GitHub Actions`.
4. Push to `main`; the workflow will publish `dist/`.

If an installed PWA still shows an older screen after a deploy, close the app and reopen it once. The service worker uses a versioned cache and network-first navigation, but mobile Safari can keep an already-open PWA view alive until the next launch.

## Asset Policy

The included character and item visuals are original SVG placeholders. Do not commit ripped screenshots, portraits, icons, or item art from the game. If you add personal images later, put them under `public/assets/characters/` or `public/assets/items/` and update `src/games/fire-emblem-three-houses/data.ts`.
