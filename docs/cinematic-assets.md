# Final asset handoff

Both requested files were checked during the run and remain absent. The visible hero film is labelled TEMPORARY; the portrait is an honest photograph with its original cream background. No automatic cutout, new footage, orb or stock download was generated. No additional project film is needed.

## Supply these two files

| Owner file | Exact destination from the project root | What to supply |
| --- | --- | --- |
| Final hero footage | `public/media/cinematic/incoming/hero-source.mp4` | Subject-free landscape environment, ideally 1920×1080 or higher, 8–12 seconds of slow camera/architectural motion, blue/violet light and readable negative space. No figure, orb, particle field, title text or unrelated character. Supply the actual ownership/license details in VIDEO_CREDITS.md. |
| Actual transparent portrait | `public/media/cinematic/asma-cutout.png` | Your actual portrait with genuine transparency, about 1402 px high or better if an authentic larger original exists. Prepare it yourself; the script never generates or cuts out a person. |

Create `incoming` if necessary, then copy your files there using Finder. Keep the existing originals. No Python or new package is needed. FFmpeg is installed as a native executable at the path below; its containing directory name does not mean Python is used.

## Inspect and adopt

After supplying the files, first inspect the footage and mobile crop visually. From Terminal:

```sh
cd /Users/asmahanan/asma-portfolio
export FFMPEG_PATH=/opt/anaconda3/lib/python3.14/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v9.0
node scripts/adopt-cinematic-assets.mjs --dry-run
```

Dry-run prints the exact native FFmpeg commands for the actual input dimensions; it does not encode or edit files. When the source is suitable:

```sh
node scripts/adopt-cinematic-assets.mjs
node scripts/verify-cinematic-foundation.mjs
npm run build
npx --no-install astro check
```

Only derivatives under `public/media/cinematic/`, their manifest, and the two alias lines in `cinematicMedia.ts` can change. The script processes up to 10 seconds, removes audio, makes MP4/WebM plus posters, verifies that the supplied PNG has transparent pixels, and changes the aliases only for assets actually present. It does not alter originals. Inspect loop seams and the crop after encoding; file presence and transparency alone cannot prove artistic quality or identity.

The one-line manual switches, after all referenced files are prepared, are:

```ts
export const HERO_MEDIA = FINAL_HERO;
export const PORTRAIT_MEDIA = CUTOUT_PORTRAIT;
```

Until then they deliberately point at `HERO_PROTOTYPE` and `ORIGINAL_PORTRAIT`. Only the hero uses the cutout alias; About, Personal and Contact keep their approved photographic crops.

## Encoding commands for a 1920×1080 source

The adoption script records these argument arrays in the manifest and uses a smaller desktop size when the supplied source is smaller. These six final-hero commands have NOT been run because the owner file is absent:

```sh
"$FFMPEG_PATH" -i public/media/cinematic/incoming/hero-source.mp4 -t 10 -vf 'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24' -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -an -movflags +faststart public/media/cinematic/hero-desktop.mp4
"$FFMPEG_PATH" -i public/media/cinematic/incoming/hero-source.mp4 -t 10 -vf 'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24' -c:v libvpx-vp9 -crf 36 -b:v 0 -cpu-used 4 -row-mt 1 -pix_fmt yuv420p -an public/media/cinematic/hero-desktop.webm
"$FFMPEG_PATH" -ss 1 -i public/media/cinematic/incoming/hero-source.mp4 -vf 'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080' -frames:v 1 -c:v libwebp -quality 82 public/media/cinematic/hero-poster.webp
"$FFMPEG_PATH" -i public/media/cinematic/incoming/hero-source.mp4 -t 10 -vf 'scale=404:720:force_original_aspect_ratio=increase,crop=404:720,fps=24' -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -an -movflags +faststart public/media/cinematic/hero-mobile.mp4
"$FFMPEG_PATH" -i public/media/cinematic/incoming/hero-source.mp4 -t 10 -vf 'scale=404:720:force_original_aspect_ratio=increase,crop=404:720,fps=24' -c:v libvpx-vp9 -crf 36 -b:v 0 -cpu-used 4 -row-mt 1 -pix_fmt yuv420p -an public/media/cinematic/hero-mobile.webm
"$FFMPEG_PATH" -ss 1 -i public/media/cinematic/incoming/hero-source.mp4 -vf 'scale=404:720:force_original_aspect_ratio=increase,crop=404:720' -frames:v 1 -c:v libwebp -quality 82 public/media/cinematic/hero-mobile-poster.webp
```

The PNG needs no encoding to be used. Size goals for final footage: desktop MP4 ≤4 MB, WebM ≤3 MB, mobile ≤1.5 MB each. These are targets, not measured results. Review quality and budgets after supplying the source. A creative environment without a subject will remove the current duplicated-figure composition; a cutout enables foreground portrait/background type overlap.
