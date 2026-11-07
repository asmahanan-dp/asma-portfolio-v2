import { useEffect, type RefObject } from "react";

/** Only the most visible video plays; all others pause. Nothing plays for reduced-motion users. */
export function useVideoPlayback(scopeRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const videos = Array.from(scope.querySelectorAll<HTMLVideoElement>("video[data-lazy]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videos.forEach((video) => video.pause());
      return;
    }

    const ratios = new Map<HTMLVideoElement, number>();

    const update = () => {
      let best: HTMLVideoElement | undefined;
      let bestRatio = 0.2;
      Array.from(ratios.entries()).forEach(([video, ratio]) => {
        if (ratio > bestRatio) {
          best = video;
          bestRatio = ratio;
        }
      });
      videos.forEach((video) => {
        if (video === best && !document.hidden) video.play().catch(() => {});
        else video.pause();
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target as HTMLVideoElement, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        update();
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] }
    );

    videos.forEach((video) => observer.observe(video));
    document.addEventListener("visibilitychange", update);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [scopeRef]);
}