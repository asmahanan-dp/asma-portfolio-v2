import { useEffect, useRef } from "react";
import { SKILLS } from "../../data/portfolioData";

const BASE_TILT = -0.16;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

interface DragState {
  active: boolean;
  captured: boolean;
  moved: boolean;
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  lastTime: number;
  velocityX: number;
  velocityY: number;
}

export default function FloatingSkillsScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;

    const chips = chipRefs.current.filter((chip): chip is HTMLSpanElement => chip !== null);
    if (chips.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const points = chips.map((_, index) => {
      const y = 1 - (index / (chips.length - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = index * GOLDEN_ANGLE;
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
      };
    });

    const drag: DragState = {
      active: false,
      captured: false,
      moved: false,
      pointerId: -1,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      lastTime: 0,
      velocityX: 0,
      velocityY: 0,
    };

    let radius = 160;
    let rotationX = BASE_TILT;
    let rotationY = 0.35;
    let raf = 0;
    let lastFrame = performance.now();
    let visible = true;
    let running = false;

    const measure = () => {
      radius = Math.max(126, Math.min(wrap.clientWidth * 0.41, wrap.clientHeight * 0.46, 260));
    };

    const render = (now: number, animate: boolean) => {
      const delta = Math.min(now - lastFrame, 48);
      lastFrame = now;
      const dt = delta / 1000;

      if (animate && visible && !document.hidden) {
        if (!drag.active) {
          rotationY += (0.16 + drag.velocityY) * dt;
          rotationX += drag.velocityX * dt;
          rotationX += (BASE_TILT - rotationX) * Math.min(1, dt * 0.9);
          drag.velocityY *= Math.pow(0.9, dt * 60);
          drag.velocityX *= Math.pow(0.9, dt * 60);
        }
      }

      const cosX = Math.cos(rotationX);
      const sinX = Math.sin(rotationX);
      const cosY = Math.cos(rotationY);
      const sinY = Math.sin(rotationY);

      chips.forEach((chip, index) => {
        const point = points[index];
        if (!point) return;

        const x = point.x * cosY - point.z * sinY;
        const z = point.x * sinY + point.z * cosY;
        const y = point.y * cosX - z * sinX;
        const depth = point.y * sinX + z * cosX;
        const normalizedDepth = (depth + 1) / 2;

        const scale = 0.7 + normalizedDepth * 0.52;
        const opacity = 0.2 + normalizedDepth * 0.8;

        chip.style.transform = `translate(-50%, -50%) translate3d(${x * radius}px, ${y * radius}px, ${depth * radius * 0.55}px) scale(${scale})`;
        chip.style.opacity = opacity.toFixed(3);
        chip.style.zIndex = String(Math.round(100 + depth * 80));
      });

      const bob = animate && !reduceMotion.matches ? Math.sin(now * 0.0009) * 7 : 0;
      stage.style.transform = `translate3d(0, ${bob.toFixed(2)}px, 0)`;
    };

    const loop = (now: number) => {
      render(now, true);
      raf = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceMotion.matches) return;
      running = true;
      lastFrame = performance.now();
      raf = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (reduceMotion.matches) return;
      drag.active = true;
      drag.captured = false;
      drag.moved = false;
      drag.pointerId = event.pointerId;
      drag.startX = event.clientX;
      drag.startY = event.clientY;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      drag.lastTime = performance.now();
      drag.velocityX = 0;
      drag.velocityY = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!drag.active || event.pointerId !== drag.pointerId) return;

      if (!drag.moved) {
        const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
        if (distance <= 5) return;
        drag.moved = true;
        drag.captured = true;
        wrap.setPointerCapture(event.pointerId);
        wrap.classList.add("is-dragging");
      }

      const dx = event.clientX - drag.lastX;
      const dy = event.clientY - drag.lastY;
      const now = performance.now();
      const dt = Math.max(8, now - drag.lastTime) / 1000;

      rotationY += dx * 0.0065;
      rotationX = Math.max(-1.15, Math.min(1.15, rotationX + dy * 0.0045));
      drag.velocityY = (dx * 0.0065) / dt;
      drag.velocityX = (dy * 0.0045) / dt;

      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      drag.lastTime = now;
    };

    const endDrag = (event: PointerEvent) => {
      if (!drag.active || event.pointerId !== drag.pointerId) return;
      drag.active = false;
      drag.moved = false;
      wrap.classList.remove("is-dragging");
      if (drag.captured && wrap.hasPointerCapture(event.pointerId)) {
        wrap.releasePointerCapture(event.pointerId);
      }
      drag.captured = false;
    };

    const onPointerCancel = (event: PointerEvent) => {
      endDrag(event);
    };

    const onResize = () => {
      measure();
      render(performance.now(), false);
    };

    const onReducedMotionChange = () => {
      if (reduceMotion.matches) {
        stop();
        render(performance.now(), false);
      } else {
        start();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.08 },
    );

    const resizeObserver = new ResizeObserver(onResize);

    measure();
    render(performance.now(), false);
    resizeObserver.observe(wrap);
    observer.observe(wrap);
    wrap.addEventListener("pointerdown", onPointerDown);
    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerup", endDrag);
    wrap.addEventListener("pointercancel", onPointerCancel);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", onPointerCancel);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reduceMotion.addEventListener("change", onReducedMotionChange);

    if (!reduceMotion.matches) start();

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      wrap.removeEventListener("pointerdown", onPointerDown);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerup", endDrag);
      wrap.removeEventListener("pointercancel", onPointerCancel);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", onPointerCancel);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceMotion.removeEventListener("change", onReducedMotionChange);
    };
  }, []);

  return (
    <div
      className="skills-sphere"
      ref={wrapRef}
      data-cursor="SPIN"
      aria-label="Interactive three-dimensional sphere of skills. Drag in any direction to spin."
    >
      <div className="skills-ring skills-ring-one" aria-hidden="true" />
      <div className="skills-ring skills-ring-two" aria-hidden="true" />
      <div className="skills-ring skills-ring-three" aria-hidden="true" />

      <div className="skills-stage" ref={stageRef}>
        <div className="skills-core" aria-hidden="true">
          <span>SKILLS</span>
          <small>{SKILLS.length} DISCIPLINES</small>
        </div>
        {SKILLS.map((skill, index) => (
          <span
            className="skill-chip"
            key={skill}
            ref={(element) => {
              chipRefs.current[index] = element;
            }}
            aria-hidden="true"
          >
            {skill}
          </span>
        ))}
      </div>

      <p className="skills-hint" aria-hidden="true">
        DRAG TO SPIN <span>·</span> RELEASE TO DRIFT
      </p>

      <ul className="sr-only">
        {SKILLS.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}
