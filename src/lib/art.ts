// Build-time port of algonacci/designs braincore/seo/art.js: every line is computed, not drawn by hand.
// Each function returns SVG markup for one composition; paths that animate carry pathLength="1".

export interface Art {
  width: number;
  height: number;
  body: string;
}

type Point = [number, number];
type Hill = [x: number, y: number, sx: number, sy: number, h: number];

const INK = "#8fa6cc";
const ACCENT = "#47b2e4";
const WHITE = "#fff";

const n1 = (v: number) => {
  const r = Math.round(v * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
};
const pts = (p: Point[]) => p.map(([x, y]) => `${n1(x)} ${n1(y)}`).join("L");
const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

// Ramer-Douglas-Peucker keeps the contour shape while dropping redundant grid points.
function simplify(points: Point[], tolerance: number): Point[] {
  if (points.length < 3) return points;
  const [ax, ay] = points[0];
  const [bx, by] = points[points.length - 1];
  const len = Math.hypot(bx - ax, by - ay);
  if (len < 1e-6) {
    // A closed loop has no chord to measure against, so split it at the point farthest from its start.
    let split = 1;
    points.forEach(([x, y], i) => {
      if (Math.hypot(x - ax, y - ay) > Math.hypot(points[split][0] - ax, points[split][1] - ay)) split = i;
    });
    return [...simplify(points.slice(0, split + 1), tolerance).slice(0, -1), ...simplify(points.slice(split), tolerance)];
  }
  let far = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i];
    const d = Math.abs((by - ay) * px - (bx - ax) * py + bx * ay - by * ax) / len;
    if (d > far) [far, index] = [d, i];
  }
  if (far <= tolerance) return [points[0], points[points.length - 1]];
  return [...simplify(points.slice(0, index + 1), tolerance).slice(0, -1), ...simplify(points.slice(index), tolerance)];
}

// Marching squares produces loose segments; joining them lets each contour be drawn as one stroke.
function join(segments: [Point, Point][]): Point[][] {
  const key = ([x, y]: Point) => `${x.toFixed(3)},${y.toFixed(3)}`;
  const ends = new Map<string, number[]>();
  segments.forEach(([a, b], i) => {
    for (const p of [a, b]) ends.set(key(p), [...(ends.get(key(p)) ?? []), i]);
  });
  const used = new Set<number>();
  const lines: Point[][] = [];
  const grow = (line: Point[]) => {
    for (;;) {
      const tail = line[line.length - 1];
      const next = (ends.get(key(tail)) ?? []).find((i) => !used.has(i));
      if (next === undefined) return;
      used.add(next);
      const [a, b] = segments[next];
      line.push(key(a) === key(tail) ? b : a);
    }
  };
  segments.forEach(([a, b], i) => {
    if (used.has(i)) return;
    used.add(i);
    const line: Point[] = [a, b];
    grow(line);
    line.reverse();
    grow(line);
    lines.push(line);
  });
  return lines;
}

function chunks<T>(list: T[], size: number): T[][] {
  if (list.length <= size) return [list];
  const out: T[][] = [];
  for (let i = 0; i < list.length - 1; i += size - 1) out.push(list.slice(i, i + size));
  return out;
}

export interface DescentOptions {
  width: number;
  height: number;
  hills: Hill[];
  start: Point;
  levels?: number;
  cell?: number;
  fade: [from: number, to: number];
  rate?: number;
  dot?: number;
  weight?: number;
}

// Loss surface: every line is one level of the same function, and the dots are real gradient descent steps on it.
export function descent({ width, height, hills, start, levels = 30, cell = 7, fade, rate = 2600, dot = 1, weight = 2 }: DescentOptions): Art {
  const f = (x: number, y: number) => hills.reduce((s, [a, b, sx, sy, h]) => s + h * Math.exp(-(((x - a) / sx) ** 2) - ((y - b) / sy) ** 2), 0);
  const cols = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  const grid = Array.from({ length: rows + 1 }, (_, j) => Array.from({ length: cols + 1 }, (_, i) => f(i * cell, j * cell)));
  const flat = grid.flat();
  const min = Math.min(...flat);
  const max = Math.max(...flat);
  let body = `<g stroke-width="${weight}">`;
  for (let k = 1; k < levels; k++) {
    const level = min + ((max - min) * k) / levels;
    const mix = (a: number, b: number) => (level - a) / (b - a);
    const segments: [Point, Point][] = [];
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const [a, b, c, e] = [grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]];
        const x = i * cell;
        const y = j * cell;
        const p: Point[] = [];
        if (a > level !== b > level) p.push([x + cell * mix(a, b), y]);
        if (b > level !== c > level) p.push([x + cell, y + cell * mix(b, c)]);
        if (e > level !== c > level) p.push([x + cell * mix(e, c), y + cell]);
        if (a > level !== e > level) p.push([x, y + cell * mix(a, e)]);
        for (let n = 0; n + 1 < p.length; n += 2) segments.push([p[n], p[n + 1]]);
      }
    const t = k / levels;
    const stroke = t < 0.42 ? ACCENT : INK;
    const base = 0.95 - t * 0.6;
    for (const line of join(segments)) {
      for (const part of chunks(simplify(line, 0.35), 40)) {
        if (part.length < 2) continue;
        const cx = part.reduce((s, [x]) => s + x, 0) / part.length;
        const opacity = Math.round(base * smooth(fade[0], fade[1], cx) * 100) / 100;
        if (opacity < 0.04) continue;
        body += `<path class="art-line" pathLength="1" d="M${pts(part)}" stroke="${stroke}" stroke-opacity="${opacity}"/>`;
      }
    }
  }
  body += "</g>";
  let [x, y] = start;
  const steps: Point[] = [[x, y]];
  for (let n = 0; n < 400 && steps.length < 12; n++) {
    const gx = (f(x + 1, y) - f(x - 1, y)) / 2;
    const gy = (f(x, y + 1) - f(x, y - 1)) / 2;
    x -= gx * rate;
    y -= gy * rate;
    const last = steps[steps.length - 1];
    if (Math.hypot(x - last[0], y - last[1]) > 12 * dot) steps.push([x, y]);
  }
  body += `<path class="art-route" pathLength="1" d="M${pts(steps)}" stroke="${WHITE}" stroke-width="3"/>`;
  steps.forEach(([a, b], n) => {
    body += `<circle class="art-dot" cx="${n1(a)}" cy="${n1(b)}" r="${(n === steps.length - 1 ? 11 : 6) * dot}" fill="${WHITE}"/>`;
  });
  return { width, height, body };
}

export interface ClassesOptions {
  width: number;
  height: number;
  groups: [x: number, y: number, sx: number, sy: number][][];
  xRange: [number, number];
  yRange: [number, number];
  perCluster?: number;
  spacing?: number;
  seed?: number;
}

// Two classes, and the boundary where a Gaussian classifier is undecided between them.
export function classes({ width, height, groups, xRange, yRange, perCluster = 46, spacing = 22, seed = 11 }: ClassesOptions): Art {
  const random = seeded(seed);
  const normal = () => Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random());
  const density = (group: ClassesOptions["groups"][number], x: number, y: number) =>
    group.reduce((s, [a, b, sx, sy]) => s + Math.exp(-(((x - a) / sx) ** 2 + ((y - b) / sy) ** 2) / 2) / (sx * sy), 0);
  const score = (x: number, y: number) => Math.log(density(groups[0], x, y)) - Math.log(density(groups[1], x, y));
  let body = "";
  for (const margin of [0, -2.2, 2.2]) {
    const line: Point[] = [];
    for (let y = -10; y <= height + 10; y += 4) {
      for (let x = xRange[0]; x < width; x += 1)
        if (score(x, y) > margin && score(x + 1, y) <= margin) {
          line.push([x, y]);
          break;
        }
    }
    const d = `M${pts(simplify(line, 0.4))}`;
    body += margin
      ? `<path class="art-fade" d="${d}" stroke="${WHITE}" stroke-width="2" stroke-opacity="0.45" stroke-dasharray="3 11"/>`
      : `<path class="art-route" pathLength="1" d="${d}" stroke="${WHITE}" stroke-width="4"/>`;
  }
  const all: Point[] = [];
  groups.forEach((group, k) =>
    group.forEach(([a, b, sx, sy]) => {
      let placed = 0;
      for (let n = 0; n < 4000 && placed < perCluster; n++) {
        const x = a + normal() * sx;
        const y = b + normal() * sy;
        const side = score(x, y);
        if (x < xRange[0] || x > xRange[1] || y < yRange[0] || y > yRange[1] || (k ? side > -2.4 : side < 2.4) || all.some(([p, q]) => Math.hypot(p - x, q - y) < spacing)) continue;
        all.push([x, y]);
        placed++;
        body += k
          ? `<circle class="art-dot" cx="${n1(x)}" cy="${n1(y)}" r="7" fill="${ACCENT}"/>`
          : `<circle class="art-dot" cx="${n1(x)}" cy="${n1(y)}" r="6" stroke="#c3d0e6" stroke-width="2.5"/>`;
      }
    }),
  );
  return { width, height, body };
}

export interface SignalsOptions {
  width: number;
  height: number;
  left: number;
  right: number;
  top: number;
  gap: number;
  high?: number;
  seed?: number;
}

// Logic analyser traces: clock, data, PWM and an analogue reading, as seen when debugging a device.
export function signals({ width, height, left, right, top, gap, high = 34, seed = 23 }: SignalsOptions): Art {
  const random = seeded(seed);
  const digital = (base: number, widths: (x: number) => number) => {
    let x = left;
    let up = false;
    let d = `M${x} ${base}`;
    while (x < right) {
      x += widths(x);
      d += `H${n1(Math.min(x, right))}`;
      if (x < right) d += `V${(up = !up) ? base - high : base}`;
    }
    return d;
  };
  const bits = (unit: number) => () => unit * (1 + Math.floor(random() * 4));
  const duty = (x: number) => 0.5 + 0.34 * Math.sin((x - left) / 90);
  let on = false;
  const pwm = (x: number) => ((on = !on), 38 * (on ? 1 - duty(x) : duty(x)));
  const analogue = (base: number) => {
    const line: Point[] = [];
    for (let x = left; x <= right; x += 3) line.push([x, base - high / 2 - 26 * Math.sin((x - left) / 90)]);
    return `M${pts(simplify(line, 0.3))}`;
  };
  const rows = [() => 15, bits(15), bits(30), () => 30, bits(15), pwm, null, bits(30), bits(15)];
  let body = "";
  rows.forEach((widths, n) => {
    const base = top + n * gap;
    if (base > height + high) return;
    const live = widths === null;
    body += live
      ? `<path class="art-route" pathLength="1" d="${analogue(base)}" stroke="${ACCENT}" stroke-width="5"/>`
      : `<path class="art-line" pathLength="1" d="${digital(base, widths)}" stroke="${n === 5 ? WHITE : INK}" stroke-width="2.5"/>`;
  });
  return { width, height, body };
}

export interface MazeOptions {
  width: number;
  height: number;
  n: number;
  cell: number;
  x: number;
  y: number;
  seed?: number;
}

// A real maze (depth-first carve) with its solved route.
export function maze({ width, height, n: N, cell: CELL, x: X, y: Y, seed = 7 }: MazeOptions): Art {
  const random = seeded(seed);
  const id = (i: number, j: number) => j * N + i;
  const open = new Set<string>();
  const from = new Map<number, number | null>([[id(0, 0), null]]);
  const stack: Point[] = [[0, 0]];
  while (stack.length) {
    const [i, j] = stack[stack.length - 1];
    const next = ([[1, 0], [-1, 0], [0, 1], [0, -1]] as Point[])
      .map(([a, b]) => [i + a, j + b] as Point)
      .filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && !from.has(id(a, b)));
    if (!next.length) {
      stack.pop();
      continue;
    }
    const [a, b] = next[Math.floor(random() * next.length)];
    open.add([id(i, j), id(a, b)].sort((p, q) => p - q).join());
    from.set(id(a, b), id(i, j));
    stack.push([a, b]);
  }
  let d = `M${X + CELL} ${Y}H${X + N * CELL}V${Y + (N - 1) * CELL}M${X + N * CELL} ${Y + N * CELL}H${X}V${Y}`;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      if (i + 1 < N && !open.has([id(i, j), id(i + 1, j)].join())) d += `M${X + (i + 1) * CELL} ${Y + j * CELL}v${CELL}`;
      if (j + 1 < N && !open.has([id(i, j), id(i, j + 1)].join())) d += `M${X + i * CELL} ${Y + (j + 1) * CELL}h${CELL}`;
    }
  const route: Point[] = [];
  for (let at: number | null | undefined = id(N - 1, N - 1); at !== null && at !== undefined; at = from.get(at)) route.unshift([X + (at % N) * CELL + CELL / 2, Y + Math.floor(at / N) * CELL + CELL / 2]);
  const exit = X + N * CELL + 22;
  const path = `M${X + CELL / 2} ${Y - 24}L${pts(route)}H${exit}`;
  const body =
    `<path class="art-fade" d="${d}" stroke="${INK}" stroke-width="2.5"/>` +
    `<path class="art-route" pathLength="1" d="${path}" stroke="${ACCENT}" stroke-width="7"/>` +
    `<circle class="art-dot" cx="${exit}" cy="${Y + N * CELL - CELL / 2}" r="10" fill="${WHITE}"/>`;
  return { width, height, body };
}

export interface SyncOptions {
  width: number;
  height: number;
  left: number;
  right: number;
  count?: number;
  spread?: number;
  fade: [number, number];
  seed?: number;
}

// Coupled oscillators (Kuramoto model): out of step on the left, one rhythm on the right.
export function sync({ width, height, left, right, count: N = 27, spread = 1, fade, seed = 29 }: SyncOptions): Art {
  const random = seeded(seed);
  const STEP = 3;
  const span = right - left;
  const phase = Array.from({ length: N }, () => random() * 2 * Math.PI);
  const pace = Array.from({ length: N }, () => (0.036 + (random() - 0.5) * 0.026) * (690 / span));
  const lines: Point[][] = Array.from({ length: N }, () => []);
  const mid = height / 2;
  for (let x = left; x <= right; x += STEP) {
    const ease = smooth(0, 1, (x - left - span * 0.13) / (span * 0.61));
    const re = phase.reduce((s, p) => s + Math.cos(p), 0) / N;
    const im = phase.reduce((s, p) => s + Math.sin(p), 0) / N;
    const order = Math.hypot(re, im);
    const mean = Math.atan2(im, re);
    phase.forEach((p, i) => {
      lines[i].push([x, mid + spread * ((i - (N - 1) / 2) * (19.5 - 11 * ease) + Math.sin(p) * (11 + 46 * ease))]);
      phase[i] = p + STEP * (pace[i] + (0.075 * (690 / span)) * ease * order * Math.sin(mean - p));
    });
  }
  const middle = (N - 1) / 2;
  let body = "";
  lines.forEach((line, i) => {
    if (i === middle) return;
    for (const part of chunks(simplify(line, 0.3), 30)) {
      const cx = part.reduce((s, [x]) => s + x, 0) / part.length;
      const opacity = Math.round((0.85 - Math.abs(i - middle) * 0.035) * smooth(fade[0], fade[1], cx) * 100) / 100;
      if (opacity < 0.04) continue;
      body += `<path class="art-line" pathLength="1" d="M${pts(part)}" stroke="${INK}" stroke-opacity="${opacity}" stroke-width="2"/>`;
    }
  });
  const main = simplify(lines[middle], 0.3);
  for (const part of chunks(main, 400)) {
    const cx = part.reduce((s, [x]) => s + x, 0) / part.length;
    body += `<path class="art-route" pathLength="1" d="M${pts(part)}" stroke="${ACCENT}" stroke-width="5" stroke-opacity="${Math.max(0.35, smooth(fade[0], fade[1], cx))}"/>`;
  }
  return { width, height, body };
}

export interface PapersOptions {
  width: number;
  height: number;
  x: number;
  y: number;
  sheets?: number;
}

// The stack of papers: six sheets, the front one laid out like a two-column paper with a figure.
export function papers({ width, height, x: X, y: Y, sheets = 6 }: PapersOptions): Art {
  const W = 396;
  const H = 640;
  let body = "";
  for (let n = sheets - 1; n >= 0; n--) {
    const x = X + n * 30;
    const y = Y - n * 18;
    const ink = n ? "#6f88b3" : WHITE;
    body += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="4" fill="#223a61" stroke="${ink}" stroke-width="2.5"/>`;
    if (n) continue;
    const text = (a: number, b: number, w: number) => `M${x + a} ${y + b}h${w}`;
    let lines = text(148, 106, 100);
    for (const [k, w] of [140, 134, 140, 128, 140, 136, 92].entries()) lines += text(42, 152 + k * 19, w) + (k < 6 ? text(214, 372 + k * 19, 140) : "");
    for (const [k, w] of [140, 130, 140, 136, 122, 140, 138, 126, 70].entries()) lines += text(42, 304 + k * 19, w);
    body += `<path d="M${x + 78} ${y + 50}h240M${x + 118} ${y + 76}h160" stroke="${WHITE}" stroke-width="9"/>`;
    body += `<path d="${lines}" stroke="${INK}" stroke-width="3"/>`;
    body += `<rect x="${x + 214}" y="${y + 148}" width="140" height="192" rx="2" stroke="${ACCENT}" stroke-width="2.5"/>`;
    for (let r = 1; r <= 5; r++)
      body += `<ellipse cx="${x + 284 + r}" cy="${y + 244 - r * 2}" rx="${r * 9}" ry="${r * 13}" stroke="${ACCENT}" stroke-width="2" transform="rotate(18 ${x + 284} ${y + 244})"/>`;
  }
  return { width, height, body };
}

export interface CommissionOptions {
  width: number;
  height: number;
  cx: number;
  cy: number;
  radius?: number;
}

// One tick per percent of the project value, 15 of them lit.
export function commission({ width, height, cx, cy, radius = 244 }: CommissionOptions): Art {
  const s = radius / 244;
  let lit = "";
  let rest = "";
  for (let n = 0; n < 100; n++) {
    const a = ((n * 3.6 - 90) * Math.PI) / 180;
    const on = n < 15;
    const r = (on ? 190 : 200) * s;
    const d = `M${n1(cx + Math.cos(a) * r)} ${n1(cy + Math.sin(a) * r)}L${n1(cx + Math.cos(a) * radius)} ${n1(cy + Math.sin(a) * radius)}`;
    if (on) lit += d;
    else rest += d;
  }
  const body = `<path d="${rest}" stroke="#6f88b3" stroke-width="${n1(3 * s)}"/><path d="${lit}" stroke="${ACCENT}" stroke-width="${n1(7 * s)}"/>`;
  return { width, height, body };
}
