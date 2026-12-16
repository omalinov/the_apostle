import {
  footprints,
  contacts,
  contactRadius,
  blocked,
  width,
  height,
  type Point,
} from "./world";

export function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

// A small static grid over the same solid footprints used for player movement.
// Cardinal neighbours cannot cross a footprint in a single cell.
const pitch = 10;
const columns = Math.ceil(width / pitch);
const cells = columns * Math.ceil(height / pitch);
const position = (id: number) => ({
  x: (id % columns) * pitch,
  y: Math.floor(id / columns) * pitch,
});
const open = Uint8Array.from({ length: cells }, (_, id) => {
  const p = position(id);
  return blocked(p.x, p.y) ? 0 : 1;
});

export function clearWalk(a: Point, b: Point) {
  const dx = b.x - a.x,
    dy = b.y - a.y;
  // Test the whole segment, including narrow corners between frame positions.
  for (const {
    left: minX,
    right: maxX,
    top: minY,
    bottom: maxY,
  } of footprints) {
    if (!dx && (a.x <= minX || a.x >= maxX)) continue;
    if (!dy && (a.y <= minY || a.y >= maxY)) continue;
    const x0 = dx ? (minX - a.x) / dx : -Infinity,
      x1 = dx ? (maxX - a.x) / dx : Infinity;
    const y0 = dy ? (minY - a.y) / dy : -Infinity,
      y1 = dy ? (maxY - a.y) / dy : Infinity;
    if (
      Math.max(0, Math.min(x0, x1), Math.min(y0, y1)) <
      Math.min(1, Math.max(x0, x1), Math.max(y0, y1))
    )
      return false;
  }
  for (const p of contacts) {
    const t = Math.max(
      0,
      Math.min(
        1,
        ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1),
      ),
    );
    if (Math.hypot(a.x + dx * t - p.x, a.y + dy * t - p.y) < contactRadius)
      return false;
  }
  return !blocked(b.x, b.y);
}

function anchor(p: Point) {
  let best = -1,
    nearest = Infinity;
  for (let y = -1; y <= 1; y++)
    for (let x = -1; x <= 1; x++) {
      const id =
        (Math.round(p.y / pitch) + y) * columns + Math.round(p.x / pitch) + x;
      if (!open[id]) continue;
      const q = position(id),
        d = distance(p, q);
      if (d < nearest && clearWalk(p, q)) {
        nearest = d;
        best = id;
      }
    }
  return best;
}

// Breadth-first search is needed only when a direct walk is obstructed.
export function detour(from: Point, to: Point): Point[] {
  const start = anchor(from),
    end = anchor(to);
  if (start < 0 || end < 0) return [];
  const previous = new Int32Array(cells).fill(-1);
  const queue = new Int32Array(cells);
  queue[0] = start;
  previous[start] = start;
  let count = 1;
  for (let i = 0; i < count && previous[end] === -1; i++) {
    const here = queue[i];
    for (const next of [here - 1, here + 1, here - columns, here + columns]) {
      if (!open[next] || previous[next] !== -1) continue;
      previous[next] = here;
      queue[count++] = next;
    }
  }
  if (previous[end] === -1) return [];
  const path: Point[] = [];
  for (let id = end; ; id = previous[id]) {
    path.push(position(id));
    if (id === start) break;
  }
  // Skip grid corners whenever the whole segment is walkable.
  const result: Point[] = [];
  let origin = from;
  for (let i = path.length - 1; i >= 0;) {
    while (i > 0 && clearWalk(origin, path[i - 1])) i--;
    origin = path[i--];
    result.push(origin);
  }
  return result;
}
