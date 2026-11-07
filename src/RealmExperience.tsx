import { useCallback, useState, useSyncExternalStore } from "react";
import CinematicIntro from "./components/CinematicIntro";
import Portfolio from "./Portfolio";
import "./entry.css";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getMotionSnapshot() {
  return window.matchMedia(MOTION_QUERY).matches;
}

function getServerMotionSnapshot() {
  return false;
}

/**
 * Entry shell.
 *
 * The Hollywood intro is kept exactly as it was (both frozen files untouched).
 * Reduced-motion visitors go straight to the portfolio. Once the intro
 * finishes it is unmounted, which also stops its audio/video.
 */
export default function RealmExperience() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getServerMotionSnapshot
  );
  const [completed, setCompleted] = useState(false);
  const introFinished = completed || prefersReducedMotion;

  const finishIntro = useCallback(() => {
    setCompleted(true);
  }, []);

  return (
    <>
      {!introFinished && (
        <CinematicIntro onComplete={finishIntro} />
      )}

      {introFinished && <Portfolio />}
    </>
  );
}
