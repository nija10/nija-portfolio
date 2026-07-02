# Nija Kharangar — Portfolio

Single-page personal portfolio. Cybersecurity-first identity, expressed through refined design execution. Built with React 18 + TypeScript, Vite, Tailwind, Framer Motion, and a `@react-three/fiber` particle-grid background (with a pure-CSS fallback).

## Run it

```bash
npm install
npm run dev        # local dev server (http://localhost:5173)
npm run build      # type-check + production build → dist/
npm run preview    # preview the production build
```

## Where to edit things

- **All copy** lives in [`src/data/content.ts`](src/data/content.ts). Change text, projects, skills, links, and terminal responses there — no component edits needed. Lines marked `// PLACEHOLDER:` are draft copy to review.
- **Design tokens** (colors, fonts, shadows) are in [`tailwind.config.js`](tailwind.config.js).
- **Global styles / fonts / cursor / scrollbar** are in [`src/styles/globals.css`](src/styles/globals.css).

## Dropping in illustrations & project images

Search the codebase for `ILLUSTRATION` / `IMAGE` comments — each marks an exact slot:

- **Hero accent** — `src/components/sections/Hero.tsx` (subtle, bottom-right).
- **About image (~400×400)** — `src/components/sections/About.tsx`. Replace the scan-frame placeholder with a transparent PNG.
- **Project thumbnails (16:9)** — add images to `public/projects/` and set the `image` field on the relevant project in `content.ts`.

Until real assets exist, every slot shows a corner-bracket "scan frame" placeholder.

### Animated design previews (video)

Design cards (variant B) can play a **looping preview clip** — it shows the still
image (`image`) as a poster at rest, then plays on hover (desktop) or when
scrolled into view (mobile). To add one:

1. Export the recorded slideshow as **MP4 (H.264)**, ideally 16:9 and ≤ ~2 MB.
   Optionally also export **WebM** for smaller size. Keep it short + seamless.
   A quick compress with ffmpeg:
   ```bash
   ffmpeg -i raw.mov -vf scale=1280:-2 -c:v libx264 -crf 26 -an -movflags +faststart shopping.mp4
   ffmpeg -i raw.mov -vf scale=1280:-2 -c:v libvpx-vp9 -crf 34 -b:v 0 -an shopping.webm
   ```
2. Drop the file(s) in `public/illustrations/`.
3. In `content.ts`, set `video` (and optionally `videoWebm`) on that project.
   The existing `image` stays as the poster.

## Structure

```
src/
├── components/
│   ├── layout/       Nav, Footer
│   ├── sections/     Hero, About, Projects, Skills, Contact
│   ├── ui/           ProjectCard, SkillPill, Terminal, Cursor, BootSequence,
│   │                 DecipherText, GlitchText, Scanlines, SectionHeader
│   └── background/   ParticleGrid (WebGL + CSS fallback)
├── data/content.ts   all copy (typed)
├── hooks/            useReducedMotion, useIsTouch
├── lib/              motion variants, scroll helper
└── styles/globals.css
```

## Notes

- **Accessibility:** all non-essential motion respects `prefers-reduced-motion`. The custom cursor is disabled on touch devices.
- **Performance:** Three.js is lazy-loaded and code-split, so the initial bundle stays small and the CSS fallback renders instantly.
- The boot sequence plays once per browser session (tracked via `sessionStorage`); the `[skip]` link bypasses it.
- The bottom-right terminal is a secondary easter egg — try `help`, `whoami`, `projects`.
