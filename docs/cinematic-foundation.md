> Historical Phase 2 checkpoint. The foundation was inactive at that checkpoint; Phases 3–9 now mount it. For the current site and asset commands see [README](../README.md) and [asset handoff](cinematic-assets.md). Statements below describe Phase 2 only.

# Phase 2 foundation — inactive pending Checkpoint 3

The existing portfolio is intentionally unchanged. None of the new components, registry, styles or derivatives is imported by its active entry. There is no `.portfolio--director` root in the rendered site. Do not expect new moving hero footage yet.

`@astrojs/check` is a development-only checker for Astro templates and TypeScript; it does not ship an extra visitor-facing feature. TypeScript was already installed. No other direct dependency, framework, server adapter, or AI call was introduced.

## What is prepared

- `CinematicVideo.tsx`: HTML video with a poster, reserved dimensions, MP4/WebM choice, intersection-based eligibility, pause/retry control, and explicit temporary-prototype caption. Reduced-motion, Save-Data, very small screens and known low-memory/low-CPU devices receive posters.
- `cinematicPlayback.ts`: one lazily created playback coordinator for future cinematic components, including hidden-tab/calm suspension and listener cleanup. Unit tests exercise exclusivity, rejected/pending play promises, retries, priority and cleanup.
- `useReducedMotion.ts`: live media-query subscription with conservative server rendering.
- `cinematicScenes.ts`: proposed six-scene ordering, existing AI Tools anchor alias and mounted-section filtering. It creates no second Lenis instance or scroll handler.
- `cinematicMedia.ts`: all current URLs point to real derivatives. The hero entry is clearly marked TODO/temporary. `asma-cinematic.mp4` is excluded.
- `CinematicAtmosphere.tsx` and `tokens.css`: optional static grain/vignette and scoped design tokens. All rules require `.portfolio--director`; there are no global or intro selectors.
- `public/media/cinematic/`: 12 silent video derivatives, six posters, and a SHA-256/size/command manifest. Originals remain unchanged.

Important integration boundary: the existing `useVideoPlayback` still owns the current project films. During the approved integration phase, migrate those elements to the shared coordinator rather than running both systems over the same elements. Phase 2 does not claim the new component is browser-verified or integrated with the legacy films. Do not mount new components in the live page before approval.

The existing Lenis instance and gate/hero hooks are untouched. The original portrait retains its photographic background. No automatic cutout was created. No section order, canvas rendering, assistant behavior, or visible navigation changed in this phase.

## Preview the unchanged site

```sh
cd /Users/asmahanan/asma-portfolio
npm run dev
```

Open the printed local URL, normally `http://localhost:4321/`. Let the original intro finish. Expect the same current static hero, sections, project films and guide. You should not see the new prototype label, scene ordering, new overlays, moving hero or chatbot redesign. The foundation is deliberately inactive.

## Assets still requested from Asma

1. `public/media/cinematic/incoming/hero-source.mp4`: final, subject-free landscape footage, preferably 1920×1080 or higher, 8–12 seconds, slow architectural/technical motion, blue/violet lighting. Include ownership or actual license/source details in `VIDEO_CREDITS.md` before activation. No figures, orbs, generic particle fields or unrelated characters. This is owner-sourced; nothing will be downloaded automatically.
2. `public/media/cinematic/asma-cutout.png`: the actual portrait with a real transparent background, around its original 1402 px height or higher if an authentic higher-resolution source exists. No generated identity or automatic cutout. The existing original stays untouched. A transparent WebP is also acceptable; update the manifest path during approved integration.

No additional project footage is required for the current plan. The four existing clips remain labelled promotional/concept films.

## Planned final-hero encoding commands — NOT run yet

After receiving the source, inspect its framing, loop seam and license first. The commands below assume a suitable 16:9 source. Center-cropping is only a starting point for review, not a guarantee the mobile composition will work.

```sh
cd /Users/asmahanan/asma-portfolio
export FFMPEG_PATH=/opt/anaconda3/lib/python3.14/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v9.0

"$FFMPEG_PATH" -i public/media/cinematic/incoming/hero-source.mp4 -t 10 -vf 'scale=1920:-2,fps=24' -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -an -movflags +faststart public/media/cinematic/hero-desktop.mp4
"$FFMPEG_PATH" -i public/media/cinematic/incoming/hero-source.mp4 -t 10 -vf 'scale=1920:-2,fps=24' -c:v libvpx-vp9 -crf 36 -b:v 0 -cpu-used 4 -row-mt 1 -pix_fmt yuv420p -an public/media/cinematic/hero-desktop.webm

"$FFMPEG_PATH" -i public/media/cinematic/incoming/hero-source.mp4 -t 10 -vf 'scale=-2:720,crop=404:720:(iw-404)/2:0,fps=24' -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -an -movflags +faststart public/media/cinematic/hero-mobile.mp4
"$FFMPEG_PATH" -i public/media/cinematic/incoming/hero-source.mp4 -t 10 -vf 'scale=-2:720,crop=404:720:(iw-404)/2:0,fps=24' -c:v libvpx-vp9 -crf 36 -b:v 0 -cpu-used 4 -row-mt 1 -pix_fmt yuv420p -an public/media/cinematic/hero-mobile.webm

"$FFMPEG_PATH" -ss 1 -i public/media/cinematic/hero-desktop.mp4 -frames:v 1 -c:v libwebp -quality 82 public/media/cinematic/hero-poster.webp
"$FFMPEG_PATH" -ss 1 -i public/media/cinematic/hero-mobile.mp4 -frames:v 1 -c:v libwebp -quality 82 public/media/cinematic/hero-mobile-poster.webp
```

No conversion of the supplied cutout is required to use a genuine PNG. If a lossless WebP delivery is useful and approved, this preserves transparency without creating or altering a cutout:

```sh
"$FFMPEG_PATH" -i public/media/cinematic/asma-cutout.png -frames:v 1 -c:v libwebp -lossless 1 public/media/cinematic/asma-cutout.webp
```

File-size targets remain targets, not guarantees: desktop MP4 ≤4 MB, desktop WebM ≤3 MB, mobile videos ≤1.5 MB each. Measure after encoding and adjust quality/framing only after review. Do not upscale a smaller source merely to claim 1080p.

## Known limits and later work

- Real browser autoplay, mobile decoding, visibility behavior and layout of the new component are unverified. Unit tests and successful FFmpeg decoding are not a substitute for browser checks. Activation must include browser QA in Phase 3.
- Foundation source is outside the live bundle; therefore the existing site remains static after the intro for now.
- Existing Vite option deprecations and the contact `document.execCommand` hint are baseline issues, not new foundation errors.
- Prototype files are not final assets. Check loop seams and text clarity visually before signoff.
- The locked intro retains its existing loading/audio behavior and media sizes. Prototype derivative sizes are not total-page transfer measurements.
- The production AI endpoint, adapter, provider and costs remain unapproved. Guided assistant work is deferred to Phase 8A.
