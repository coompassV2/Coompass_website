export const HERO_VIDEO_VARIANTS = ["A", "B", "C", "E"] as const;

export type HeroVideoVariant = (typeof HERO_VIDEO_VARIANTS)[number];

export type HeroVideoAsset = {
  id: HeroVideoVariant;
  src: string;
  type: "video/mp4";
  width: number;
  height: number;
  frameRate: string;
  durationSeconds: number;
  bytes: number;
};

export const HERO_MEDIA_BASE = "https://7g3odciigzucsw1z.public.blob.vercel-storage.com/hero/v1";

export const HERO_POSTERS = {
  desktop: {
    src: `${HERO_MEDIA_BASE}/C-4.7-desktop.webp`,
    type: "image/webp" as const,
    width: 1600,
    height: 900,
    bytes: 168778,
  },
  mobile: {
    src: `${HERO_MEDIA_BASE}/C-4.7-mobile.webp`,
    type: "image/webp" as const,
    width: 780,
    height: 439,
    bytes: 53796,
  },
};

export const HERO_VIDEOS: Record<HeroVideoVariant, HeroVideoAsset> = {
  A: {
    id: "A",
    src: `${HERO_MEDIA_BASE}/A-1080-crf26.mp4`,
    type: "video/mp4",
    width: 2238,
    height: 1080,
    frameRate: "30000/1001",
    durationSeconds: 27.260567,
    bytes: 9234493,
  },
  B: {
    id: "B",
    src: `${HERO_MEDIA_BASE}/B-1080-crf26.mp4`,
    type: "video/mp4",
    width: 1920,
    height: 1080,
    frameRate: "25/1",
    durationSeconds: 11.64,
    bytes: 1719925,
  },
  C: {
    id: "C",
    src: `${HERO_MEDIA_BASE}/C-1080-crf25.mp4`,
    type: "video/mp4",
    width: 1920,
    height: 1080,
    frameRate: "24/1",
    durationSeconds: 14.375,
    bytes: 5079459,
  },
  E: {
    id: "E",
    src: `${HERO_MEDIA_BASE}/E-1080-crf26.mp4`,
    type: "video/mp4",
    width: 1920,
    height: 1080,
    frameRate: "25/1",
    durationSeconds: 18.96,
    bytes: 5283874,
  },
};

type NetworkInformationLike = {
  saveData?: boolean;
  addEventListener?: (type: "change", listener: () => void) => void;
  removeEventListener?: (type: "change", listener: () => void) => void;
};

function getConnection(): NetworkInformationLike | undefined {
  if (typeof navigator === "undefined") {
    return undefined;
  }
  return (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
}

function mediaQueryMatches(query: string): boolean | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return null;
  }
  try {
    return window.matchMedia(query).matches;
  } catch {
    return null;
  }
}

export function isDesktopVideoEligible(): boolean {
  const wideEnough = mediaQueryMatches("(min-width: 1024px)");
  const canHover = mediaQueryMatches("(hover: hover)");
  const finePointer = mediaQueryMatches("(pointer: fine)");
  const reducedMotion = mediaQueryMatches("(prefers-reduced-motion: reduce)");

  if (wideEnough !== true || canHover !== true || finePointer !== true) {
    return false;
  }
  if (reducedMotion !== false) {
    return false;
  }
  if (getConnection()?.saveData === true) {
    return false;
  }
  return true;
}

export function subscribeHeroEligibility(onStoreChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => undefined;
  }

  const queries = [
    "(min-width: 1024px)",
    "(hover: hover)",
    "(pointer: fine)",
    "(prefers-reduced-motion: reduce)",
  ].map((query) => window.matchMedia(query));

  queries.forEach((query) => query.addEventListener("change", onStoreChange));

  const connection = getConnection();
  connection?.addEventListener?.("change", onStoreChange);
  window.addEventListener("resize", onStoreChange);
  window.addEventListener("orientationchange", onStoreChange);

  return () => {
    queries.forEach((query) => query.removeEventListener("change", onStoreChange));
    connection?.removeEventListener?.("change", onStoreChange);
    window.removeEventListener("resize", onStoreChange);
    window.removeEventListener("orientationchange", onStoreChange);
  };
}

let sessionVariant: HeroVideoVariant | null = null;
let sessionViewTracked = false;
let sessionPausedByUser = false;

export function getSessionHeroVideoVariant(): HeroVideoVariant {
  if (!sessionVariant) {
    sessionVariant = HERO_VIDEO_VARIANTS[Math.floor(Math.random() * HERO_VIDEO_VARIANTS.length)];
  }
  return sessionVariant;
}

export function hasTrackedHeroVideoView(): boolean {
  return sessionViewTracked;
}

export function markHeroVideoViewTracked(): void {
  sessionViewTracked = true;
}

export function getHeroPlaybackPausedByUser(): boolean {
  return sessionPausedByUser;
}

export function setHeroPlaybackPausedByUser(paused: boolean): void {
  sessionPausedByUser = paused;
}
