/**
 * The look of the background scene for each section. The page blends
 * between these as you scroll: day over the water for the intro, sunset
 * for Skills, night for Projects and Experience, dusk over the Margalla
 * hills for Education, and back to daylight for Contact.
 */

type Vec3 = [number, number, number];

export interface Scene {
  top: Vec3;
  mid: Vec3;
  hor: Vec3;
  sea: Vec3;
  seaHi: Vec3;
  /** x, y (0–1, from bottom-left) and radius (fraction of screen height). 0 radius hides it. */
  sun: Vec3;
  sunCol: Vec3;
  glow: number;
  stars: number;
  clouds: number;
  cloudCol: Vec3;
  city: Vec3;
  lights: number;
  land: number;
  landCol: Vec3;
}

export const SCENE_ORDER = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "contact",
] as const;

type SceneId = (typeof SCENE_ORDER)[number];

const hex = (h: string): Vec3 => {
  const n = parseInt(h.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const day: Scene = {
  top: hex("#0a3fa6"),
  mid: hex("#1c63d2"),
  hor: hex("#a9cff2"),
  sea: hex("#0a3c86"),
  seaHi: hex("#d6ebff"),
  sun: [0.835, 0.875, 0.04],
  sunCol: hex("#ffffff"),
  glow: 0.55,
  stars: 0,
  clouds: 0.9,
  cloudCol: hex("#e3efff"),
  city: hex("#4f75b3"),
  lights: 0,
  land: 0,
  landCol: hex("#5b6f52"),
};

export const KEYFRAMES: Record<SceneId, Scene> = {
  home: day,
  about: { ...day, sun: [0.8, 0.8, 0.038], clouds: 1 },
  skills: {
    top: hex("#1e2a5c"),
    mid: hex("#6e4677"),
    hor: hex("#f28a4c"),
    sea: hex("#5b2c45"),
    seaHi: hex("#ffc08a"),
    sun: [0.34, 0.345, 0.045],
    sunCol: hex("#ffb24d"),
    glow: 1.05,
    stars: 0.15,
    clouds: 0.75,
    cloudCol: hex("#f4a37c"),
    city: hex("#4a2c4d"),
    lights: 0.2,
    land: 0,
    landCol: hex("#5b6f52"),
  },
  projects: {
    top: hex("#030b24"),
    mid: hex("#0a1c48"),
    hor: hex("#1d3c78"),
    sea: hex("#05173b"),
    seaHi: hex("#6f8fd8"),
    sun: [0.77, 0.78, 0.026],
    sunCol: hex("#e6efff"),
    glow: 0.38,
    stars: 1,
    clouds: 0.18,
    cloudCol: hex("#2b4377"),
    city: hex("#0a1835"),
    lights: 1,
    land: 0,
    landCol: hex("#5b6f52"),
  },
  experience: {
    top: hex("#081a42"),
    mid: hex("#0f3a68"),
    hor: hex("#2f8597"),
    sea: hex("#0d4a63"),
    seaHi: hex("#86e0d8"),
    sun: [0.86, 0.96, 0.0],
    sunCol: hex("#e6efff"),
    glow: 0.0,
    stars: 0.85,
    clouds: 0.35,
    cloudCol: hex("#2c5f84"),
    city: hex("#103550"),
    lights: 0.8,
    land: 0,
    landCol: hex("#5b6f52"),
  },
  education: {
    top: hex("#26244f"),
    mid: hex("#5b4a7a"),
    hor: hex("#d9a77a"),
    sea: hex("#4a3f62"),
    seaHi: hex("#f3d2a6"),
    sun: [0.62, 0.325, 0.03],
    sunCol: hex("#ffd59a"),
    glow: 0.75,
    stars: 0.45,
    clouds: 0.5,
    cloudCol: hex("#9a85a8"),
    city: hex("#4a3b5a"),
    lights: 0.4,
    land: 1,
    landCol: hex("#55684c"),
  },
  contact: { ...day, sun: [0.82, 0.55, 0.04], glow: 0.6 },
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mix3 = (a: Vec3, b: Vec3, t: number): Vec3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

export function blendScenes(a: Scene, b: Scene, t: number): Scene {
  // The sun/moon fades out and back in rather than sliding across the sky
  // when two scenes place it in very different spots.
  const far = Math.hypot(a.sun[0] - b.sun[0], a.sun[1] - b.sun[1]) > 0.3;
  const sun: Vec3 = far
    ? t < 0.5
      ? [a.sun[0], a.sun[1], a.sun[2] * (1 - t * 2)]
      : [b.sun[0], b.sun[1], b.sun[2] * (t * 2 - 1)]
    : mix3(a.sun, b.sun, t);
  return {
    top: mix3(a.top, b.top, t),
    mid: mix3(a.mid, b.mid, t),
    hor: mix3(a.hor, b.hor, t),
    sea: mix3(a.sea, b.sea, t),
    seaHi: mix3(a.seaHi, b.seaHi, t),
    sun,
    sunCol: t < 0.5 || !far ? mix3(a.sunCol, b.sunCol, far ? 0 : t) : b.sunCol,
    glow: far ? (t < 0.5 ? a.glow * (1 - t * 2) : b.glow * (t * 2 - 1)) : mix(a.glow, b.glow, t),
    stars: mix(a.stars, b.stars, t),
    clouds: mix(a.clouds, b.clouds, t),
    cloudCol: mix3(a.cloudCol, b.cloudCol, t),
    city: mix3(a.city, b.city, t),
    lights: mix(a.lights, b.lights, t),
    land: mix(a.land, b.land, t),
    landCol: mix3(a.landCol, b.landCol, t),
  };
}
