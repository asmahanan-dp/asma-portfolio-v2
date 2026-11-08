import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { videoEngine } from "../../lib/videoEngine";

type CinematicVideoProps = {
  src: string;
  className?: string;
  aspectRatio?: string;
  active?: boolean;
  centerOnly?: boolean;
  priority?: number;
  style?: CSSProperties;
};

/**
 * A quiet wrapper around the shared video engine. The wrapper always reserves
 * its aspect ratio, so no video can shift the layout while it loads.
 */
export default function CinematicVideo({
  src,
  className = "",
  aspectRatio = "16 / 9",
  active = true,
  centerOnly = false,
  priority = 1,
  style,
}: CinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const idRef = useRef<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const registration = videoEngine.register(video, {
      src,
      active,
      centerOnly,
      priority,
    });
    idRef.current = registration.id;

    const markFailed = () => setFailed(true);
    video.addEventListener("error", markFailed);

    return () => {
      video.removeEventListener("error", markFailed);
      registration.dispose();
      idRef.current = null;
    };
    // active/centerOnly are applied by the effect below; src defines the entry.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  useEffect(() => {
    if (idRef.current !== null) {
      videoEngine.update(idRef.current, { active, centerOnly });
    }
  }, [active, centerOnly]);

  return (
    <div
      className={`cine-media ${failed ? "is-failed" : ""} ${className}`.trim()}
      style={{ aspectRatio, ...style }}
      data-media={src}
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
      />
      <span className="cine-media-fallback" aria-hidden="true" />
    </div>
  );
}
