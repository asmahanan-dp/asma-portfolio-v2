/**
 * A quiet, static midnight backdrop for the post-intro portfolio.
 * The original Three.js and palace-layer components remain available on disk.
 */
export default function RealmStage() {
  return (
    <div className="realm-stage cinema-backdrop" aria-hidden="true">
      <span className="cinema-backdrop-plane" />
      <span className="cinema-backdrop-rule" />
    </div>
  );
}
