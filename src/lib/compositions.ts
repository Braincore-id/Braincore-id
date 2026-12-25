import { classes, commission, descent, maze, papers, signals, sync, type Art } from "./art.ts";

type Hill = [number, number, number, number, number];

// The banner's loss surface (1200x630) placed into another canvas: same function, new framing.
const BANNER_HILLS: Hill[] = [[905, 330, 250, 190, -2.4], [1130, 70, 190, 150, 1.5], [620, 60, 220, 150, 1.3], [1160, 600, 170, 130, 1.1], [560, 560, 260, 170, 0.9], [760, 190, 90, 70, -0.5]];
const frame = (s: number, dx: number, dy: number): Hill[] => BANNER_HILLS.map(([x, y, sx, sy, h]) => [x * s + dx, y * s + dy, sx * s, sy * s, h]);

const shift = (art: Art, width: number, height: number, dx: number, dy: number): Art => ({
  width,
  height,
  body: `<g transform="translate(${dx} ${dy})">${art.body}</g>`,
});

export interface Pair {
  wide: Art;
  narrow: Art;
}

const cache = new Map<string, unknown>();
const once = <T>(key: string, make: () => T): T => {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key) as T;
};

export const homeHero = (): Pair =>
  once("home", () => ({
    wide: descent({ width: 1440, height: 900, hills: frame(1.3, -156, -30), start: [1232, 123], rate: 4400, dot: 1.15, fade: [460, 980], cell: 8 }),
    narrow: descent({ width: 400, height: 360, hills: frame(0.44, -148, 40), start: [322, 92], rate: 500, dot: 0.6, fade: [-60, 140], levels: 24, cell: 4, weight: 1.4 }),
  }));

export const consultationHero = (): Pair =>
  once("consultation", () => ({
    wide: maze({ width: 760, height: 640, n: 15, cell: 37, x: 112, y: 40 }),
    narrow: maze({ width: 400, height: 340, n: 11, cell: 26, x: 43, y: 40 }),
  }));

export const consultationSlice = (): Art =>
  once("consultation-slice", () => maze({ width: 560, height: 340, n: 13, cell: 37, x: -110, y: -190, seed: 7 }));

export const machineLearningHero = (): Pair =>
  once("ml", () => ({
    wide: shift(classes({ width: 1200, height: 630, groups: [[[760, 210, 92, 66], [650, 420, 66, 60]], [[1010, 400, 84, 88], [1080, 150, 50, 56]]], xRange: [560, 1160], yRange: [40, 568] }), 760, 640, -520, 5),
    narrow: classes({
      width: 400,
      height: 330,
      groups: [[[138, 110, 57, 36], [70, 225, 41, 33]], [[293, 214, 52, 48], [336, 76, 31, 31]]],
      xRange: [16, 384],
      yRange: [18, 312],
      perCluster: 20,
      spacing: 17,
    }),
  }));

export const iotHero = (): Pair =>
  once("iot", () => ({
    wide: signals({ width: 760, height: 640, left: 40, right: 800, top: 96, gap: 57 }),
    narrow: signals({ width: 400, height: 330, left: 0, right: 410, top: 56, gap: 32, high: 20 }),
  }));

export const fdeHero = (): Pair =>
  once("fde", () => ({
    wide: sync({ width: 860, height: 640, left: -40, right: 880, fade: [-40, 260] }),
    narrow: sync({ width: 400, height: 330, left: -10, right: 410, count: 21, spread: 0.55, fade: [-60, 90] }),
  }));

export const publicationHero = (): Pair =>
  once("publication", () => ({
    wide: papers({ width: 640, height: 640, x: 70, y: 150 }),
    narrow: papers({ width: 400, height: 300, x: 20, y: 110, sheets: 5 }),
  }));

export const affiliateHero = (): Pair =>
  once("affiliate", () => ({
    wide: commission({ width: 560, height: 560, cx: 280, cy: 280, radius: 244 }),
    narrow: commission({ width: 320, height: 320, cx: 160, cy: 160, radius: 150 }),
  }));
