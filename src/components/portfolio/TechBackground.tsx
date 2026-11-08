import { useEffect, useRef } from "react";

interface ConstellationNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  depth: number;
}

const NODE_COUNT = 90;
const LINK_DISTANCE = 132;
const MOUSE_DISTANCE = 240;

function makeGlowSprite(): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = 64;
  sprite.height = 64;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255, 246, 225, 0.95)");
  gradient.addColorStop(0.18, "rgba(232, 208, 160, 0.65)");
  gradient.addColorStop(0.55, "rgba(216, 197, 162, 0.18)");
  gradient.addColorStop(1, "rgba(216, 197, 162, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return sprite;
}

export default function TechBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const glowSprite = makeGlowSprite();

    let width = 0;
    let height = 0;
    let lastWidth = -1;
    let nodes: ConstellationNode[] = [];
    let mouse: { x: number; y: number } | null = null;
    let raf = 0;
    let lastFrame = performance.now();

    const buildNodes = () => {
      nodes = Array.from({ length: NODE_COUNT }, () => {
        const depth = 0.55 + Math.random() * 0.75;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.09 * depth,
          vy: (Math.random() - 0.5) * 0.09 * depth,
          radius: 0.7 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2,
          depth,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Mobile browser chrome changes height constantly. Only rebuild when width changes.
      if (Math.round(width) !== lastWidth) {
        lastWidth = Math.round(width);
        buildNodes();
      }
      if (reduceMotion.matches) draw(performance.now(), true);
    };

    const draw = (now: number, staticFrame = false) => {
      const delta = Math.min(now - lastFrame, 48);
      lastFrame = now;
      ctx.clearRect(0, 0, width, height);

      if (!staticFrame) {
        for (const node of nodes) {
          node.x += node.vx * delta;
          node.y += node.vy * delta;
          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        }
      }

      const mouseInfluence = (node: ConstellationNode) => {
        if (!mouse) return 0;
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        const distance = Math.hypot(dx, dy);
        return distance < MOUSE_DISTANCE ? 1 - distance / MOUSE_DISTANCE : 0;
      };

      // Constellation links.
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (!a) continue;
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          if (!b) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance > LINK_DISTANCE) continue;

          const closeness = 1 - distance / LINK_DISTANCE;
          const nearMouse = Math.max(mouseInfluence(a), mouseInfluence(b));
          const alpha = closeness * (0.11 + nearMouse * 0.32);
          if (alpha < 0.008) continue;

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(216, 197, 162, ${alpha})`;
          ctx.lineWidth = 0.6 + nearMouse * 0.5;
          ctx.stroke();

          // Small data pulses gliding along a subset of live links.
          if (!staticFrame && (i * 13 + j * 7) % 11 === 0) {
            const progress = (now * 0.00007 + i * 0.19 + j * 0.11) % 1;
            const px = a.x + (b.x - a.x) * progress;
            const py = a.y + (b.y - a.y) * progress;
            const pulseSize = 9 + nearMouse * 8;
            ctx.globalAlpha = 0.35 + closeness * 0.45;
            ctx.drawImage(glowSprite, px - pulseSize / 2, py - pulseSize / 2, pulseSize, pulseSize);
            ctx.globalAlpha = 1;
          }
        }
      }

      // Mouse tethers.
      if (mouse) {
        for (const node of nodes) {
          const distance = Math.hypot(node.x - mouse.x, node.y - mouse.y);
          if (distance > MOUSE_DISTANCE) continue;
          const alpha = (1 - distance / MOUSE_DISTANCE) * 0.32;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(node.x, node.y);
          ctx.strokeStyle = `rgba(200, 185, 222, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Nodes.
      for (const node of nodes) {
        const influence = mouseInfluence(node);
        const twinkle = staticFrame ? 0.78 : 0.65 + Math.sin(now * 0.0013 + node.phase) * 0.25;
        const alpha = Math.min(1, (0.34 + influence * 0.6) * twinkle * node.depth);
        const size = (9 + node.radius * 6 + influence * 14) * node.depth;

        ctx.globalAlpha = alpha;
        ctx.drawImage(glowSprite, node.x - size / 2, node.y - size / 2, size, size);
        ctx.globalAlpha = Math.min(1, alpha + 0.2);
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * node.depth + influence * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(248, 236, 212, 0.9)";
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      draw(now);
      raf = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (raf || reduceMotion.matches) return;
      lastFrame = performance.now();
      raf = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      if (!raf) return;
      window.cancelAnimationFrame(raf);
      raf = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      mouse = { x: event.clientX, y: event.clientY };
    };

    const onPointerLeave = () => {
      mouse = null;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onResize = () => resize();
    const onReducedMotionChange = () => {
      if (reduceMotion.matches) {
        stop();
        draw(performance.now(), true);
      } else {
        start();
      }
    };

    resize();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reduceMotion.addEventListener("change", onReducedMotionChange);
    start();

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceMotion.removeEventListener("change", onReducedMotionChange);
    };
  }, []);

  return (
    <div className="tech-bg" aria-hidden="true">
      <div className="tech-bg-aurora tech-bg-aurora-one" />
      <div className="tech-bg-aurora tech-bg-aurora-two" />
      <div className="tech-bg-aurora tech-bg-aurora-three" />
      <div className="tech-bg-grid" />
      <canvas ref={canvasRef} className="tech-bg-canvas" />
      <div className="tech-bg-vignette" />
    </div>
  );
}
