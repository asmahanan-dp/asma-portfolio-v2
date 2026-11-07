import "../../styles/cinematic/tokens.css";

/** Optional, static texture only. Not mounted in Phase 2; never affects the intro. */
export default function CinematicAtmosphere() {
  return (
    <div className="cinematic-atmosphere" aria-hidden="true">
      <span className="cinematic-atmosphere__grain" />
      <span className="cinematic-atmosphere__vignette" />
    </div>
  );
}
