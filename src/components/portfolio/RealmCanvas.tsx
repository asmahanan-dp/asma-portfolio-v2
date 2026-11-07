import { useEffect, useRef } from "react";

type Variant = "grid" | "stream" | "network";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Pulse {
  line: number;
  x: number;
  speed: number;
  warm: boolean;
}

const SILVER = "220, 215, 234";
const GOLD = "216, 197, 162";
const CYAN = "120, 190, 220";

/**
 * Subtle technical background for a section.
 * grid: perspective floor | stream: data pulses on fine lines | network: connected nodes.
 * Runs only while visible, pauses in hidden tabs, and freezes in calm / reduced-motion mode.
 */
export default function RealmCanvas({ variant }: { variant: Variant }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let calm = motionQuery.matches || document.documentElement.dataset.calm === "1";
    let visible = false;
    let running = false;
    let raf = 0;
    let last = 0;
    let t = 0;
    let w = 0;
    let h = 0;
    const pointer = { x: -9999, y: -9999 };
    const small = window.innerWidth < 768;

    const nodes: Node[] = Array.from({ length: small ? 16 : 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00004,
      vy: (Math.random() - 0.5) * 0.00004,
    }));
    const LINES = small ? 5 : 8;
    const pulses: Pulse[] = Array.from({ length: LINES }, (_, i) => ({
      line: i,
      x: Math.random(),
      speed: 0.00006 + Math.random() * 0.00012,
      warm: Math.random() > 0.25,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(0);
    };

    const drawGrid = () => {
      const hy = h * 0.3;
      ctx.lineWidth = 1;
      for (let i = -12; i <= 12; i++) {
        ctx.strokeStyle = `rgba(${GOLD}, 0.09)`;
        ctx.beginPath();
        ctx.moveTo(w / 2 + i * 14, hy);
        ctx.lineTo(w / 2 + i * (w / 9), h);
        ctx.stroke();
      }
      const n = 14;
      const off = (t * 0.00005) % 1;
      for (let k = 0; k < n; k++) {
        const p = (k + off) / n;
        const y = hy + (h - hy) * p * p;
        ctx.strokeStyle = `rgba(${SILVER}, ${0.03 + 0.13 * p})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    };

    const drawStream = (dt: number) => {
      ctx.lineWidth = 1;
      pulses.forEach((p) => {
        const y = ((p.line + 1) / (LINES + 1)) * h;
        ctx.strokeStyle = `rgba(${SILVER}, 0.06)`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
        p.x += p.speed * dt;
        if (p.x > 1.15) p.x = -0.15;
        const px = p.x * w;
        const g = ctx.createLinearGradient(px - 140, 0, px, 0);
        const c = p.warm ? GOLD : CYAN;
        g.addColorStop(0, `rgba(${c}, 0)`);
        g.addColorStop(1, `rgba(${c}, 0.6)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(px - 140, y);
        ctx.lineTo(px, y);
        ctx.stroke();
      });
    };

    const drawNetwork = (dt: number) => {
      const reach = 150;
      nodes.forEach((n) => {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > 1) n.vx *= -1;
        if (n.y < 0 || n.y > 1) n.vy *= -1;
      });
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ax = a.x * w;
        const ay = a.y * h;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(ax - b.x * w, ay - b.y * h);
          if (d < reach) {
            ctx.strokeStyle = `rgba(${SILVER}, ${(1 - d / reach) * 0.16})`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(b.x * w, b.y * h);
            ctx.stroke();
          }
        }
        const pd = Math.hypot(ax - pointer.x, ay - pointer.y);
        if (pd < 180) {
          ctx.strokeStyle = `rgba(${GOLD}, ${(1 - pd / 180) * 0.45})`;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(${GOLD}, 0.5)`;
        ctx.fillRect(ax - 1.5, ay - 1.5, 3, 3);
      }
    };

    function render(dt: number) {
      ctx!.clearRect(0, 0, w, h);
      if (variant === "grid") drawGrid();
      else if (variant === "stream") drawStream(dt);
      else drawNetwork(dt);
    }

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      t += dt;
      render(dt);
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const update = () => {
      if (!visible || document.hidden || calm) {
        stop();
        if (calm) render(0);
        return;
      }
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onCalm = (e: Event) => {
      calm = motionQuery.matches || (e as CustomEvent<boolean>).detail === true;
      update();
    };
    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const ro = new ResizeObserver(resize);

    io.observe(canvas);
    ro.observe(canvas);
    window.addEventListener("realm-calm", onCalm);
    document.addEventListener("visibilitychange", update);
    if (variant === "network") {
      parent.addEventListener("pointermove", onPointer);
      parent.addEventListener("pointerleave", onLeave);
    }

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("realm-calm", onCalm);
      document.removeEventListener("visibilitychange", update);
      parent.removeEventListener("pointermove", onPointer);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, [variant]);

  return <canvas className="realm-canvas" ref={ref} aria-hidden="true" />;
}