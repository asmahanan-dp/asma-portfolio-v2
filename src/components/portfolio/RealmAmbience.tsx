import { useEffect, useRef, useState } from "react";
import { gsap } from "../../lib/gsap";

const AMBIENCE_KEY = "realm-sound";
const AMBIENCE_VOLUME = 0.18;

/**
 * Carries the opening theme into the realm.
 *
 * The cinematic intro already owns the first minute of /audio/eternal-realm.mp3.
 * If the visitor chose sound there, this quietly resumes the same score behind
 * the portfolio and lets them turn it off from the dock. Browsers still require
 * a gesture for a fresh audio element, so a blocked autoplay waits for the
 * first click or key press instead of failing silently.
 */
export default function RealmAmbience() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const volumeRef = useRef({ v: 0 });
  const [on, setOn] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const applyVolume = () => {
      audio.volume = Math.min(1, Math.max(0, volumeRef.current.v));
    };

    const start = async () => {
      try {
        volumeRef.current.v = 0;
        applyVolume();
        await audio.play();
        setOn(true);
        gsap.to(volumeRef.current, {
          v: AMBIENCE_VOLUME,
          duration: 2.4,
          ease: "power2.out",
          onUpdate: applyVolume,
        });
        return true;
      } catch {
        return false;
      }
    };

    let wanted = false;
    try {
      wanted = window.sessionStorage.getItem(AMBIENCE_KEY) === "on";
    } catch {
      wanted = false;
    }

    if (!wanted) return;

    void start().then((played) => {
      if (played) return;
      const retry = () => {
        window.removeEventListener("pointerdown", retry);
        window.removeEventListener("keydown", retry);
        void start();
      };
      window.addEventListener("pointerdown", retry, { once: true });
      window.addEventListener("keydown", retry, { once: true });
    });
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    gsap.killTweensOf(volumeRef.current);

    if (on) {
      setOn(false);
      try {
        window.sessionStorage.removeItem(AMBIENCE_KEY);
      } catch {
        // storage can be unavailable; the toggle still works for this tab
      }
      gsap.to(volumeRef.current, {
        v: 0,
        duration: 0.7,
        ease: "power2.inOut",
        onUpdate: () => {
          audio.volume = Math.min(1, Math.max(0, volumeRef.current.v));
        },
        onComplete: () => audio.pause(),
      });
      return;
    }

    try {
      volumeRef.current.v = 0;
      audio.volume = 0;
      await audio.play();
      setOn(true);
      try {
        window.sessionStorage.setItem(AMBIENCE_KEY, "on");
      } catch {
        // non-fatal
      }
      gsap.to(volumeRef.current, {
        v: AMBIENCE_VOLUME,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          audio.volume = Math.min(1, Math.max(0, volumeRef.current.v));
        },
      });
    } catch {
      setOn(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/eternal-realm.mp3" loop preload="none" />
      <button
        type="button"
        className={`ap-calm ap-ambience${on ? " is-on" : ""}`}
        aria-pressed={on}
        onClick={toggle}
        title="Continue the opening theme as quiet ambience"
      >
        {on ? "AMBIENCE: ON" : "AMBIENCE: OFF"}
      </button>
    </>
  );
}
