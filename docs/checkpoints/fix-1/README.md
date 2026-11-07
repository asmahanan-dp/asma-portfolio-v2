# Fix 1 — verification

Branch `cinematic-redesign`, working tree from `0d7e3e9` with Fix 1 uncommitted. Verified on 2026-11-07.

**Result: PASS for build, type check, tests, locked files and static media audit.** No browser/visual verification was performed; see limits.

## What was checked

| Check | Command | Result |
| --- | --- | --- |
| Build | `npm run build` | PASS — 1 page built (`build.txt`) |
| Astro/TypeScript | `npx astro check` | PASS — 70 files, 0 errors/warnings/hints (`astro-check.txt`) |
| Test suite | `node --test scripts/*.test.mjs` | PASS — 21/21 (`tests.txt`) |
| Targeted lint | `npx eslint <changed files>` | PASS — no findings (`lint.txt`) |
| Foundation locks | `node scripts/verify-cinematic-foundation.mjs` | PASS — 12 locks, public assets, CSS scoping, 19 derivatives (`locked.txt`) |
| Fix 1 locks | SHA-256 of `locked-before.json` entries | PASS — all 12 unchanged (`locked.txt`) |
| Media audit | source + production `dist/` scan | PASS — no portfolio intro refs (`media-audit.txt`) |

## Correction confirmed

- `HERO_MEDIA` is now `null`; Hero and Contact render `ArchitecturalAtmosphere` until independent footage exists.
- `HERO_PROTOTYPE`, intro-sourced posters and the `temporary-prototype` status were removed.
- About and Personal no longer render a portrait or a film passage.
- Skills plates use independent `PROJECT_FILMS` posters.
- Hero and Contact retain the original portrait.
- `FINAL_HERO` and `CinematicVideo` remain wired for the pending owner footage.
- The locked intro sources, audio and cleanup code were not modified.

## Changes made during verification

`scripts/check-portfolio-media.test.mjs` — the positive assertion `/projects\/redeyes/` was brittle: the unminified bundle keeps the template literal `${BASE}/projects/${film.id}-poster.webp`, so the id is never contiguous with the prefix. Replaced it with `/\/projects\//` plus `/redeyes/`; the test now checks the same requirement without depending on minification. The intro-media negative assertion is unchanged.

## Limits

- No Playwright/Puppeteer is installed. The CSS architecture atmosphere, section layouts and runtime pause/cleanup behaviour were not observed in a browser.
- Intro timer/audio cleanup is verified by source assertions only, not runtime instrumentation.
- `npx eslint .` still reports one pre-existing error in the unused `src/components/portfolio/RealmAmbience.tsx:47` (`no-useless-assignment`). That file is unmodified from the baseline and not mounted, so it was left untouched; targeted lint of every changed file passes.

## Files pending commit

See `changed.txt`.
