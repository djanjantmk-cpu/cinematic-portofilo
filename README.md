# ANJAN VFX / GFX — cinematic portfolio

A no-build, responsive creative portfolio for Anjan Kumar. It uses the repository's existing static-site architecture and locally supplied artwork, typefaces, and WebGL utilities; the original scene modules and assets remain in the repository.

## Run locally

Serve the repository root with any static HTTP server. For example:

```bash
python tools/serve.py 5173
```

Then open `http://localhost:5173`. There is no package manager or compilation step.

## Experience

- Cinematic typographic opening with a custom procedural WebGL atmosphere and CSS depth treatment.
- Eight service descriptions with distinct existing portfolio visuals.
- Twelve original project artwork cards, keyboard-accessible previews, pointer tilt, and lazy image loading.
- Interactive 2021–2026 creative-chapter timeline with keyboard navigation and a mechanical clock motif.
- Founder introduction, an honest empty state for testimonials, and direct WhatsApp, Instagram, and email links.
- Optional synthesized sound that starts only after an explicit click; preference is kept for the current browser session.
- Responsive mobile navigation, reduced-motion support, visible keyboard focus, and paused WebGL rendering while the tab is hidden.

## Content notes

The existing repository includes portfolio artwork and cinematic WebGL experiments but no verified Anjan Kumar portrait, approved client testimonials, or per-year milestone records. The founder section therefore uses an original abstract monogram rather than attributing another person's face to Anjan; the review area remains empty rather than inventing endorsements. The timeline is presented as creative chapters, not dated client or award claims. Replace or extend the `chapters`, `projects`, and `services` data in `src/portfolio.js` as verified materials become available.

The site continues to use the existing `public/projects/`, `public/fonts/`, and `public/tex/` files. The previous cinematic implementation remains available in its original `src/scene*`, `src/gl/`, and `src/styles/` modules; the new entry point is `src/portfolio.js`.
