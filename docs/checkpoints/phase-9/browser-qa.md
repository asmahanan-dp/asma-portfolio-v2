# Browser evidence and limits

Native Chrome showed the original intro at startup and the portfolio mounted later. The hero displayed moving temporary footage (different frames across observations and a Pause film control), original photographic portrait, serif name and background type. Contact/closing credits were also visually observed once. No onComplete instrumentation or every-frame intro recording was performed; the locked code and hashes provide the intro preservation evidence.

Chrome's browser integration host was unavailable. Native control initially worked but repeatedly reported user activity or timed out, including a responsive-tool attempt. Firefox native control then worked well enough to capture the hero with actual responsive viewport sizes:

| CSS viewport | Saved page screenshot | PNG size at device pixel ratio 2 |
| --- | --- | --- |
| 390×844 | `hero-390x844.png` | 780×1688 |
| 768×1024 | `hero-768x1024.png` | 1536×2048 |
| 1024×768 | `hero-1024x768.png` | 2048×1536 |
| 1440×900 | `hero-1440x900.png` | 2880×1800 |
| 1920×1080 | `hero-1920x1080.png` | 3840×2160 |

The screenshots came from Firefox's “Take a screenshot of the viewport” control, then were copied from Downloads into this folder. They are actual rendered page captures, not synthetic mockups. Full native-window diagnostic captures are also retained. No exact-width screenshots were available at the earlier Phase 3–8 checkpoints; these final captures do not retroactively verify those earlier states.

Inspection: mobile recomposes the portrait and foreground name vertically; wider layouts put the photograph on the right. The film is clearly visible. Background lettering deliberately crops. Long hero copy/CTAs can extend below the first viewport; the page scrolls. The fixed navigation sits above the bottom edge. The current film contains a second figure; only the pending subject-free source will remove that duplication.

Final QA refinements: film captions were moved out from under the dark grading layer and given a solid dark backing; the mobile launcher was made compact to cover less copy; neighboring project controls have at least 44 px width; reduced-motion anchor navigation uses immediate Lenis movement and moves focus to its destination. The existing single Lenis instance is retained. A one-time, reduced-motion-safe portrait light sweep was also added using transform/opacity only; it has not been observed in a browser. The scene-label wrapping at 1024 px was tightened after capture. The hero captures include the caption stacking fix; the compact mobile launcher change was not recaptured after HMR, so the mobile screenshot shows its earlier larger label.

Before mid-scroll captures and interaction tests could complete, native access reported `noWindowsAvailable` after further user activity. Therefore the following remain UNVERIFIED in a browser: complete About/Projects/Skills/Personal/Contact layouts at all widths; project carousel playback/swipes; assistant focus trap/Escape/typewriter; clipboard fallback; reduced-motion/Save-Data emulation; hidden-tab pause; iOS Safari; loop seams; full AA audit; and actual network transfer totals. Static code checks, controller tests and native FFmpeg decoding are recorded separately and do not substitute for those checks. No final mid-scroll screenshot was captured.
