import { Children, useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type SwipeTrackProps = {
  label: string;
  children: ReactNode;
  className?: string;
  slideClassName?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const power3Out = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * One shared horizontal track: native snap, mouse + touch drag, keyboard,
 * arrows, animated dots, counter and progress. Counts always derive from data.
 */
export default function SwipeTrack({
  label,
  children,
  className = "",
  slideClassName = "",
}: SwipeTrackProps) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const drag = useRef({
    armed: false,
    active: false,
    horizontal: false,
    x: 0,
    y: 0,
    left: 0,
    pointer: -1,
  });
  const suppressClick = useRef(false);
  const animFrame = useRef(0);

  const stopAnimation = useCallback(() => {
    if (animFrame.current) {
      cancelAnimationFrame(animFrame.current);
      animFrame.current = 0;
    }
    trackRef.current?.classList.remove("is-animating");
  }, []);

  const targetFor = useCallback((next: number) => {
    const track = trackRef.current;
    if (!track) return 0;
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    if (next >= count - 1) return max;
    const slide = track.children[next] as HTMLElement | undefined;
    return Math.max(0, Math.min(max, slide ? slide.offsetLeft : 0));
  }, [count]);

  const goTo = useCallback(
    (next: number) => {
      const track = trackRef.current;
      if (!track) return;
      setInteracted(true);
      const target = Math.max(0, Math.min(count - 1, next));
      const left = targetFor(target);
      setIndex(target);

      stopAnimation();
      if (reducedMotion()) {
        track.scrollLeft = left;
        return;
      }

      const from = track.scrollLeft;
      const distance = left - from;
      if (Math.abs(distance) < 1) return;
      const duration = 600;
      const started = performance.now();
      track.classList.add("is-animating");

      const step = (now: number) => {
        const t = Math.min(1, (now - started) / duration);
        track.scrollLeft = from + distance * power3Out(t);
        if (t < 1) {
          animFrame.current = requestAnimationFrame(step);
        } else {
          animFrame.current = 0;
          track.classList.remove("is-animating");
        }
      };
      animFrame.current = requestAnimationFrame(step);
    },
    [count, stopAnimation, targetFor],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = track.scrollWidth - track.clientWidth;
      setProgress(max > 0 ? Math.min(1, Math.max(0, track.scrollLeft / max)) : 0);
      let nearest = 0;
      let distance = Number.POSITIVE_INFINITY;
      Array.from(track.children).forEach((child, childIndex) => {
        const next = Math.abs((child as HTMLElement).offsetLeft - track.scrollLeft);
        if (next < distance) {
          distance = next;
          nearest = childIndex;
        }
      });
      const atEnd = max > 0 && track.scrollLeft >= max - 2;
      setIndex(atEnd ? Math.max(0, track.children.length - 1) : nearest);
    };

    const onScroll = () => {
      setInteracted(true);
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onUserScroll = () => stopAnimation();

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("wheel", onUserScroll, { passive: true });
    track.addEventListener("touchstart", onUserScroll, { passive: true });
    update();
    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("wheel", onUserScroll);
      track.removeEventListener("touchstart", onUserScroll);
      if (frame) cancelAnimationFrame(frame);
      stopAnimation();
    };
  }, [count, stopAnimation]);

  const endDrag = (event: React.PointerEvent<HTMLDivElement>, snap: boolean) => {
    const track = trackRef.current;
    const state = drag.current;
    if (event.pointerId !== state.pointer) return;
    if (state.active) {
      setDragging(false);
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
      if (snap && track) {
        let nearest = 0;
        let distance = Number.POSITIVE_INFINITY;
        Array.from(track.children).forEach((child, childIndex) => {
          const next = Math.abs((child as HTMLElement).offsetLeft - track.scrollLeft);
          if (next < distance) {
            distance = next;
            nearest = childIndex;
          }
        });
        goTo(nearest);
      }
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        /* capture may already be released */
      }
    }
    state.armed = false;
    state.active = false;
    state.horizontal = false;
    state.pointer = -1;
  };

  return (
    <div className={`swipe ${className}`.trim()}>
      <div
        className={`swipe-track ${dragging ? "is-dragging" : ""}`.trim()}
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        data-lenis-prevent-wheel
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(index + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(index - 1);
          }
          if (event.key === "Home") {
            event.preventDefault();
            goTo(0);
          }
          if (event.key === "End") {
            event.preventDefault();
            goTo(count - 1);
          }
        }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          const track = trackRef.current;
          if (!track) return;
          stopAnimation();
          drag.current = {
            armed: true,
            active: false,
            horizontal: false,
            x: event.clientX,
            y: event.clientY,
            left: track.scrollLeft,
            pointer: event.pointerId,
          };
        }}
        onPointerMove={(event) => {
          const state = drag.current;
          if (!state.armed || event.pointerId !== state.pointer) return;
          const dx = event.clientX - state.x;
          const dy = event.clientY - state.y;
          if (!state.active) {
            if (!state.horizontal) {
              if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
              if (Math.abs(dy) > Math.abs(dx)) {
                state.armed = false;
                return;
              }
              state.horizontal = true;
            }
            state.active = true;
            setDragging(true);
            try {
              event.currentTarget.setPointerCapture(event.pointerId);
            } catch {
              /* pointer capture is best effort */
            }
          }
          event.preventDefault();
          const track = trackRef.current;
          if (track) track.scrollLeft = state.left - dx;
        }}
        onPointerUp={(event) => endDrag(event, true)}
        onPointerCancel={(event) => endDrag(event, false)}
        onPointerLeave={() => {
          if (!drag.current.active) drag.current.armed = false;
        }}
        onClickCapture={(event) => {
          if (!suppressClick.current) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClick.current = false;
        }}
      >
        {slides.map((slide, slideIndex) => (
          <div
            className={`swipe-slide ${slideClassName} ${
              slideIndex === index ? "is-active" : ""
            }`.trim()}
            key={slideIndex}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} of ${count}`}
          >
            {slide}
          </div>
        ))}
      </div>

      <span className={`swipe-hint ${interacted ? "is-hidden" : ""}`.trim()} aria-hidden="true">
        Swipe <i>›</i>
      </span>

      <div className="swipe-controls">
        <span className="swipe-progress" aria-hidden="true">
          <i style={{ transform: `scaleX(${Math.max(0.03, progress)})` }} />
        </span>
        <span className="swipe-count" aria-live="polite">
          {pad(index + 1)} / {pad(count)}
        </span>
        <div className="swipe-dots">
          {slides.map((_, dotIndex) => (
            <button
              type="button"
              key={dotIndex}
              className={`swipe-dot ${dotIndex === index ? "is-active" : ""}`.trim()}
              aria-label={`Go to slide ${dotIndex + 1} of ${count}`}
              aria-current={dotIndex === index ? "true" : undefined}
              onClick={() => goTo(dotIndex)}
            />
          ))}
        </div>
        <div className="swipe-arrows">
          <button
            type="button"
            className="swipe-arrow"
            aria-label="Previous slide"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
          >
            ←
          </button>
          <button
            type="button"
            className="swipe-arrow"
            aria-label="Next slide"
            disabled={index === count - 1}
            onClick={() => goTo(index + 1)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
