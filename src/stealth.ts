import { clearWalk, detour, distance } from "./navigation";
import { blocks, coverObjects, type Point } from "./world";

// Approach any exposed edge of the prop, including its sides.
export const shelters = coverObjects.map((object) => ({
  object,
  x: object.x,
  y: object.y + 18,
}));
export function shelterAt(p: Point) {
  return shelters.find(({ object: o }) => {
    const dx = Math.max(0, Math.abs(p.x - o.x) - o.w / 2);
    const dy = Math.max(0, p.y - o.y, o.y - o.h - p.y);
    return Math.hypot(dx, dy) <= 36;
  });
}
function route(...points: [number, number][]) {
  return points.map(([x, y]) => ({ x, y }));
}

export function patrols() {
  const routes = [
    {
      id: "square",
      speed: 70,
      points: route(
        [1075, 620],
        [270, 620],
        [270, 375],
        [690, 375],
        [690, 895],
        [995, 895],
        [995, 670],
      ),
    },
    {
      id: "road",
      speed: 80,
      points: route(
        [930, 315],
        [1400, 315],
        [1400, 495],
        [1200, 495],
        [1200, 675],
        [1300, 675],
        [1300, 810],
        [1480, 810],
        [1480, 920],
        [1010, 920],
        [1010, 640],
        [930, 640],
      ),
    },
  ];
  return routes.map(({ id, speed, points }) => ({
    id,
    speed,
    points,
    ...points[0],
    next: 1,
    facing: Math.atan2(points[1].y - points[0].y, points[1].x - points[0].x),
    walking: false,
    distance: 0,
    seen: false,
    chasing: false,
    suspicion: 0,
    path: [] as Point[],
    goal: undefined as Point | undefined,
  }));
}
type Guard = ReturnType<typeof patrols>[number];
export const halfAngle = 0.42;
const range = 185;
// Intersect the ray with both axis intervals of each solid footprint.
// The rendered fan and the player's exact sight test use the same distances.
export function reach(g: Point, angle: number) {
  const dx = Math.cos(angle),
    dy = Math.sin(angle);
  let nearest = range;
  for (const b of blocks) {
    const left = b.x - b.w / 2 - g.x,
      top = b.y - b.h - g.y;
    if (Math.abs(dx) < 1e-9 && (left > 0 || left + b.w < 0)) continue;
    if (Math.abs(dy) < 1e-9 && (top > 0 || top + b.h < 0)) continue;
    const x1 = Math.abs(dx) < 1e-9 ? -Infinity : left / dx,
      x2 = Math.abs(dx) < 1e-9 ? Infinity : (left + b.w) / dx,
      y1 = Math.abs(dy) < 1e-9 ? -Infinity : top / dy,
      y2 = Math.abs(dy) < 1e-9 ? Infinity : (top + b.h) / dy;
    const enter = Math.max(0, Math.min(x1, x2), Math.min(y1, y2));
    if (enter <= Math.min(Math.max(x1, x2), Math.max(y1, y2)))
      nearest = Math.min(nearest, enter);
  }
  return nearest;
}
export function sees(g: Guard, p: Point) {
  const dx = p.x - g.x,
    dy = p.y - g.y,
    d = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx);
  return (
    d < 1 ||
    (Math.cos(angle - g.facing) >= Math.cos(halfAngle) && d < reach(g, angle))
  );
}
export function alertLevel(n: number) {
  return n >= 100
    ? "caught"
    : n >= 60
      ? "investigating"
      : n >= 25
        ? "curious"
        : "calm";
}
const catchDistance = 18;

function walkTo(g: Guard, target: Point, budget: number) {
  if (clearWalk(g, target)) {
    g.path = [];
    g.goal = undefined;
  } else if (!g.path.length || !g.goal || distance(target, g.goal) > 35) {
    g.path = detour(g, target);
    g.goal = { x: target.x, y: target.y };
  }
  while (g.path.length && distance(g, g.path[0]) < 0.01) g.path.shift();
  const point = g.path[0] ?? target;
  const length = distance(g, point);
  if (!length) return;
  const step = Math.min(budget, length);
  const angle = Math.atan2(point.y - g.y, point.x - g.x);
  const next =
    step === length
      ? point
      : { x: g.x + step * Math.cos(angle), y: g.y + step * Math.sin(angle) };
  if (!clearWalk(g, next)) {
    g.path = [];
    return;
  }
  g.x = next.x;
  g.y = next.y;
  g.facing = angle;
  g.distance += step;
  g.walking = true;
}

export function advance(g: Guard, p: Point, hidden: boolean, ms: number) {
  const dt = Math.min(50, ms) / 1000;
  const sheltered = hidden && !!shelterAt(p);
  g.walking = false;
  g.seen = !sheltered && sees(g, p);
  if (sheltered) g.chasing = false;
  else if (g.seen) g.chasing = true;
  g.suspicion = Math.min(
    99,
    Math.max(0, g.suspicion + dt * (g.chasing ? 35 : sheltered ? -40 : -20)),
  );
  if (g.chasing) {
    walkTo(g, p, 95 * dt);
    if (distance(g, p) <= catchDistance && clearWalk(g, p)) g.suspicion = 100;
    return;
  }
  const waypoint = g.points[g.next];
  walkTo(g, waypoint, g.speed * dt);
  if (distance(g, waypoint) < 0.01) g.next = (g.next + 1) % g.points.length;
}
