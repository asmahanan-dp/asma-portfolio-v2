import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { CinematicMedia } from "../../data/cinematicMedia";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { getCinematicPlaybackController, selectMediaVariant, type VideoRegistration, type MediaVariant } from "../../lib/cinematicPlayback";
import "../../styles/cinematic/tokens.css";

type MediaNavigator = Navigator & {
  deviceMemory?: number;
  connection?: EventTarget & { saveData?: boolean };
};
function subscribeEnvironment(notify: () => void) {
  const connection = (navigator as MediaNavigator).connection;
  window.addEventListener("resize", notify);
  connection?.addEventListener("change", notify);
  return () => {
    window.removeEventListener("resize", notify);
    connection?.removeEventListener("change", notify);
  };
}
function readVariant() {
  const environment = navigator as MediaNavigator;
  return selectMediaVariant({
    width: window.innerWidth,
    reducedMotion: false,
    saveData: environment.connection?.saveData,
    deviceMemory: environment.deviceMemory,
    hardwareConcurrency: environment.hardwareConcurrency,
  });
}
const serverVariant = (): MediaVariant => "poster";
export interface CinematicVideoProps {
  media: CinematicMedia;
  priority?: boolean;
  active?: boolean;
  decorative?: boolean;
}

/**
 * Inactive foundation: intentionally not imported by Portfolio in Phase 2.
 * Mount only beneath .portfolio--director in a separately approved phase.
 */
export default function CinematicVideo(props: CinematicVideoProps) {
  const reduced = useReducedMotion();
  const environment = useSyncExternalStore(subscribeEnvironment, readVariant, serverVariant);
  const variant = reduced ? "poster" : environment;
  // A source/viewport switch releases the old element before registering a new one.
  return <VideoSurface key={`${props.media.id}:${variant}`} {...props} variant={variant} />;
}

function VideoSurface({ media, variant, priority = false, active = true, decorative = true }: CinematicVideoProps & { variant: MediaVariant }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const registration = useRef<VideoRegistration | null>(null);
  const [ratio, setRatio] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const rendition = variant === "mobile" && media.mobile ? media.mobile : media;
  const loadWanted = variant !== "poster" && ratio >= 0.25 && active;
  const eligible = loadWanted && !paused && !failed;

  useEffect(() => {
    const video = videoRef.current;
    const figure = figureRef.current;
    if (!video || !figure) return;
    video.muted = true;
    const handle = getCinematicPlaybackController().register(video, {
      priority: priority ? 100 : 0,
      onPlayingChange: setPlaying,
      onError: () => setFailed(true),
    });
    registration.current = handle;
    const observer = new IntersectionObserver(([entry]) => {
      setRatio(entry.isIntersecting ? entry.intersectionRatio : 0);
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
    observer.observe(figure);
    return () => {
      observer.disconnect();
      handle.release();
      registration.current = null;
    };
  }, [priority]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // Sources are absent until needed. load() also cancels an out-of-view fetch.
    video.load();
  }, [loadWanted, rendition.sources.mp4, rendition.sources.webm]);

  useEffect(() => {
    registration.current?.update({ ratio, eligible, active });
  }, [ratio, eligible, active]);

  const togglePlayback = () => {
    if (playing) {
      registration.current?.update({ eligible: false });
      setPaused(true);
    } else {
      setPaused(false);
      setFailed(false);
      registration.current?.update({ ratio, eligible: loadWanted, active });
      // A direct gesture can recover from browser autoplay rejection.
      registration.current?.retry();
    }
  };

  return (
    <figure
      ref={figureRef}
      className="cinematic-video"
      style={{ "--cinematic-aspect": rendition.aspectRatio } as CSSProperties}
      data-playing={playing}
      data-prototype={media.status === "temporary-prototype"}
      aria-label={media.title}
    >
      <div className="cinematic-video__surface" aria-busy={loadWanted && !playing && !paused && !failed}>
        <img className="cinematic-video__poster" src={rendition.poster} alt={decorative ? "" : media.title}
          loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" />
        <video
          ref={videoRef} className="cinematic-video__film" muted loop playsInline preload="none"
          poster={rendition.poster} aria-hidden={decorative || undefined}
          aria-label={decorative ? undefined : media.title}
          onError={() => { if (loadWanted) registration.current?.fail(); }}
        >
          {loadWanted && rendition.sources.webm && <source src={rendition.sources.webm} type="video/webm" />}
          {loadWanted && <source src={rendition.sources.mp4} type="video/mp4" />}
        </video>
      </div>
      <figcaption className="cinematic-video__caption">
        <span>{media.status === "temporary-prototype" ? "TEMPORARY PROTOTYPE — FINAL HERO FOOTAGE PENDING" : `${media.title} — promotional/concept film`}</span>
        {variant === "poster" ? <span>Poster mode · motion/data/device preference</span> : (
          <button type="button" className="cinematic-video__control" onClick={togglePlayback} aria-pressed={paused}>
            {failed ? "Retry video" : playing ? "Pause video" : "Play video"}
          </button>
        )}
        {failed && <span role="status">Video unavailable. Showing its poster.</span>}
      </figcaption>
    </figure>
  );
}
