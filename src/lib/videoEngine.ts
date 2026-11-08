/**
 * Shared cinematic video controller.
 * - Only loads a source when the element is within ~one viewport.
 * - Only plays when >= 35% visible (or centred, when requested).
 * - Never plays more than two videos at once (global background + one section).
 * - Pauses everything while the document is hidden.
 * - Never autoplays under prefers-reduced-motion or Save-Data.
 */

type VideoOptions = {
  src: string;
  priority?: number;
  active?: boolean;
  centerOnly?: boolean;
};

type Entry = {
  id: number;
  el: HTMLVideoElement;
  src: string;
  priority: number;
  active: boolean;
  centerOnly: boolean;
  visible: boolean;
  near: boolean;
  sourceSet: boolean;
  failed: boolean;
  playing: boolean;
  ratio: number;
  dispose: () => void;
};

const MAX_PLAYING = 2;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const saveDataEnabled = () => {
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  return connection?.saveData === true;
};

class VideoEngine {
  private entries = new Map<number, Entry>();
  private nextId = 1;
  private frame = 0;
  private started = false;

  register(el: HTMLVideoElement, options: VideoOptions) {
    this.start();
    const id = this.nextId++;

    const entry: Entry = {
      id,
      el,
      src: options.src,
      priority: options.priority ?? 1,
      active: options.active ?? true,
      centerOnly: options.centerOnly ?? false,
      visible: false,
      near: false,
      sourceSet: false,
      failed: false,
      playing: false,
      ratio: 0,
      dispose: () => undefined,
    };

    const onError = () => {
      entry.failed = true;
      el.dataset.failed = "true";
      el.closest(".cine-media")?.classList.add("is-failed");
      console.warn(`[video] Could not load ${entry.src}`);
      this.schedule();
    };

    const onReady = () => {
      el.dataset.ready = "true";
      if (!entry.playing && el.currentTime < 0.05) {
        try {
          el.currentTime = 0.1;
        } catch {
          /* seeking before metadata is harmless */
        }
      }
    };

    const nearObserver = new IntersectionObserver(
      (entries) => {
        const hit = entries[0];
        if (!hit) return;
        entry.near = hit.isIntersecting;
        if (entry.near) this.ensureSource(entry);
        this.schedule();
      },
      { rootMargin: "100% 0px 100% 0px", threshold: 0 },
    );

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const hit = entries[0];
        if (!hit) return;
        entry.visible = hit.isIntersecting && hit.intersectionRatio >= 0.35;
        entry.ratio = hit.intersectionRatio;
        this.schedule();
      },
      { threshold: [0, 0.35, 0.6, 0.9] },
    );

    nearObserver.observe(el);
    viewObserver.observe(el);
    el.addEventListener("error", onError);
    el.addEventListener("loadeddata", onReady);
    el.addEventListener("canplay", onReady);

    entry.dispose = () => {
      nearObserver.disconnect();
      viewObserver.disconnect();
      el.removeEventListener("error", onError);
      el.removeEventListener("loadeddata", onReady);
      el.removeEventListener("canplay", onReady);
      this.pause(entry);
      this.entries.delete(id);
    };

    this.entries.set(id, entry);
    this.schedule();
    return { id, dispose: entry.dispose };
  }

  update(id: number, patch: Partial<Pick<Entry, "active" | "centerOnly" | "priority">>) {
    const entry = this.entries.get(id);
    if (!entry) return;
    if (typeof patch.active === "boolean") entry.active = patch.active;
    if (typeof patch.centerOnly === "boolean") entry.centerOnly = patch.centerOnly;
    if (typeof patch.priority === "number") entry.priority = patch.priority;
    this.schedule();
  }

  private start() {
    if (this.started) return;
    this.started = true;
    document.addEventListener("visibilitychange", this.onVisibility);
    this.schedule();
  }

  private onVisibility = () => {
    if (document.hidden) {
      this.entries.forEach((entry) => this.pause(entry));
    } else {
      this.schedule();
    }
  };

  private ensureSource(entry: Entry) {
    if (entry.sourceSet || entry.failed) return;
    entry.sourceSet = true;
    entry.el.preload = "metadata";
    entry.el.src = entry.src.includes("#") ? entry.src : `${entry.src}#t=0.1`;
    entry.el.load();
  }

  private isCentred(el: HTMLVideoElement) {
    const rect = el.getBoundingClientRect();
    const centre = rect.top + rect.height / 2;
    return Math.abs(centre - window.innerHeight / 2) < window.innerHeight * 0.32;
  }

  private play(entry: Entry) {
    if (entry.failed || !entry.active || document.hidden) return;
    if (prefersReducedMotion() || saveDataEnabled()) return;
    if (!entry.el.currentSrc) this.ensureSource(entry);
    if (!entry.el.paused) {
      entry.playing = true;
      return;
    }
    entry.playing = true;
    entry.el.play().catch(() => {
      entry.playing = false;
      /* Autoplay can be rejected; the first frame remains visible. */
    });
  }

  private pause(entry: Entry) {
    entry.playing = false;
    if (!entry.el.paused) entry.el.pause();
  }

  private schedule() {
    if (this.frame) return;
    this.frame = window.requestAnimationFrame(() => {
      this.frame = 0;
      this.apply();
    });
  }

  private apply() {
    const blocked = document.hidden || prefersReducedMotion() || saveDataEnabled();
    const entries = Array.from(this.entries.values());

    if (blocked) {
      entries.forEach((entry) => this.pause(entry));
      return;
    }

    const eligible = entries
      .filter(
        (entry) =>
          entry.active &&
          entry.visible &&
          !entry.failed &&
          (!entry.centerOnly || this.isCentred(entry.el)),
      )
      .sort((a, b) => b.priority - a.priority || b.ratio - a.ratio)
      .slice(0, MAX_PLAYING);

    const playing = new Set(eligible.map((entry) => entry.id));
    entries.forEach((entry) => {
      if (playing.has(entry.id)) this.play(entry);
      else this.pause(entry);
    });
  }
}

export const videoEngine = new VideoEngine();
