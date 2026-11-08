import { useEffect, useRef, useState } from "react";
import { videoEngine } from "../../lib/videoEngine";

const SOURCE = "/videos/global-background.mp4";

/**
 * One fixed, very quiet atmosphere layer behind the whole portfolio.
 * It is intentionally skipped on small screens, reduced motion and Save-Data.
 */
export default function GlobalBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const small = window.matchMedia("(max-width: 767px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;

    const sync = () => {
      setEnabled(!small.matches && !reduce.matches && connection?.saveData !== true);
    };

    sync();
    small.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      small.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !enabled) return;

    const registration = videoEngine.register(video, {
      src: SOURCE,
      priority: 10,
      active: true,
    });

    const onReady = () => setReady(true);
    const onFail = () => {
      console.warn(`[video] Global atmosphere unavailable: ${SOURCE}`);
      setReady(false);
    };
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("error", onFail);

    return () => {
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("error", onFail);
      registration.dispose();
    };
  }, [enabled]);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const frame = window.requestAnimationFrame(() => layer.classList.add("is-visible"));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // The atmosphere reads brighter over the hero, then eases back so the
  // chapters below stay legible. CSS handles the 0.8s opacity transition.
  useEffect(() => {
    const layer = layerRef.current;
    const hero = document.getElementById("home");
    if (!layer || !hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        layer.classList.toggle("is-hero", entry.isIntersecting);
      },
      { threshold: 0.12 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="global-atmosphere" ref={layerRef} aria-hidden="true">
      <div className="global-atmosphere-base" />
      {enabled ? (
        <video
          ref={videoRef}
          className={`global-atmosphere-video ${ready ? "is-ready" : ""}`}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          tabIndex={-1}
        />
      ) : null}
      <div className="global-atmosphere-overlay" />
      <div className="global-atmosphere-vignette" />
    </div>
  );
}
