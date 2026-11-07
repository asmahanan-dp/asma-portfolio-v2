import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  depth: number;
  size: number;
  alpha: number;
  drift: number;
}

interface Streak {
  x: number;
  y: number;
  length: number;
  speed: number;
  alpha: number;
}

/**
 * The universe layer. Tiny square stars (never round shapes), straight light-speed
 * streaks and fine constellation lines. It pauses when the universe is not the
 * active world, when the tab is hidden, and when CALM is on.
 */
export default function UniverseField({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const calmRef = useRef(false);
  const visibleRef = useRef(true);
  const updateRef = useRef<() => void>(() => {});

  useEffect(() => {
    activeRef.current = active;
    updateRef.current();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const stars: Star[] = Array.from({ length: small ? 70 : 150 }, () => ({
      x: Math.random(),
      y: Math.random(),
      depth: 0.35 + Math.random() * 0.65,
      size: Math.random() > 0.86 ? 2 : 1,
      alpha: 0.2 + Math.random() * 0.75,
      drift: 0.000006 + Math.random() * 0.000022,
    }));
    const streaks: Streak[] = Array.from({ length: small ? 5 : 11 }, () => ({
      x: Math.random(),
      y: Math.random(),
      length: 0.04 + Math.random() * 0.16,
      speed: 0.00016 + Math.random() * 0.00034,
      alpha: 0.12 + Math.random() * 0.32,
    }));

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let last = 0;

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);

      // distant constellation lines, straight only
      ctx.lineWidth = 1;
      const constellationCount = small ? 4 : 8;
      for (let i = 0; i < constellationCount; i++) {
        const a = stars[i * 7];
        const b = stars[(i * 7 + 9) % stars.length];
        if (!a || !b) continue;
        ctx.strokeStyle = `rgba(210, 220, 255, ${0.045 + (i % 3) * 0.018})`;
        ctx.beginPath();
        ctx.moveTo(a.x * w, a.y * h);
        ctx.lineTo(b.x * w, b.y * h);
        ctx.stroke();
      }

      // stars: tiny rectangles, never round shapes
      stars.forEach((star) => {
        star.y += star.drift * dt * star.depth;
        if (star.y > 1.01) star.y = -0.01;
        const px = star.x * w;
        const py = star.y * h;
        ctx.fillStyle = `rgba(235, 238, 255, ${star.alpha})`;
        ctx.fillRect(px, py, star.size, star.size);
      });

      // light-speed streaks: straight horizontal lines
      streaks.forEach((streak) => {
        streak.x += streak.speed * dt;
        if (streak.x > 1.2) {
          streak.x = -0.3;
          streak.y = Math.random();
        }
        const sx = streak.x * w;
        const sy = streak.y * h;
        const len = streak.length * w;
        const g = ctx.createLinearGradient(sx - len, sy, sx, sy);
        g.addColorStop(0, "rgba(185, 205, 255, 0)");
        g.addColorStop(0.8, `rgba(225, 235, 255, ${streak.alpha})`);
        g.addColorStop(1, "rgba(255, 246, 223, 0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx - len, sy);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      });
    };

    const frame = (now: number) => {
      const dt = Math.min(now - last, 60);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const start = () => {
      if (running) return;
      if (!activeRef.current || calmRef.current || visibleRef.current === false || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const update = () => {
      if (!activeRef.current || calmRef.current || visibleRef.current === false || document.hidden) {
        stop();
        return;
      }
      start();
    };
    updateRef.current = update;

    const onCalm = (event: Event) => {
      calmRef.current = (event as CustomEvent<boolean>).detail === true;
      update();
    };
    const onVisibility = () => update();

    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      update();
    });
    const ro = new ResizeObserver(resize);

    io.observe(canvas);
    ro.observe(canvas);
    window.addEventListener("realm-calm", onCalm);
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", update);

    if (reduced.matches) {
      calmRef.current = true;
    }
    resize();
    update();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("realm-calm", onCalm);
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return <canvas ref={canvasRef} className="universe-field" aria-hidden="true" />;
}
