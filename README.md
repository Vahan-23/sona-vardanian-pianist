# Sona Vardanian — Pianist

A one-page portfolio for Sona Vardanian, a classically trained pianist based in Abu Dhabi. The page is built like a hotel suite: ivory paper, a concert-hall dark, her crimson, and a spare gold line. Photography leads. A two-octave keyboard can be played in the browser. Engagements read as piano keys. Booking opens WhatsApp or email — there is no server.

## Stack

- Vite, React, and TypeScript
- Tailwind CSS
- Framer Motion for reveals, counters, and a light parallax
- Lenis for smooth scrolling
- Web Audio for the piano (no audio files)
- Cormorant Garamond, Pinyon Script, and Inter, self-hosted with `font-display: swap` so the page does not wait on a third-party font host

Photographs are encoded to AVIF, WebP, and JPEG with responsive widths before the dev server or production build starts.

## Run locally

```bash
npm i
npm run dev
```

The dev server uses the GitHub Pages base path, so open `http://localhost:5173/sona-vardanian-pianist/`.

`npm run build` typechecks, optimizes images, and writes `dist/`. `npm run preview` serves that build.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages with the official Pages actions.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The live URL is [vahan-23.github.io/sona-vardanian-pianist](https://vahan-23.github.io/sona-vardanian-pianist/). Vite’s `base` is `/sona-vardanian-pianist/`, which matches that project site.

## Editing the words

All visible copy, venues, repertoire, and contact details live in `src/data/content.ts`. Source portraits live in `src/assets/photos/`. `npm run images` rebuilds the responsive files in `public/media/` and the social card at `public/og.jpg`.
