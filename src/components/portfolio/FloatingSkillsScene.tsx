import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { SKILL_GROUPS } from "../../data/portfolioData";
import SkillCategory from "./SkillCategory";

const TOTAL_SKILLS = SKILL_GROUPS.reduce(
  (count, group) => count + group.skills.length,
  0
);

/** Small deterministic random so the star field is stable between renders. */
function makeRandom(seed: number) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

/**
 * The universe skill field.
 * Desktop: a real CSS 3D space — clusters sit at different depths, the scroll
 * dollies the camera, the pointer tilts the field and every rectangular plate
 * floats on its own seeded cycle. Mobile and reduced-motion get a clean
 * two-column flat list of the same 49 skills.
 */
export default function FloatingSkillsScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const spaceRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (import.meta.env.DEV && TOTAL_SKILLS !== 49) {
      console.warn(`Realm skills: expected 49, found ${TOTAL_SKILLS}.`);
    }
  }, []);

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    const camera = cameraRef.current;
    const space = spaceRef.current;
    if (!scene || !camera || !space) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const clusters = gsap.utils.toArray<HTMLElement>(".skill-cluster", space);
        const plates = gsap.utils.toArray<HTMLElement>(".skill-plate", space);

        clusters.forEach((cluster, index) => {
          const depth = [0, -120, -70, -180][index] ?? 0;
          const tilt = [0, 2.4, -2.2, 1.4][index] ?? 0;
          gsap.set(cluster, { z: depth, rotationY: tilt });
        });

        plates.forEach((plate) => {
          const depth = Number(plate.dataset.depth ?? 0);
          const tilt = Number(plate.dataset.tilt ?? 0) * 0.35;
          gsap.set(plate, {
            z: depth,
            rotationY: tilt,
            transformOrigin: "50% 50%",
          });
        });

        // slow seeded float, only after the entrance and while on screen
        let active = false;
        let introDone = false;
        let calm = document.documentElement.dataset.calm === "1";
        const floats = plates.map((plate, index) => {
          const seed = makeRandom(index * 97 + 13);
          return gsap.to(plate, {
            y: `+=${4 + seed() * 10}`,
            z: `+=${8 + seed() * 18}`,
            duration: 4.6 + seed() * 3.4,
            delay: -(seed() * 6),
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            paused: true,
          });
        });

        const sync = () => {
          floats.forEach((tween) =>
            introDone && active && !calm ? tween.play() : tween.pause()
          );
        };

        // entrance: plates arrive from deep space once
        gsap.from(plates, {
          opacity: 0,
          z: -520,
          duration: 1.15,
          stagger: { each: 0.011, from: "random" },
          ease: "power3.out",
          scrollTrigger: { trigger: scene, start: "top 78%", once: true },
          onComplete: () => {
            introDone = true;
            sync();
          },
        });

        // camera dolly through the field
        gsap.fromTo(
          camera,
          { z: -340, rotationX: 11 },
          {
            z: 90,
            rotationX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: scene,
              start: "top 90%",
              end: "bottom 18%",
              scrub: 0.7,
            },
          }
        );

        const visibility = ScrollTrigger.create({
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            active = self.isActive;
            sync();
          },
        });

        const onCalm = (event: Event) => {
          calm = (event as CustomEvent<boolean>).detail === true;
          sync();
        };
        window.addEventListener("realm-calm", onCalm);

        // pointer tilt for the whole field
        const rotateX = gsap.quickTo(space, "rotationX", {
          duration: 1.1,
          ease: "power3.out",
        });
        const rotateY = gsap.quickTo(space, "rotationY", {
          duration: 1.1,
          ease: "power3.out",
        });
        const onMove = (event: PointerEvent) => {
          const rect = scene.getBoundingClientRect();
          rotateY(((event.clientX - rect.left) / rect.width - 0.5) * 8);
          rotateX(-((event.clientY - rect.top) / rect.height - 0.5) * 5);
        };
        const onLeave = () => {
          rotateY(0);
          rotateX(0);
        };
        scene.addEventListener("pointermove", onMove);
        scene.addEventListener("pointerleave", onLeave);

        return () => {
          window.removeEventListener("realm-calm", onCalm);
          scene.removeEventListener("pointermove", onMove);
          scene.removeEventListener("pointerleave", onLeave);
          visibility.kill();
          floats.forEach((tween) => tween.kill());
        };
      }
    );

    return () => mm.revert();
  }, []);

  // ambient constellation: straight links and tiny square stars only
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const random = makeRandom(2026);
    const stars = Array.from({ length: 54 }, () => ({
      x: random(),
      y: random(),
      size: random() > 0.82 ? 2 : 1,
      alpha: 0.12 + random() * 0.5,
      drift: 0.000004 + random() * 0.000015,
    }));
    const links = Array.from({ length: 13 }, (_, index) => ({
      a: Math.floor(random() * stars.length),
      b: Math.floor(random() * stars.length),
      alpha: 0.04 + (index % 3) * 0.014,
    }));

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = false;
    let calm = false;
    let visible = true;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    const draw = (dt: number) => {
      context.clearRect(0, 0, width, height);

      context.lineWidth = 1;
      links.forEach((link) => {
        const a = stars[link.a];
        const b = stars[link.b];
        if (!a || !b) return;
        context.strokeStyle = `rgba(190, 214, 255, ${link.alpha})`;
        context.beginPath();
        context.moveTo(a.x * width, a.y * height);
        context.lineTo(b.x * width, b.y * height);
        context.stroke();
      });

      stars.forEach((star) => {
        star.y += star.drift * dt;
        if (star.y > 1.01) star.y = -0.01;
        context.fillStyle = `rgba(236, 240, 255, ${star.alpha})`;
        context.fillRect(star.x * width, star.y * height, star.size, star.size);
      });
    };

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const start = () => {
      if (running || calm || !visible || reduced.matches || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      if (calm || !visible || reduced.matches || document.hidden) stop();
      else start();
    };

    const onCalm = (event: Event) => {
      calm = (event as CustomEvent<boolean>).detail === true;
      sync();
    };
    const onVisibility = () => sync();

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resizeObserver = new ResizeObserver(resize);

    observer.observe(canvas);
    resizeObserver.observe(canvas);
    window.addEventListener("realm-calm", onCalm);
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", sync);

    resize();
    sync();

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("realm-calm", onCalm);
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div
      className="skills-universe"
      ref={sceneRef}
      data-skill-count={TOTAL_SKILLS}
    >
      <canvas className="skills-constellation" ref={canvasRef} aria-hidden="true" />

      <div className="skills-camera" ref={cameraRef}>
        <div className="skills-space" ref={spaceRef}>
          {SKILL_GROUPS.map((group, index) => (
            <SkillCategory key={group.title} group={group} index={index} />
          ))}
        </div>
      </div>

      <p className="skills-count" aria-hidden="true">
        <span>{TOTAL_SKILLS}</span> DISCIPLINES / 04 CLUSTERS / NO RANKINGS
      </p>
    </div>
  );
}
