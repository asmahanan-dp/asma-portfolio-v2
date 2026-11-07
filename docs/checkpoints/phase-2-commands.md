# Phase 2 command record

All commands ran from `/Users/asmahanan/asma-portfolio` unless stated otherwise. No Python was used. Read-only inspection commands are omitted; the checkpoint/archive, install, media, and validation commands are recorded below.

## Safety archive (before source edits)

```sh
mkdir -p /private/tmp/asma-phase2-foundation /private/tmp/asma-portfolio-checkpoints
/usr/bin/zip -rq /private/tmp/asma-portfolio-checkpoints/asma-portfolio-pre-foundation-20261107.zip . -x 'node_modules/*' 'dist/*' 'dist-ssr/*' '.astro/*' '.git/*' 'backups/*' '*.DS_Store' '*.tsbuildinfo'
/usr/bin/unzip -tq /private/tmp/asma-portfolio-checkpoints/asma-portfolio-pre-foundation-20261107.zip
mkdir -p /Users/asmahanan/asma-portfolio-checkpoints
cp -n /private/tmp/asma-portfolio-checkpoints/asma-portfolio-pre-foundation-20261107.zip /Users/asmahanan/asma-portfolio-checkpoints/asma-portfolio-pre-foundation-20261107.zip
unzip -tq /Users/asmahanan/asma-portfolio-checkpoints/asma-portfolio-pre-foundation-20261107.zip
```

The permanent ZIP is outside the project. Dependencies, build/cache output, and earlier backup archives are excluded; source, configuration, lockfile, and original assets are included. All 12 locked SHA-256 values were recorded before edits, then copied to `phase-2-locked-before.json`.

## Git checkpoint

The existing `.gitignore` was extended before the baseline commit to ignore `.astro/`, `.env`, `.env.*` (except `.env.example`), TypeScript build info, and old backups, alongside existing `node_modules`/`dist` rules.

```sh
git init -b main
git add .
git -c user.name='Codex' -c user.email='codex@localhost' commit -m 'Baseline existing portfolio before cinematic foundation'
git tag pre-redesign-backup
git switch -c cinematic-redesign
```

The first sandboxed Git attempt was denied filesystem access before repository creation. The approved retry succeeded. The baseline commit is `71f38f3`. Commit-specific Codex author settings did not modify global Git identity settings.

## Approved checker install

```sh
npm install --save-dev @astrojs/check --ignore-scripts --no-audit --no-fund --cache /private/tmp/asma-portfolio-npm-cache
```

The first attempt could not resolve the package registry within the network sandbox. The same command succeeded with approved network access. It added `@astrojs/check` 0.9.12 as the only new direct devDependency, plus its required transitive dependencies. Existing installed package versions were unchanged. TypeScript was already present. No adapter or AI provider SDK was installed.

## Derivatives

```sh
FFMPEG_PATH=/opt/anaconda3/lib/python3.14/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v9.0 node scripts/prepare-cinematic-media.mjs
```

This invokes a native FFmpeg executable; it does not run Python despite the binary's installation directory. Every individual FFmpeg invocation, including exact argument arrays, is recorded in `public/media/cinematic/manifest.json`. Only `public/media/cinematic/` receives derivative files.

## Validation

```sh
npm run build
npx --no-install astro check
npx --no-install tsc --noEmit -p tsconfig.app.json
npx --no-install tsc --noEmit -p tsconfig.node.json
npx --no-install tsc --noEmit -p tsconfig.json
node --experimental-strip-types --test scripts/check-cinematic-playback.test.mjs
node scripts/verify-cinematic-foundation.mjs
npx --no-install eslint src/components/portfolio/CinematicVideo.tsx src/components/portfolio/CinematicAtmosphere.tsx src/hooks/useReducedMotion.ts src/lib/cinematicPlayback.ts src/data/cinematicMedia.ts src/data/cinematicScenes.ts
```

A clean baseline was also extracted outside the project using:

```sh
mkdir -p /private/tmp/asma-phase2-foundation/baseline
git archive pre-redesign-backup | tar -x -C /private/tmp/asma-phase2-foundation/baseline
ln -s /Users/asmahanan/asma-portfolio/node_modules /private/tmp/asma-phase2-foundation/baseline/node_modules
```

`npm run build` and `npx --no-install astro check` were run in that baseline directory. The resulting JS/CSS artifacts matched the current build byte-for-byte; HTML matched after normalizing the checkout-specific Astro island instance ID. All 12 encoded videos were fully decoded by FFmpeg to a null sink and checked for absence of audio streams.

## End-of-phase checkpoint

```sh
git add package.json package-lock.json src/components/portfolio/CinematicVideo.tsx src/components/portfolio/CinematicAtmosphere.tsx src/hooks/useReducedMotion.ts src/lib/cinematicPlayback.ts src/data/cinematicMedia.ts src/data/cinematicScenes.ts src/styles/cinematic/tokens.css scripts/prepare-cinematic-media.mjs scripts/check-cinematic-playback.test.mjs scripts/verify-cinematic-foundation.mjs public/media/cinematic VIDEO_CREDITS.md docs
git -c user.name='Codex' -c user.email='codex@localhost' commit -m 'Add inactive cinematic foundation and prototype media derivatives'
```
