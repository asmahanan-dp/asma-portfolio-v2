# Cinematic media provenance — current redesign

No third-party footage was downloaded or generated during the redesign. Sources are existing repository files supplied by the owner, who explicitly approved these derivatives. Original files are unchanged. Their underlying third-party licensing/provenance has not been independently established; this record does not claim a stock license or documentary authenticity.

| Derivative prefix | Original repository input | Status / intended use |
| --- | --- | --- |
| `hero-prototype-desktop`, `hero-prototype-mobile` | `public/videos/asma-walk.mp4` | TEMPORARY PROTOTYPE ONLY. Final subject-free hero footage is pending. Not presented as documentary footage of Asma. |
| `projects/redeyes` | `public/videos/redeyes-menspot.mp4` | Existing promotional/concept film. |
| `projects/aether` | `public/videos/aether.mp4` | Existing promotional/concept film. |
| `projects/domainhostly` | `public/videos/domainhostly.mp4` | Existing promotional/concept film. |
| `projects/sentriva` | `public/videos/sentriva-fieldguard.mp4` | Existing promotional/concept film. |

Derivatives are silent MP4 (H.264), WebM (VP9), and WebP posters. Only the mobile prototype is center-cropped; the desktop and project versions retain the original frame. All outputs live beneath `public/media/cinematic/`. Original and derivative SHA-256 values, sizes and dimensions are recorded; exact FFmpeg argument arrays for the 18 Phase 2 derivatives are also recorded in `public/media/cinematic/manifest.json`.

`asma-cinematic.mp4` is excluded from new scenes. The reference recording is not site footage. No portrait cutout was generated.

For the final hero file, record the actual source URL/creator, license or ownership basis, acquisition date, original filename, and permission to modify here before replacing the prototype. The owner is sourcing that file.

## Portrait and reference record

`public/media/cinematic/asma-personal.webp` is a 900×900 square crop of the existing owner-supplied photographic portrait, created with the installed native FFmpeg executable in Phase 7. Its source/derivative hashes and size are in the manifest. The original cream background is retained; no automatic cutout, identity generation or new person was made. Hero, About and Contact reuse the original photo with different layout crops.

Nine diagnostic JPG frames from the supplied 53.19-second reference recording are stored under `docs/checkpoints/reference-frames/` for review. They are documentation only, never website footage, and are not claimed as licensed stock assets. The recording shows a filmed screen; its original implementation technology cannot be established from those pictures.

The temporary walking film currently supplies the hero, a differently framed About plate and the closing Contact scene; these are repeated uses of the same prototype, not additional source footage. The four project films stay explicitly promotional/concept films. The current prototype contains its own light motes and a figure; no procedural particles were added. Final subject-free footage and the owner-prepared transparent portrait remain pending as documented in `docs/cinematic-assets.md`.
