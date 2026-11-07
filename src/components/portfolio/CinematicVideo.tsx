import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import type { CinematicMedia } from "../../data/cinematicMedia";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { getCinematicPlaybackController, selectMediaVariant } from "../../lib/cinematicPlayback";
import type { VideoRegistration, MediaVariant } from "../../lib/cinematicPlayback";
import "../../styles/cinematic/tokens.css";

type MediaNavigator = Navigator & { deviceMemory?: number; connection?: EventTarget & { saveData?: boolean } };
function subscribeEnvironment(notify: () => void) {
  const connection = (navigator as MediaNavigator).connection;
  window.addEventListener("resize", notify); connection?.addEventListener("change", notify);
  return () => { window.removeEventListener("resize", notify); connection?.removeEventListener("change", notify); };
}
function readVariant() {
  const n = navigator as MediaNavigator;
  return selectMediaVariant({ width: window.innerWidth, reducedMotion: false, saveData: n.connection?.saveData, deviceMemory: n.deviceMemory, hardwareConcurrency: n.hardwareConcurrency });
}
const serverVariant = (): MediaVariant => "poster";
export interface CinematicVideoProps { media: CinematicMedia; priority?: boolean; active?: boolean; decorative?: boolean; className?: string }

export default function CinematicVideo(props: CinematicVideoProps) {
  const reduced = useReducedMotion();
  const environment = useSyncExternalStore(subscribeEnvironment, readVariant, serverVariant);
  const [consent, setConsent] = useState<MediaVariant | null>(null);
  const variant = consent ?? (reduced ? "poster" : environment);
  return <VideoSurface key={`${props.media.id}:${variant}`} {...props} variant={variant}
    onEnable={() => setConsent(window.innerWidth <= 760 ? "mobile" : "desktop")} />;
}

function VideoSurface({ media, variant, priority = false, active = true, decorative = true, className = "", onEnable }: CinematicVideoProps & { variant: MediaVariant; onEnable: () => void }) {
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
    const video = videoRef.current, figure = figureRef.current;
    if (!video || !figure) return;
    video.muted = true;
    const handle = getCinematicPlaybackController().register(video, { priority: priority ? 100 : 0, onPlayingChange: setPlaying, onError: () => setFailed(true) });
    registration.current = handle;
    const observer = new IntersectionObserver(([entry]) => setRatio(entry.isIntersecting ? entry.intersectionRatio : 0), { threshold: [0, 0.25, 0.5, 0.75, 1] });
    observer.observe(figure);
    return () => { observer.disconnect(); handle.release(); registration.current = null; };
  }, [priority]);
  useEffect(() => { videoRef.current?.load(); }, [loadWanted, rendition.sources.mp4, rendition.sources.webm]);
  useEffect(() => { registration.current?.update({ ratio, eligible, active }); }, [ratio, eligible, active]);

  const togglePlayback = () => {
    if (playing) { registration.current?.update({ eligible: false }); setPaused(true); }
    else { setPaused(false); setFailed(false); registration.current?.update({ ratio, eligible: loadWanted, active }); registration.current?.retry(); }
  };
  const label = media.status === "temporary-prototype" ? "TEMPORARY FILM · FINAL FOOTAGE PENDING" : media.status === "existing-promotional" ? "PROMOTIONAL / CONCEPT FILM" : "CINEMATIC ENVIRONMENT";
  return (
    <figure ref={figureRef} className={`cinematic-video ${className}`} style={{ "--cinematic-aspect": rendition.aspectRatio } as CSSProperties}
      data-playing={playing} data-prototype={media.status === "temporary-prototype"} aria-label={media.title}>
      <div className="cinematic-video__surface" aria-busy={loadWanted && !playing && !paused && !failed}>
        <img className="cinematic-video__poster" src={rendition.poster} alt={decorative ? "" : media.title}
          loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" />
        <video ref={videoRef} className="cinematic-video__film" muted loop playsInline preload="none" poster={rendition.poster}
          aria-hidden={decorative || !loadWanted || undefined} aria-label={decorative ? undefined : media.title}
          onError={() => { if (loadWanted) registration.current?.fail(); }}>
          {loadWanted && rendition.sources.webm && <source src={rendition.sources.webm} type="video/webm" />}
          {loadWanted && <source src={rendition.sources.mp4} type="video/mp4" />}
        </video>
      </div>
      <figcaption className="cinematic-video__caption">
        <span>{label}</span>
        {variant === "poster" ? <button className="cinematic-video__control" type="button" onClick={onEnable}>Play film · uses data</button> :
          <button type="button" className="cinematic-video__control" onClick={togglePlayback} aria-pressed={paused}>{failed ? "Retry film" : playing ? "Pause film" : "Play film"}</button>}
        {failed && <span role="status">Showing poster · film unavailable.</span>}
      </figcaption>
    </figure>
  );
}
