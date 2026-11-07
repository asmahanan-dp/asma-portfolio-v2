# Fix 1 — inspection before implementation

Starting branch `cinematic-redesign`, commit `0d7e3e9`, clean tree. All twelve locked files matched the approved hashes before implementation. Both owner assets are absent.

## Intro sources and cleanup

The six original video files under public/videos are asma-cinematic.mp4, asma-walk.mp4, redeyes-menspot.mp4, aether.mp4, domainhostly.mp4 and sentriva-fieldguard.mp4. The first two ARE the intro videos: CinematicIntro.tsx lines 437–456 references them. The intro audio is public/audio/eternal-realm.mp3 (line 426).

`asma-walk.mp4` starts as the intro's second act at timeline second 12 (lines 361–370). It is not separate portfolio footage. `finish()` calls onComplete at lines 197–200; RealmExperience conditionally unmounts the intro and mounts Portfolio (lines 31–48). Cleanup at CinematicIntro.tsx 408–420 kills the timeline/tweens and pauses both videos/audio. The canvas cleanup at 170–172 cancels its frame and removes its resize handler. The readiness timeout is bounded to 4 seconds and settles before the timeline starts. There is no mounted post-intro audio component; RealmAmbience.tsx remains unused on disk. No code remounts the original intro after completion.

The portfolio DOES independently replay the same imagery through the HERO_PROTOTYPE alias. Therefore the reported replay is real, even though it is not the original intro instance restarting. Runtime cleanup/timer observation is still to be checked in a browser; this paragraph describes inspected source code.

## Every active intro-derived portfolio use

- HeroSection.tsx: HERO_MEDIA → HERO_PROTOTYPE → hero-prototype-desktop.mp4/.webm + hero-prototype-poster.webp; mobile uses hero-prototype-mobile.mp4/.webm + hero-prototype-mobile-poster.webp. All six derive from asma-walk.mp4, as documented by manifest.json source hashes and FFmpeg arguments.
- AboutSection.tsx: same HERO_MEDIA video/poster in the “A CREATIVE FILM STUDY” plate.
- DisciplineExplorer.tsx (Skills): HERO_MEDIA.poster, so an intro-derived still, with changed object position for each discipline.
- ContactSection.tsx: same HERO_MEDIA video/poster as a returning background.
- PersonalSection.tsx: NO film passage was mounted; only a portrait crop. Its removal request therefore requires no video deletion there.
- CinematicAtmosphere.tsx: shared grain/vignette only, no source footage or portrait.
- cinematicScenes.ts: stale hero-prototype metadata on home/about/contact, although SectionDock uses only IDs/numbers/labels.
- realmContent.ts retains an unused HERO_VIDEO constant pointing at asma-walk.mp4; nothing in the mounted portfolio consumes it.
- No asma-cinematic.mp4 derivative is rendered after the intro. Project films come from their separate original files.

## Every active portrait render

- Hero: public/images/asma-portrait.png through PORTRAIT_MEDIA (cutout is absent).
- About: same original through PORTRAIT_SRC, tighter CSS crop.
- Personal: public/media/cinematic/asma-personal.webp, a square crop of that original.
- Contact: same original through PORTRAIT_SRC.
- Skills/AI tools/projects/assistant/shared atmosphere: no separate portrait-photo element. The prototype film/poster itself also shows a person, which compounds the repeated-portrait appearance.

## Approved correction

Remove all intro-derived video AND poster references from mounted portfolio data/components, retain every existing asset, replace the temporary hero with CSS architecture/light atmosphere, use independent project posters for discipline plates, remove About/Personal photo renders, retain Hero/Contact portraits only, and keep FINAL_HERO/CinematicVideo integration ready for supplied independent footage. No locked intro edit is necessary.
