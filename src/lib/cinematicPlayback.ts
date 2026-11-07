export type MediaVariant = "desktop" | "mobile" | "poster";

export interface MediaEnvironment {
  width: number;
  reducedMotion: boolean;
  saveData?: boolean;
  deviceMemory?: number;
  hardwareConcurrency?: number;
}

/** Unknown hardware is not assumed to be weak. Avoid relying on user-agent strings. */
export function selectMediaVariant(environment: MediaEnvironment): MediaVariant {
  const lowMemory = environment.deviceMemory !== undefined && environment.deviceMemory <= 2;
  const lowCpu = environment.hardwareConcurrency !== undefined && environment.hardwareConcurrency <= 2;
  if (environment.reducedMotion || environment.saveData || environment.width < 360 || lowMemory || lowCpu) {
    return "poster";
  }
  return environment.width <= 760 ? "mobile" : "desktop";
}

type Video = Pick<HTMLVideoElement, "play" | "pause">;
type PlaybackState = { ratio: number; eligible: boolean; active: boolean };
type RegistrationOptions = {
  priority?: number;
  onPlayingChange?: (playing: boolean) => void;
  onError?: () => void;
};
type Entry = PlaybackState & RegistrationOptions & {
  video: Video;
  failed: boolean;
  attempt: number;
};
export interface VideoRegistration {
  update(state: Partial<PlaybackState>): void;
  retry(): void;
  fail(): void;
  release(): void;
}
type SuspensionSubscription = (notify: (suspended: boolean) => void) => () => void;

/**
 * One owner chooses one visible film. No DOM listeners are installed until a
 * consumer registers, and the last release removes those listeners again.
 */
export class CinematicPlaybackController {
  private entries = new Set<Entry>();
  private selected: Entry | undefined;
  private suspended = false;
  private unsubscribe: (() => void) | undefined;
  private subscribeSuspension: SuspensionSubscription | undefined;

  constructor(subscribeSuspension?: SuspensionSubscription) {
    this.subscribeSuspension = subscribeSuspension;
  }

  register(video: Video, options: RegistrationOptions = {}): VideoRegistration {
    const entry: Entry = {
      video, ...options, ratio: 0, eligible: false, active: true, failed: false, attempt: 0,
    };
    this.entries.add(entry);
    if (this.entries.size === 1 && this.subscribeSuspension) {
      this.unsubscribe = this.subscribeSuspension((value) => {
        this.suspended = value;
        this.reconcile();
      });
    }
    let released = false;
    return {
      update: (state) => {
        if (released) return;
        Object.assign(entry, state);
        this.reconcile();
      },
      retry: () => {
        if (released) return;
        entry.failed = false;
        this.reconcile();
      },
      fail: () => {
        if (released) return;
        entry.failed = true;
        entry.onError?.();
        this.reconcile();
      },
      release: () => {
        if (released) return;
        released = true;
        this.entries.delete(entry);
        entry.video.pause();
        entry.onPlayingChange?.(false);
        this.reconcile();
        if (this.entries.size === 0) {
          this.unsubscribe?.();
          this.unsubscribe = undefined;
          this.suspended = false;
        }
      },
    };
  }

  private reconcile() {
    let winner: Entry | undefined;
    if (!this.suspended) {
      for (const entry of this.entries) {
        if (!entry.eligible || !entry.active || entry.failed || entry.ratio < 0.25) continue;
        if (!winner || (entry.priority ?? 0) > (winner.priority ?? 0) ||
          ((entry.priority ?? 0) === (winner.priority ?? 0) && entry.ratio > winner.ratio)) {
          winner = entry;
        }
      }
    }
    for (const entry of this.entries) {
      if (entry !== winner) {
        entry.video.pause();
        entry.onPlayingChange?.(false);
      }
    }
    if (winner === this.selected) return;
    this.selected = winner;
    if (!winner) return;
    const entry = winner;
    const attempt = ++entry.attempt;
    // Set muted on the actual element in the React effect before registration.
    void entry.video.play().then(() => {
      if (this.selected !== entry) entry.video.pause();
      else if (attempt === entry.attempt) entry.onPlayingChange?.(true);
    }).catch(() => {
      if (this.selected !== entry || attempt !== entry.attempt) return;
      entry.failed = true;
      entry.onError?.();
      this.selected = undefined;
      entry.video.pause();
      entry.onPlayingChange?.(false);
      this.reconcile();
    });
  }
}

let sharedController: CinematicPlaybackController | undefined;

/** Lazy: importing foundation code does not change the existing site's behavior. */
export function getCinematicPlaybackController() {
  sharedController ??= new CinematicPlaybackController((notify) => {
    const update = () => notify(document.hidden || document.documentElement.dataset.calm === "1");
    document.addEventListener("visibilitychange", update);
    window.addEventListener("realm-calm", update);
    update();
    return () => {
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("realm-calm", update);
    };
  });
  return sharedController;
}
