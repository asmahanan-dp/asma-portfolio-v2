# ASMA HANAN — The Director’s Cut

Existing Astro + React + TypeScript portfolio with GSAP, one Lenis instance, HTML video scenes and a local guided assistant. The owner’s intro and Phase 1/2.5 changes are locked. No Python, additional dependency, server adapter or AI service was introduced in Phases 3–9.

## Run locally

```sh
cd /Users/asmahanan/asma-portfolio
npm run dev
```

Open the URL printed by Astro, normally **http://localhost:4321/**. If that port is in use, Astro prints the next available port. Let the existing intro finish (about 27 seconds plus media readiness); there are no Skip Opening buttons. Reduced-motion visitors follow the existing direct-to-portfolio behavior.

After the intro expect moving temporary footage, large background name, serif foreground title and the actual photographic portrait. Scroll through About, four promotional/concept project films, the discipline explorer, all 35 AI tools, Personal, Contact and closing credits. Scene numbers and links use the existing Lenis instance. Film pause controls are separate from the locked intro. The assistant is labelled GUIDED MODE and works locally without a key.

The film is deliberately labelled TEMPORARY: the final subject-free environment and transparent portrait have not been supplied. The current walking figure is creative prototype footage, not documentary footage of Asma. There are no new orbs, generated particles, floating skill canvases or unrelated characters rendered.

Production preview:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4322
```

Then visit **http://127.0.0.1:4322/**. The site remains a static build; no AI endpoint exists in this preview.

## Verify

```sh
npm run build
npx --no-install astro check
npx --no-install tsc --noEmit -p tsconfig.json
npx --no-install tsc --noEmit -p tsconfig.app.json
npx --no-install tsc --noEmit -p tsconfig.node.json
node --test scripts/check-cinematic-playback.test.mjs scripts/check-guided-assistant.test.mjs scripts/check-assistant-server.test.mjs
node scripts/check-cinematic-accessibility.mjs
node scripts/verify-cinematic-foundation.mjs
```

`@astrojs/check` checks Astro templates and TypeScript for mistakes during development; it does not add a visitor-facing feature. It was already installed during the approved foundation phase. `scripts/checkpoint-phase.mjs 9` saves build/check/lock outputs. `scripts/report-cinematic-performance.mjs` measures built file sizes, not browser transfers.

## Project guide

- `src/Portfolio.tsx`: post-intro composition. The existing RealmExperience hand-off is unchanged.
- `src/components/portfolio/`: scene components, film player, carousel, discipline explorer, assistant and navigation.
- `src/styles/cinematic/` and `src/cinema-hero.css`: styles scoped under `.portfolio--director`; locked global styles stay untouched.
- `src/lib/cinematicPlayback.ts`: one visible film at a time; tab visibility, errors, pause, retry and cleanup.
- `src/data/cinematicMedia.ts`: labelled prototype, four prepared films and one-line final asset swaps.
- `src/data/assistant-knowledge.ts`: existing published facts only; unknown personal/project details are TODOs.
- `src/lib/server/`: inactive provider/limits starter, excluded from the browser graph.
- `docs/chatbot/ready-to-activate/chat.ts`: inactive route outside `src/pages`; it does not run or cost money.

## Handoff documents

- [Final report and reference comparison](docs/checkpoints/final-report.md)
- [Changed files, one-line purposes](docs/checkpoints/files-changed.md)
- [Actual reference observations](docs/checkpoints/reference-match-sheet.md)
- [Final asset instructions and FFmpeg commands](docs/cinematic-assets.md)
- [AI activation steps](docs/chatbot/ACTIVATE.md)
- [Media provenance](VIDEO_CREDITS.md)
- [Accepted locked-file hashes](docs/checkpoints/locked-current.json)
- [Validation evidence and responsive hero captures](docs/checkpoints/phase-9/)

## Later deployment

For the current guided-only site, choose a static host, build with `npm run build`, and publish `dist/` with HTTPS, correct video MIME types, byte-range support and caching. No adapter is needed for static output. No deployment was performed here. Hosting selection, account permissions and final publication remain your decision.

For real AI later, follow [ACTIVATE.md](docs/chatbot/ACTIVATE.md): select host/provider, approve the matching adapter, copy the isolated route, add private server environment values, wire a shared production rate limit, set provider spending controls, test on a private preview, and enable the public client flag last. Both switches are currently false. No credentials or real AI calls were used.

## Restore a phase

Use `git log --oneline` to find a phase, then `git show COMMIT` to review it. `git revert COMMIT` makes a new undo commit; do not use `reset --hard` or force push. Later phases depend on earlier ones, so an isolated earlier-phase revert may need conflict resolution. Rebuild, check types and verify locked hashes after reverting. See the final report for phase commit IDs.

The original baseline is tagged `pre-redesign-backup`. The external ZIP is `/Users/asmahanan/asma-portfolio-checkpoints/asma-portfolio-pre-foundation-20261107.zip`. Never overwrite current work with that archive without first making another backup.
