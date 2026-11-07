/**
 * Gold dust, matching the intro's particles.
 * Drawn as tiny square specks (1–2 px) with no round glows or round shapes.
 */
export function startDust(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  let width = 0;
  let height = 0;
  let raf = 0;
  let running = false;
  let last = performance.now();
  let calm = false;

  const particles = Array.from({ length: 64 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() > 0.82 ? 2 : 1,
    vx: (Math.random() - 0.5) * 0.00005,
    vy: -(Math.random() * 0.00012 + 0.00003),
    a: Math.random() * 0.5 + 0.15,
    tw: Math.random() * Math.PI * 2,
  }));

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.max(1, width * dpr);
    canvas.height = Math.max(1, height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(0);
  };

  const draw = (dt: number) => {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.tw += dt * 0.002;
      if (p.y < -0.02) {
        p.y = 1.02;
        p.x = Math.random();
      }
      if (p.x < -0.02) p.x = 1.02;
      if (p.x > 1.02) p.x = -0.02;
      const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw));
      ctx.fillStyle = `rgba(255, 238, 200, ${alpha})`;
      ctx.fillRect(p.x * width, p.y * height, p.size, p.size);
    }
  };

  const frame = (now: number) => {
    const dt = Math.min(now - last, 50);
    last = now;
    draw(dt);
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (running || calm) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const onCalm = (event: Event) => {
    calm = (event as CustomEvent<boolean>).detail === true;
    if (calm) stop();
    else start();
  };

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("realm-calm", onCalm);
  const observer = new IntersectionObserver(([entry]) =>
    entry.isIntersecting ? start() : stop()
  );
  observer.observe(canvas);

  return () => {
    stop();
    observer.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("realm-calm", onCalm);
  };
}
