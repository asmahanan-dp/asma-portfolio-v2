# ASMA HANAN — Cinematic Portfolio

Vite + React 19 + TypeScript portfolio with GSAP, one shared Lenis scroll and a
local portfolio assistant. The original cinematic intro is byte-for-byte
untouched. No dependency was added for the cinematic upgrade.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local URL (normally **http://localhost:5173/**). The intro runs
for about 27 seconds and has no skip button. When it finishes, the portfolio
mounts once and does not replay the intro.

Production build and preview:

```sh
npm run build
npm run preview
```

## Sections

The post-intro page runs in this order:

1. **Home** — the existing portrait scene and marquee, with a bottom seam into About.
2. **About / THE MIND** — profile copy, facts and the atmosphere film.
3. **Skills / THE CRAFT** — four groups built only from the existing skill data.
4. **AI Tools / THE LAB** — all 35 existing tools, grouped by capability.
5. **Projects / THE GALLERY** — four project films on a selectable stage.
6. **Contact / THE FINALE** — real phone, email and GitHub links, a clearly
   labelled LinkedIn placeholder, and an appointment CTA.

### Media map

Atmosphere: `global-background.mp4`, ` about-brain.mp4`,
` skills-showcase.mp4`, ` ai-tools-showcase.mp4`, `contact-cinematic.mp4`.
(The three atmosphere files with a leading space are requested URL-encoded.)

Projects: `redeyes-menspot.mp4`, `aether.mp4`, `domainhostly.mp4`,
`sentriva-fieldguard.mp4`.

`src/lib/videoEngine.ts` attaches sources lazily near the viewport, starts at
the `#t=0.1` first frame, plays only when at least 35% visible, caps playback at
two videos, pauses hidden tabs, respects reduced motion and Save-Data, and hides
failed videos with a `console.warn`. Files were not re-encoded or renamed.

## Contact details

Phone, email and GitHub are restored from the project's earlier content file.
LinkedIn was never supplied, so the UI and assistant label
`https://www.linkedin.com/in/your-profile` as a placeholder. Replace it in
`src/data/portfolioData.ts` rather than inventing a profile.

## ASMA AI

The assistant is a 64px inline-SVG robot that lazy-loads its panel only after
the first open. Answers are local and data-backed by default, including the
contact links, skills, tools and projects in `src/data/portfolioData.ts`.

Optional remote endpoints are documented in `.env.example`:

```sh
PUBLIC_ASSISTANT_ENDPOINT=
PUBLIC_APPOINTMENT_ENDPOINT=
```

Both are empty by default. With no appointment endpoint, the seven-step request
flow prepares a `mailto:` draft that the visitor must send; nothing is booked
automatically. A response can be shown as **Confirmed** only when a real
endpoint returns JSON `{ "status": "confirmed" }`. Requests are limited to one
per 60 seconds in the browser and the form includes an off-screen honeypot.

`vite.config.ts` exposes both `VITE_` and `PUBLIC_` environment prefixes. Never
put a secret behind `PUBLIC_`; anything with that prefix is shipped to the
browser.

## Verify

```sh
npm run lint
npm run build
npx tsc -b
```

The cinematic upgrade was checked in WebKit at 1440px, 768px and 390px,
including intro hand-off, section order, navigation, lazy media and the two-video
cap, contact links, assistant chat, appointment validation and mailto fallback,
reduced motion, Save-Data and hidden-tab pause. The intro files remain unchanged
against baseline commit `2e8bdd5`.

## Notes

- No backend, analytics, deployment or AI provider was added.
- Historical Astro handoff documents remain under `docs/checkpoints/`; they
  describe an earlier branch and are not the instructions for this Vite app.
- Media provenance is recorded in [VIDEO_CREDITS.md](VIDEO_CREDITS.md).
