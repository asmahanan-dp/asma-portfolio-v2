import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import type { AITool } from "../../data/portfolioData";

interface AIToolCategoryProps {
  title: string;
  tools: AITool[];
}

interface CarouselDrag {
  active: boolean;
  captured: boolean;
  moved: boolean;
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  lastTime: number;
  velocity: number;
  dragX: number;
}

const pad = (value: number) => String(value).padStart(2, "0");

export default function AIToolCategory({ title, tools }: AIToolCategoryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  const dragRef = useRef<CarouselDrag>({
    active: false,
    captured: false,
    moved: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    velocity: 0,
    dragX: 0,
  });
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef(0);
  const visibleRef = useRef(true);
  const pausedRef = useRef(false);
  const reduceRef = useRef(false);
  const dragFrameRef = useRef(0);

  const count = tools.length;

  const getSpacing = useCallback(() => {
    const viewport = viewportRef.current;
    const width = viewport?.clientWidth ?? 1000;
    return Math.min(244, Math.max(142, width * 0.29));
  }, []);

  const getOffset = useCallback(
    (index: number, current: number) => {
      let offset = index - current;
      if (offset > count / 2) offset -= count;
      if (offset < -count / 2) offset += count;
      return offset;
    },
    [count],
  );

  const applyTransforms = useCallback(
    (dragX: number) => {
      const spacing = getSpacing();
      const current = activeRef.current;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const offset = getOffset(index, current);
        const distance = Math.abs(offset);
        const x = offset * spacing + dragX;
        const z = -distance * 150;
        const rotateY = offset * -17;
        const scale = Math.max(0.64, 1 - distance * 0.09);
        const opacity = distance > 2.6 ? 0 : Math.max(0.08, 1 - distance * 0.24);

        card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, 0, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(100 - Math.round(distance * 10));
        card.classList.toggle("is-center", offset === 0);
      });
    },
    [getOffset, getSpacing],
  );

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      const normalized = ((next % count) + count) % count;
      activeRef.current = normalized;
      setActive(normalized);
      applyTransforms(0);
    },
    [applyTransforms, count],
  );

  useLayoutEffect(() => {
    applyTransforms(0);
  }, [applyTransforms]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const resizeObserver = new ResizeObserver(() => applyTransforms(0));
    resizeObserver.observe(viewport);
    return () => resizeObserver.disconnect();
  }, [applyTransforms]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        visibleRef.current = entry.isIntersecting;
        root.classList.toggle("is-paused", !entry.isIntersecting);
      },
      { threshold: 0.12 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceRef.current = reduceMotion.matches;

    const onReduceChange = () => {
      reduceRef.current = reduceMotion.matches;
    };
    reduceMotion.addEventListener("change", onReduceChange);

    const interval = window.setInterval(() => {
      if (reduceRef.current || !visibleRef.current || pausedRef.current || dragRef.current.active) return;
      goTo(activeRef.current + 1);
    }, 5400);

    return () => {
      window.clearInterval(interval);
      reduceMotion.removeEventListener("change", onReduceChange);
    };
  }, [goTo]);

  useEffect(() => {
    const resetDrag = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.active || event.pointerId !== drag.pointerId) return;
      drag.active = false;
      drag.captured = false;
      drag.moved = false;
      drag.dragX = 0;
      drag.velocity = 0;
      pausedRef.current = false;
      rootRef.current?.classList.remove("is-dragging");
      applyTransforms(0);
    };

    window.addEventListener("pointerup", resetDrag);
    window.addEventListener("pointercancel", resetDrag);
    return () => {
      window.removeEventListener("pointerup", resetDrag);
      window.removeEventListener("pointercancel", resetDrag);
    };
  }, [applyTransforms]);

  useEffect(() => {
    return () => {
      if (dragFrameRef.current) window.cancelAnimationFrame(dragFrameRef.current);
      if (suppressTimerRef.current) window.clearTimeout(suppressTimerRef.current);
    };
  }, []);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceRef.current) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const drag = dragRef.current;
    drag.active = true;
    drag.captured = false;
    drag.moved = false;
    drag.pointerId = event.pointerId;
    drag.startX = event.clientX;
    drag.startY = event.clientY;
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    drag.lastTime = performance.now();
    drag.velocity = 0;
    drag.dragX = 0;
    pausedRef.current = true;
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || event.pointerId !== drag.pointerId) return;

    if (!drag.moved) {
      const totalDistance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
      // Never capture on pointerdown: a tap must still reach the card's click handler.
      if (totalDistance <= 5) return;
      drag.moved = true;
      drag.captured = true;
      viewportRef.current?.setPointerCapture(event.pointerId);
      rootRef.current?.classList.add("is-dragging");
    }

    const dx = event.clientX - drag.lastX;
    const now = performance.now();
    const dt = Math.max(8, now - drag.lastTime) / 1000;
    drag.velocity = drag.velocity * 0.65 + (dx / dt) * 0.35;
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    drag.lastTime = now;

    const maxDrag = getSpacing() * 2.2;
    drag.dragX = Math.max(-maxDrag, Math.min(maxDrag, drag.dragX + dx));

    if (!dragFrameRef.current) {
      dragFrameRef.current = window.requestAnimationFrame(() => {
        dragFrameRef.current = 0;
        applyTransforms(drag.dragX);
      });
    }
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || event.pointerId !== drag.pointerId) return;

    const viewport = viewportRef.current;
    drag.active = false;

    if (drag.captured && viewport?.hasPointerCapture(drag.pointerId)) {
      viewport.releasePointerCapture(drag.pointerId);
    }
    drag.captured = false;
    rootRef.current?.classList.remove("is-dragging");
    pausedRef.current = false;

    if (drag.moved) {
      suppressClickRef.current = true;
      if (suppressTimerRef.current) window.clearTimeout(suppressTimerRef.current);
      suppressTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 350);
      // Project the release velocity forward so a flick keeps travelling before it snaps.
      const momentum = drag.velocity * 140;
      const rawSteps = Math.round((-drag.dragX - momentum) / getSpacing());
      const steps = Math.max(-2, Math.min(2, rawSteps));
      drag.dragX = 0;
      drag.velocity = 0;
      goTo(activeRef.current + steps);
    } else {
      drag.dragX = 0;
      applyTransforms(0);
    }
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeRef.current - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeRef.current + 1);
    }
  };

  const handleCardClick = (index: number) => {
    if (suppressClickRef.current) return;
    if (index !== activeRef.current) goTo(index);
  };

  return (
    <div
      className="ai-carousel"
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} AI tools`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onFocus={() => {
        pausedRef.current = true;
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          pausedRef.current = false;
        }
      }}
    >
      <div className="ai-carousel-head">
        <h3 className="ai-carousel-title">{title}</h3>
        <div className="ai-carousel-controls">
          <button
            type="button"
            className="ai-arrow"
            onClick={() => goTo(activeRef.current - 1)}
            aria-label={`Previous ${title} tool`}
            data-magnetic
          >
            <span aria-hidden="true">←</span>
          </button>
          <span className="ai-count" aria-hidden="true">
            {pad(active + 1)} / {pad(count)}
          </span>
          <button
            type="button"
            className="ai-arrow"
            onClick={() => goTo(activeRef.current + 1)}
            aria-label={`Next ${title} tool`}
            data-magnetic
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        className="ai-viewport"
        ref={viewportRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        data-cursor="DRAG"
      >
        <div className="ai-track">
          {tools.map((tool, index) => (
            <article
              key={tool.name}
              className="ai-card"
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              style={{ "--float-delay": `${(index % 6) * 0.65}s` } as CSSProperties}
              onClick={() => handleCardClick(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleCardClick(index);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Bring ${tool.name} forward`}
            >
              <div className="ai-card-inner">
                <div className="ai-card-top">
                  <span className="ai-index">
                    {pad(index + 1)} / {pad(count)}
                  </span>
                  <span className="ai-card-rule" aria-hidden="true" />
                </div>

                <div className="ai-mark-wrap" aria-hidden="true">
                  <span className="ai-mark-ring" />
                  <span className="ai-mark">{tool.mark ?? tool.name.charAt(0)}</span>
                </div>

                <div className="ai-card-copy">
                  <h4>{tool.name}</h4>
                  <p>{tool.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="ai-dots" role="tablist" aria-label={`${title} tool navigation`}>
        {tools.map((tool, index) => (
          <button
            type="button"
            key={tool.name}
            className={`ai-dot ${index === active ? "is-active" : ""}`}
            onClick={() => goTo(index)}
            aria-label={`Go to ${tool.name}`}
            aria-selected={index === active}
            role="tab"
          />
        ))}
      </div>

      <p className="ai-hint" aria-hidden="true">
        DRAG / SWIPE <span>·</span> ← → <span>·</span> TAP A CARD
      </p>

      <p className="sr-only" aria-live="polite">
        {tools[active]?.name}
      </p>
    </div>
  );
}
