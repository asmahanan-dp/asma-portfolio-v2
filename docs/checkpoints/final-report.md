# Cinematic redesign handoff — Phases 3–9

Implemented on `cinematic-redesign` using the existing Astro, React, TypeScript, GSAP and Lenis setup. The twelve locked files, original assets and existing content data are unchanged from the approved Phase 2.5 baseline. No dependencies were installed, no Python was used, no AI API call was made, and nothing was deployed.

The result is a functioning code implementation with partial browser verification, not a claim of complete visual signoff. Final subject-free footage and a true portrait cutout remain outstanding. All current film labels disclose the prototype status.

## 1. Built per section

| Scene | Implementation |
| --- | --- |
| Opening | Visible moving HTML video, CSS blue/violet grade, oversized background name, foreground serif name, actual framed portrait, real role/statement, working anchor CTAs; post-intro entrance begins immediately. Desktop brief pin/parallax, mobile stacked composition. |
| About | Asymmetric photographic crop and film study, complete existing biography, large philosophy quote, actual education/location, interests and three pillars. |
| Projects | Four existing promotional/concept films in one focused carousel with neighboring posters, arrows, index buttons, keyboard and horizontal pointer-swipe handling. A transform-based curtain wipe keeps motion on the film surface. No unsupported role/tech tags or links. |
| Skills / AI Tools | Four oversized interactive discipline selectors; all 49 existing skills preserved. Still plates change with the selected discipline. All 35 original tools and purposes remain in clear expandable groups. Existing floating/canvas files stay on disk but are not rendered. |
| Personal | Quieter warm-neutral portrait scene, separate 900×900 crop of the actual photo, real location/philosophy/interests. Optional additional creative-film passage was not added because it would repeat the same prototype unnecessarily. |
| Contact / Credits | Existing editorial headline, returning differently framed footage, photographic portrait, real mail/GitHub/phone actions, modern clipboard with visible/manual-selection fallback, live feedback and closing credits. No invented form service or resume. |
| Navigation | Six numbered scenes/progress, film pause control and skip-to-content link, using the existing single Lenis instance. AI Tools retains its own anchor. |
| Guided assistant | Published-fact knowledge, intent matching, short project follow-up context, chips, text input, allowlisted navigation, reduced-motion-safe greeting/launcher, dialog focus handling and clearly labelled local replies. |
| Inactive AI starter | Replaceable fetch provider, bounded validation/history/output, grounded prompt, timeout, development-only limiter, isolated route, two OFF switches, guided fallback and activation instructions. Production limiter intentionally denies until host controls are wired. |

The old particle/canvas/warp/orb renderers and gates are not mounted in the new page. Their files were retained. The prototype film itself contains light motes and a figure; no procedural particles were added. Final subject-free footage is needed for the intended single-portrait composition.

## 2. Changed files

[Complete file inventory with one-line purposes](files-changed.md). That inventory is relative to `17f56cd`, including checkpoint artifacts. No existing file was deleted. Package files and Astro configuration are unchanged.

## 3. Intro preservation proof

`node scripts/verify-cinematic-foundation.mjs` passes all twelve SHA-256 comparisons against [the accepted record](locked-current.json), including amended entry.css. It also runs an empty Git diff against `17f56cd` for those exact paths, verifies original public assets, new CSS scoping, derivative hashes and continued Skip Opening removal. Raw output: [locked.txt](phase-9/locked.txt). No checksum baseline was silently changed.

The amended entry.css hash remains `91f49348dd5b6a12eae3e44af6ea38c28392745f0110eff0e014db670300b107`. Intro typography/video/audio/timeline/onComplete code remain byte-identical. Only the unlocked post-intro opening hook changed to remove gate dead time. Browser observations showed intro startup and the portfolio later; the callback was not instrumented and every intro frame was not recorded.

## 4. Real validation

| Command/check | Actual result |
| --- | --- |
| `npm run build` | Exit 0; static build completed, one page. [Output](phase-9/build.txt) |
| `npx --no-install astro check` | Exit 0; 68 files, 0 errors, 0 warnings, 0 hints. [Output](phase-9/astro-check.txt) |
| `tsc --noEmit` with root, app and node configs | All exit 0, no diagnostics. [root](phase-9/tsc-root.txt), [app](phase-9/tsc-app.txt), [node](phase-9/tsc-node.txt) |
| Playback + guided + inactive-server tests | 17 passed, 0 failed. No real provider calls; injected local stub only. [Output](phase-9/tests.txt) |
| Targeted ESLint on 24 changed TS/TSX files | Exit 0, no warnings/errors. Exact file arguments in [lint.txt](phase-9/lint.txt) |
| Foundation/locks/originals/CSS/hash verification | PASS. [Output](phase-9/locked.txt) |
| Native FFmpeg decode | All 12 prepared MP4/WebM files exit 0, no decode errors. [Output](phase-9/media-decode.txt) |
| Static accessibility checks | Seven section IDs, one portfolio h1, dialog/live-region presence and six token contrast pairs pass. [Output](phase-9/accessibility.txt) |

Pre-existing Vite/React-plugin option deprecation warnings remain (`esbuild`, `optimizeDeps.esbuildOptions`). No dependency/config changes were made to suppress them. The previous Contact `execCommand` deprecation was removed through the approved contact rewrite. Temporary React event-type hints introduced during 8A were fixed before its final checkpoint. There are no unresolved new TypeScript/lint/build diagnostics.

## 5. Performance and browser evidence

These are file sizes in decimal MB, **not measured page transfers**:

| Item | Bytes / size |
| --- | --- |
| Locked intro’s two videos + audio | 19,440,426 bytes / 19.44 MB, unchanged and separate |
| Temporary desktop hero | MP4 907,548 bytes; WebM 1,014,112 bytes |
| Temporary mobile hero | MP4 283,954 bytes; WebM 318,959 bytes |
| All 19 cinematic derivative files, counting both codecs | 8,197,982 bytes / 8.20 MB |
| Original portrait | 62,133 bytes |
| All four compiled JS/CSS files, including existing intro code/styles | About 0.54 MB raw / 0.16 MB gzip; see machine report for final exact sizes |

[Performance JSON](phase-9/performance.json) lists every derivative and bundle. Browsers select one codec, and below-fold films are lazy; adding all files is not a page-load estimate. The 6 MB mobile/15 MB desktop transfer targets are not browser-verified. The unchanged intro alone is above those post-intro targets and is reported separately.

Video sources are attached only when the active film is at least 25% visible. The shared controller selects one main film, pauses other/out-of-view/hidden-tab films, handles stale play promises and errors, and releases listeners. Posters reserve space. Reduced motion, Save-Data, very small screens and known weak hardware default to posters with an explicit visitor play option. Muted/playsInline supports mobile browser rules, but iOS Safari was not tested. ScrollTrigger refreshes after fonts/images and cleans up on unmount. The single Lenis instance now also honors preference changes and immediate reduced-motion anchor movement.

Actual hero captures at all five requested widths are in [Phase 9](phase-9/browser-qa.md). These are Firefox responsive screenshots at DPR 2, not mockups. Chrome also showed the moving hero and closing credits. Earlier phases lack screenshots because browser control failed. Final mid-scroll captures, full interaction/accessibility testing and network measurement could not be completed after native access became unavailable. The mobile capture precedes the final compact-launcher refinement; do not treat it as a screenshot of that last CSS adjustment.

## 6. Reference comparison

Based on nine frames extracted from the actual 53.19-second owner video, [observations](reference-match-sheet.md) and the captured hero. “Partly matches (code)” means the requested structure is implemented but the final rendered scene has not been fully reviewed in a browser. These are design judgments, not pixel-match scores.

| Section | Background | Lighting | Typography | Portrait layering | Motion |
| --- | --- | --- | --- | --- | --- |
| Hero | Partly matches: cinematic environment, different prototype subject/architecture | Partly matches: visible cool light, final blue/violet source pending | Matches the oversized sans / foreground serif / mono hierarchy | Does not match yet: honest framed photo; cutout still pending | Partly matches: real moving film verified, exact camera/scroll feel not fully verified |
| About | Partly matches (code): asymmetric spread and differently framed plate | Partly matches (code): restrained cool contrast | Partly matches (code): large quote, readable editorial copy | Partly matches (code): tighter photographic crop, no fabricated cutout | Partly matches (code): grouped reveals and moving plate; browser interaction pending |
| Projects | Partly matches (code): active center film, dim neighboring posters | Partly matches (code): consistent cool surround; each real clip keeps its identity | Partly matches (code): serif title and mono index | Not applicable: project films, no portrait needed | Partly matches (code): restrained surface wipe/scale; input/playback browser tests pending |
| Toolkit / AI tools | Partly matches (code): large discipline words, approved still plates | Partly matches (code): one accent and dim/bright hierarchy | Partly matches (code): oversized selectable disciplines, factual tool groups | Not applicable | Partly matches (code): deliberate fades; no constellation or floating dots |
| Personal | Partly matches (code): quiet centered photo scene | Partly matches (code): warmer neutral treatment | Partly matches (code): restrained serif/mono annotations | Partly matches (code): alternate actual photo crop | Partly matches (code): intentionally quieter; no repeated optional film |
| Contact / Credits | Partly matches: returning film and observed closing credits | Partly matches: darker reading layer, detailed final review pending | Partly matches (code): giant editorial invitation / film credits | Partly matches (code): photographic portrait and annotations | Partly matches (code): reveals/returning film; no form service is invented |

The reference’s original rendering technology cannot be inferred from a filmed screen. Its particle/ring motifs are intentionally excluded per the owner’s rules. The project wipe uses a scale-based curtain instead of animated clip-path so new animation remains transform/opacity-only.

## 7. Missing assets and information

Still absent at final check:

- `public/media/cinematic/incoming/hero-source.mp4`
- `public/media/cinematic/asma-cutout.png`

[Exact owner instructions, six FFmpeg commands and the adoption script](../cinematic-assets.md). The script uses installed native FFmpeg only, writes derivatives beneath the approved folder, updates hashes and one-line aliases, and never makes a cutout. Final encoding has not been run without the source. No additional project footage is required.

Unavailable facts were omitted: institution, graduation year/date, employment, awards/achievements, project-specific live/repository links, individual project role/technology lists, resume, pricing and extra personal hobbies. The guided assistant explicitly says when details are unpublished. Existing source content and all four project records remain intact.

## 8. Known limits

This remains a prototype visual composition until the final footage and cutout arrive. The moving prototype figure duplicates the portrait; it is labelled and not represented as documentary footage. CSS can grade the available film but cannot supply the reference’s exact environment. Photographic backgrounds remain visible by design.

Browser evidence is limited as described above. Full keyboard use, carousel swipe behavior, clipboard fallback, reduced motion/Save-Data, hidden-tab pause and full-scene contrast/overflow still need browser review. Token contrast passes do not prove AA over every video frame. Real AI accuracy, latency, safety and costs are untested because it is disabled. No claim is made that provider prompt instructions alone guarantee factual replies or injection resistance.

## 9. Run, preview and deploy later

```sh
cd /Users/asmahanan/asma-portfolio
npm run dev
```

Open Astro’s printed URL (normally http://localhost:4321/). Wait for the locked intro; then view the cinematic sections. For a production-like local preview use `npm run build` followed by `npm run preview -- --host 127.0.0.1 --port 4322`, then http://127.0.0.1:4322/.

For static hosting later: build `dist/`, choose an HTTPS static host with video MIME/range support and caching, and review its preview before publication. Nothing was deployed. No server adapter is needed for the guided-only static site.

## 10. Activate real AI later

Follow [ACTIVATE.md](../chatbot/ACTIVATE.md). In order: choose host/provider; approve and install the matching adapter (Vercel is a documented option); copy the isolated route and fix its two imports; add a private server key/endpoint/model; set provider spending controls; replace the fail-closed production limiter with shared host controls; test facts/unknowns/injection/limits/errors on a private preview; enable the public boolean and rebuild last. Never expose a key with `PUBLIC_`. Until then the client stays local and guided, makes no probes/calls, and requires no paid service.

## 11. Phase commits and reversible review

| Phase | Commit |
| --- | --- |
| 3 theme / hero / Step 0 | `1f4f492` |
| 4 About | `2a5c0b0` |
| 5 projects | `ad46554` |
| 6 toolkit | `76a3f91` |
| 7 Personal / Contact / navigation | `bdfa774` |
| 8A guided assistant | `2d83d90` |
| 8B inactive server starter | `fb0ae28` |
| 9 QA / accessibility refinements / handoff | Final commit titled “Phase 9: verify locked intro, capture responsive hero and document handoff”; use `git log -1 --oneline` for its hash. |

Review a single phase with `git show HASH`. Undo with `git revert HASH`, which creates an undo commit. Later changes depend on earlier phases, so resolve conflicts carefully, rebuild/check/verify locks afterward, and avoid force push or destructive reset. To undo the entire run, revert phases in reverse order on a review branch. Existing baseline tag and external ZIP remain available; no reset or restore was performed.
