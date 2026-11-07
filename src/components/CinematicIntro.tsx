import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./CinematicIntro.css";

interface CinematicIntroProps {
  onComplete: () => void;
}

const MUSIC_VOLUME = 0.65;
const VIDEO_READY_TIMEOUT_MS = 4000;

/** Splits text into individually animatable letters (no paid GSAP plugin needed). */
const Letters = ({ text }: { text: string }) => (
  <>
    {text.split("").map((char, i) => (
      <span className="letter" key={`${char}-${i}`} aria-hidden="true">
        {char === " " ? "\u00A0" : char}
      </span>
    ))}
  </>
);

/** Resolves when the video can play, or after a timeout / error (never blocks the intro). */
const waitForVideo = (video: HTMLVideoElement, timeoutMs: number) =>
  new Promise<void>((resolve) => {
    if (video.readyState >= 3) {
      resolve();
      return;
    }
    let settled = false;
    let timer = 0;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      video.removeEventListener("canplay", finish);
      video.removeEventListener("error", finish);
      resolve();
    };
    timer = window.setTimeout(finish, timeoutMs);
    video.addEventListener("canplay", finish);
    video.addEventListener("error", finish);
    video.load();
  });

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const introRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const callRef = useRef<HTMLDivElement>(null);
  const firstVideoRef = useRef<HTMLVideoElement>(null);
  const secondVideoRef = useRef<HTMLVideoElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Always call the latest onComplete without restarting the animation
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const completedRef = useRef(false);
  const endingRef = useRef(false);
  const volumeRef = useRef({ v: 0 });

  const [soundEnabled, setSoundEnabled] = useState(false);

  const applyVolume = useCallback(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = Math.min(1, Math.max(0, volumeRef.current.v));
  }, []);

  const toggleSound = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || endingRef.current) return;

    gsap.killTweensOf(volumeRef.current);

    if (soundEnabled) {
      setSoundEnabled(false);
      gsap.to(volumeRef.current, {
        v: 0,
        duration: 0.6,
        onUpdate: applyVolume,
        onComplete: () => audio.pause(),
      });
      return;
    }

    try {
      volumeRef.current.v = 0;
      applyVolume();
      await audio.play();
      setSoundEnabled(true);
      gsap.to(volumeRef.current, {
        v: MUSIC_VOLUME,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: applyVolume,
      });
    } catch (error) {
      console.warn("Audio playback blocked or failed:", error);
    }
  }, [soundEnabled, applyVolume]);

  // ---------- Floating golden dust (canvas) ----------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let last = performance.now();

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.7 + 0.4,
      vx: (Math.random() - 0.5) * 0.00005,
      vy: -(Math.random() * 0.00012 + 0.00003),
      a: Math.random() * 0.5 + 0.15,
      tw: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.tw += dt * 0.002;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;

        const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw));
        const px = p.x * width;
        const py = p.y * height;
        const g = ctx.createRadialGradient(px, py, 0, px, py, p.r * 4);
        g.addColorStop(0, `rgba(255, 238, 200, ${alpha})`);
        g.addColorStop(1, "rgba(255, 238, 200, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // ---------- Main cinematic timeline ----------
  useEffect(() => {
    const intro = introRef.current;
    const title = titleRef.current;
    const call = callRef.current;
    const firstVideo = firstVideoRef.current;
    const secondVideo = secondVideoRef.current;
    const aura = auraRef.current;
    const audio = audioRef.current;
    const canvas = canvasRef.current;

    if (!intro || !title || !call || !firstVideo || !secondVideo || !aura || !canvas) return;

    const volumeState = volumeRef.current;

    let cancelled = false;
    let timeline: gsap.core.Timeline | null = null;

    completedRef.current = false;
    endingRef.current = false;

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    };

    const fadeAudioOut = (duration: number) => {
      endingRef.current = true;
      gsap.killTweensOf(volumeState);
      gsap.to(volumeState, {
        v: 0,
        duration,
        ease: "power2.inOut",
        onUpdate: applyVolume,
        onComplete: () => audio?.pause(),
      });
    };

    const all = <T extends Element>(root: Element, selector: string) =>
      Array.from(root.querySelectorAll<T>(selector));

    // --- Title elements ---
    const eyebrow = title.querySelector(".title-eyebrow");
    const asmaWord = title.querySelector(".title-asma");
    const hananWord = title.querySelector(".title-hanan");
    const asmaLetters = all(title, ".title-asma .letter");
    const hananLetters = all(title, ".title-hanan .letter");
    const portfolio = title.querySelector(".title-portfolio");
    const realm = title.querySelector(".title-realm");
    const divider = title.querySelector(".title-divider");
    const tagline = title.querySelector(".title-tagline");
    const lightSweep = title.querySelector(".title-light-sweep");

    // --- "Let's get into my realm" elements ---
    const callWords = all(call, ".call-word");
    const realmLetters = all(call, ".call-realm .letter");
    const callGlow = call.querySelector(".call-glow");

    // --- Overlay elements ---
    const bars = all(intro, ".letterbox");
    const flash = intro.querySelector(".intro-flash");
    const flareName = intro.querySelector(".flare-name");
    const flareRealm = intro.querySelector(".flare-realm");

    const smallLines = [eyebrow, portfolio, realm, tagline].filter(Boolean) as Element[];
    const allTitleParts = [eyebrow, portfolio, realm, divider, tagline].filter(Boolean) as Element[];

    // ---------- Initial state ----------
    gsap.set(intro, { opacity: 1 });
    gsap.set([firstVideo, secondVideo], { opacity: 0 });
    gsap.set(firstVideo, { scale: 1.14 });
    gsap.set(secondVideo, { scale: 1 });
    gsap.set(canvas, { opacity: 0 });
    gsap.set(bars, { height: "50%" });
    gsap.set([flash, flareName, flareRealm].filter(Boolean) as Element[], { opacity: 0 });
    gsap.set([flareName, flareRealm].filter(Boolean) as Element[], { scaleX: 0 });

    gsap.set(title, { opacity: 1, y: 0, filter: "blur(0px)" });
    gsap.set(allTitleParts, { opacity: 0 });
    gsap.set(smallLines, { y: 25, filter: "blur(5px)" });
    if (divider) gsap.set(divider, { scaleX: 0, transformOrigin: "left center" });
    if (lightSweep) gsap.set(lightSweep, { xPercent: -150, opacity: 0 });

    // Hollywood-style letters: fly in from deep in the screen, blurred
    gsap.set([...asmaLetters, ...hananLetters], {
      opacity: 0,
      z: -700,
      y: 60,
      rotationY: (i: number) => (i % 2 ? 1 : -1) * 60,
      filter: "blur(22px)",
      transformPerspective: 900,
    });
    gsap.set([asmaWord, hananWord].filter(Boolean) as Element[], { letterSpacing: "0.55em" });

    gsap.set(call, { opacity: 1, scale: 1, filter: "blur(0px)" });
    gsap.set(callWords, { opacity: 0, y: 30, filter: "blur(10px)" });
    gsap.set(realmLetters, {
      opacity: 0,
      scale: 2.6,
      filter: "blur(26px)",
      transformPerspective: 900,
      rotationX: -40,
    });
    if (callGlow) gsap.set(callGlow, { opacity: 0, scale: 0.4 });

    gsap.set(aura, { opacity: 0, scale: 0.15 });

    const playVideo = (video: HTMLVideoElement) => {
      video.currentTime = 0;
      video.play().catch((error) => console.warn("Video playback issue:", error));
    };

    // Impact = white flash + anamorphic lens-flare streak
    const impact = (
      tl: gsap.core.Timeline,
      flare: Element | null,
      at: number,
      strength = 0.5
    ) => {
      if (flash) {
        tl.to(flash, { opacity: strength, duration: 0.12, ease: "power2.out" }, at)
          .to(flash, { opacity: 0, duration: 1, ease: "power2.out" }, at + 0.12);
      }
      if (flare) {
        tl.fromTo(
          flare,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.7, ease: "power4.out" },
          at
        ).to(flare, { opacity: 0, duration: 1.6, ease: "power2.in" }, at + 0.7);
      }
    };

    const build = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      timeline = gsap.timeline({ onComplete: finish });
      const tl = timeline;

      // ===== ACT 1 — OPENING =====
      tl.call(() => playVideo(firstVideo), undefined, 0)
        .to(bars, { height: "9vh", duration: 2.6, ease: "power3.inOut" }, 0)
        .to(canvas, { opacity: 1, duration: 3 }, 0.4)
        .to(firstVideo, { opacity: 1, duration: 2.8, ease: "power2.inOut" }, 0.4)
        .fromTo(
          firstVideo,
          { scale: 1.14 },
          { scale: 1.02, duration: 13.5, ease: "none" },
          0
        );

      // ===== ACT 2 — THE NAME REVEAL =====
      tl.to(eyebrow, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.4, ease: "power2.out" }, 2.2)
        // tracking slowly tightens while the letters land (classic title-sequence feel)
        .to([asmaWord, hananWord], { letterSpacing: "0.1em", duration: 5.5, ease: "power2.out" }, 3.2)
        .to(
          asmaLetters,
          {
            opacity: 1, z: 0, y: 0, rotationY: 0, filter: "blur(0px)",
            duration: 2.4, ease: "power4.out",
            stagger: { each: 0.14, from: "center" },
          },
          3.2
        )
        .to(
          hananLetters,
          {
            opacity: 1, z: 0, y: 0, rotationY: 0, filter: "blur(0px)",
            duration: 2.4, ease: "power4.out",
            stagger: { each: 0.12, from: "center" },
          },
          3.9
        );

      impact(tl, flareName, 5.1, 0.45);

      tl.to(portfolio, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5, ease: "power3.out" }, 6.2)
        .to(realm, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5, ease: "power2.out" }, 6.8)
        .to(divider, { opacity: 1, scaleX: 1, duration: 1.5, ease: "power3.inOut" }, 7.3)
        .to(tagline, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.3, ease: "power2.out" }, 7.9)
        // silver light sweep over the finished title
        .to(lightSweep, { opacity: 1, xPercent: 260, duration: 2.2, ease: "power2.inOut" }, 9)
        .to(lightSweep, { opacity: 0, duration: 0.5 }, 10.9);

      // ===== ACT 3 — SECOND VIDEO + "LET'S GET INTO MY REALM" =====
      tl.to(title, { opacity: 0, y: -35, filter: "blur(12px)", duration: 1.8, ease: "power3.in" }, 11.8)
        .call(() => playVideo(secondVideo), undefined, 12)
        .to(secondVideo, { opacity: 1, duration: 3, ease: "power2.inOut" }, 12)
        .to(firstVideo, { opacity: 0, duration: 3, ease: "power2.inOut" }, 12)
        .fromTo(
          secondVideo,
          { scale: 1 },
          { scale: 1.1, duration: 14, ease: "none" },
          12
        )
        .to(callGlow, { opacity: 1, scale: 1, duration: 2.5, ease: "power2.out" }, 14)
        .to(
          callWords,
          {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: 1.3, ease: "power3.out", stagger: 0.3,
          },
          14.2
        )
        .to(
          realmLetters,
          {
            opacity: 1, scale: 1, rotationX: 0, filter: "blur(0px)",
            duration: 1.7, ease: "power4.out", stagger: { each: 0.15, from: "start" },
          },
          15.4
        );

      impact(tl, flareRealm, 16.5, 0.55);

      // ===== ACT 4 — PORTAL EXIT =====
      tl.to(call, { opacity: 0, scale: 1.18, filter: "blur(14px)", duration: 1.8, ease: "power3.in" }, 20.5)
        .to(aura, { opacity: 1, scale: 1, duration: 2, ease: "power3.out" }, 21)
        .call(() => fadeAudioOut(3), undefined, 23.4)
        .to(aura, { scale: 8, opacity: 0, duration: 2.5, ease: "power3.in" }, 23.8)
        .to(intro, { opacity: 0, duration: 1.5, ease: "power2.inOut" }, 25.2);

      if (reduced) tl.timeScale(2);
    };

    // Wait (briefly) for the first video so the opening never stutters
    waitForVideo(firstVideo, VIDEO_READY_TIMEOUT_MS).then(() => {
      if (!cancelled) build();
    });
    secondVideo.load();

    return () => {
      cancelled = true;
      timeline?.kill();
      gsap.killTweensOf([
        intro, title, call, aura, canvas, firstVideo, secondVideo, volumeState,
        ...bars, ...asmaLetters, ...hananLetters, ...realmLetters, ...callWords,
        ...allTitleParts,
        ...([flash, flareName, flareRealm, callGlow, lightSweep].filter(Boolean) as Element[]),
        ...([asmaWord, hananWord].filter(Boolean) as Element[]),
      ]);
      firstVideo.pause();
      secondVideo.pause();
      audio?.pause();
    };
  }, [applyVolume]);

  return (
    <div className="cinematic-intro" ref={introRef} role="presentation">
      <audio ref={audioRef} src="/audio/eternal-realm.mp3" preload="auto" loop />

      <button
        type="button"
        className={`sound-enable ${soundEnabled ? "is-on" : ""}`}
        onClick={toggleSound}
        aria-pressed={soundEnabled}
      >
        {soundEnabled ? "SOUND ON" : "ENTER THE REALM · SOUND"}
      </button>

      <video
        ref={firstVideoRef}
        className="intro-video intro-video-one"
        src="/videos/asma-cinematic.mp4"
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
      />

      <video
        ref={secondVideoRef}
        className="intro-video intro-video-two"
        src="/videos/asma-walk.mp4"
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
      />

      <div className="intro-atmosphere" />
      <canvas className="intro-dust" ref={canvasRef} />

      {/* ACT 2 — NAME REVEAL */}
      <div className="intro-title intro-title-side" ref={titleRef} aria-label="Asma Hanan Portfolio">
        <p className="title-eyebrow">THE WORLD OF</p>

        <h1 className="title-main">
          <span className="title-asma word-line">
            <Letters text="ASMA" />
          </span>
          <span className="title-hanan word-line">
            <Letters text="HANAN" />
          </span>
        </h1>

        <p className="title-portfolio">PORTFOLIO</p>
        <p className="title-realm">AN ETERNAL REALM</p>
        <div className="title-divider" />
        <p className="title-tagline">DREAM. DEVELOP. DESIGN.</p>
        <div className="title-light-sweep" />
      </div>

      {/* ACT 3 — LET'S GET INTO MY REALM */}
      <div className="intro-call" ref={callRef} aria-label="Let's get into my realm">
        <div className="call-glow" />
        <p className="call-small">
          <span className="call-word">LET&apos;S</span>
          <span className="call-word">GET</span>
          <span className="call-word">INTO</span>
          <span className="call-word">MY</span>
        </p>
        <h2 className="call-realm">
          <Letters text="REALM" />
        </h2>
      </div>

      {/* CINEMA OVERLAYS */}
      <div className="intro-flare flare-name" />
      <div className="intro-flare flare-realm" />
      <div className="intro-flash" />
      <div className="intro-grain" />
      <div className="letterbox letterbox-top" />
      <div className="letterbox letterbox-bottom" />

      {/* AURA PORTAL */}
      <div className="intro-aura" ref={auraRef}>
        <div className="aura-ring aura-ring-one" />
        <div className="aura-ring aura-ring-two" />
        <div className="aura-ring aura-ring-three" />
      </div>
    </div>
  );
}