export const width = 1536,
  height = 1152;
export type Point = { x: number; y: number };
export const sites = {
  merchant: { x: 620, y: 540 },
  delegate: { x: 1060, y: 540 },
  host: { x: 620, y: 860 },
  exit: { x: 1450, y: 860 },
};
export type Site = keyof typeof sites;
export const quest = {
  id: "contribution",
  reward: 60,
  objectives: ["delegate", "merchant"] as const,
};
export type Stage =
  | "available"
  | "declined"
  | "accepted"
  | "confirmed"
  | "rewarded"
  | "funded"
  | "finished";
export const target: Record<Stage, Site> = {
  available: "merchant",
  declined: "merchant",
  accepted: "delegate",
  confirmed: "merchant",
  rewarded: "host",
  funded: "exit",
  finished: "exit",
};
export function fresh() {
  return {
    x: 780,
    y: 540,
    stage: "available" as Stage,
    funds: 0,
    treasury: 0,
    supporters: 0,
    readiness: 0,
  };
}
export type State = ReturnType<typeof fresh>;
export function nearby(p: Point) {
  return (Object.keys(sites) as Site[]).find(
    (k) => Math.hypot(p.x - sites[k].x, p.y - sites[k].y) <= 42,
  );
}
export type Action =
  "accept" | "decline" | "confirm" | "claim" | 30 | 60 | "leave";
export function canLeave(guards: readonly { chasing: boolean }[]) {
  return !guards.some((g) => g.chasing);
}

export function act(
  s: State,
  a: Action,
  guards: readonly { chasing: boolean }[],
) {
  if (nearby(s) !== target[s.stage]) return;
  switch (s.stage) {
    case "available":
    case "declined":
      if (a === "accept") s.stage = "accepted";
      if (a === "decline") s.stage = "declined";
      break;
    case "accepted":
      if (a === "confirm") s.stage = "confirmed";
      break;
    case "confirmed":
      if (a === "claim") {
        s.funds += quest.reward;
        s.stage = "rewarded";
      }
      break;
    case "rewarded":
      if ((a === 30 || a === 60) && s.funds >= a) {
        s.treasury += a;
        s.funds -= a;
        s.supporters++;
        s.readiness += a / 3;
        s.stage = "funded";
      }
      break;
    case "funded":
      if (a === "leave" && canLeave(guards)) s.stage = "finished";
  }
}
// Footprints use the bottom centre as their origin.
export const coverObjects = [
  { kind: "rugs", x: 894, y: 763, w: 112, h: 44 },
  { kind: "hayCart", x: 1140, y: 654, w: 90, h: 52 },
] as const;
type Kind =
  | (typeof coverObjects)[number]["kind"]
  | "house"
  | "stall"
  | "tree"
  | "wall"
  | "inn"
  | "committee";
export const blocks: {
  kind: Kind;
  x: number;
  y: number;
  w: number;
  h: number;
}[] = [];
function row(kind: Kind, w: number, h: number, ...points: [number, number][]) {
  for (const [x, y] of points) blocks.push({ kind, x, y, w, h });
}
row(
  "house",
  224,
  128,
  [130, 260],
  [400, 260],
  [930, 235],
  [1390, 285],
  [140, 660],
  [1330, 660],
  [370, 1090],
  [915, 1090],
  [1220, 1090],
);
row("wall", 92, 24, [865, 503]);
row("inn", 254, 128, [1080, 465]);
row("committee", 224, 128, [451, 801]);
row("stall", 130, 66, [534, 480], [348, 493]);
blocks.push(...coverObjects);
row(
  "wall",
  156,
  32,
  [688, 302],
  [221, 801],
  [1302, 465],
  [1170, 735],
  [718, 1090],
  [1444, 735],
);
row(
  "tree",
  35,
  32,
  [282, 354],
  [774, 408],
  [851, 302],
  [1209, 240],
  [1270, 415],
  [182, 457],
  [318, 722],
  [498, 700],
  [755, 765],
  [1040, 742],
  [192, 999],
  [1410, 1013],
  [561, 1020],
  [78, 802],
  [1460, 500],
  [640, 165],
);
// Use the same expanded footprints for contact and movement.
export const footprints = blocks.map((b) => ({
  left: b.x - b.w / 2 - 10,
  right: b.x + b.w / 2 + 10,
  top: b.y - b.h - 6,
  bottom: b.y + 6,
}));
export const contacts = [sites.merchant, sites.delegate, sites.host];
export const contactRadius = 22;
export function blocked(x: number, y: number) {
  return (
    x < 14 ||
    y < 50 ||
    x > width - 14 ||
    y > height - 10 ||
    footprints.some(
      (b) => x > b.left && x < b.right && y > b.top && y < b.bottom,
    ) ||
    contacts.some((p) => Math.hypot(x - p.x, y - p.y) < contactRadius)
  );
}

// Stop exactly at the first contact even if this frame would overshoot it.
function slide(p: Point, axis: "x" | "y", delta: number) {
  if (!delta) return;
  const horizontal = axis === "x";
  const cross = horizontal ? "y" : "x";
  const start = p[axis];
  let end = Math.max(
    horizontal ? 14 : 50,
    Math.min(horizontal ? width - 14 : height - 10, start + delta),
  );
  function clip(lo: number, hi: number) {
    if (start <= lo) end = Math.min(end, lo);
    else if (start >= hi) end = Math.max(end, hi);
  }
  for (const b of footprints) {
    if (horizontal && p.y > b.top && p.y < b.bottom) clip(b.left, b.right);
    if (!horizontal && p.x > b.left && p.x < b.right) clip(b.top, b.bottom);
  }
  for (const npc of contacts) {
    const offset = p[cross] - npc[cross];
    if (Math.abs(offset) >= contactRadius) continue;
    const extent = Math.sqrt(contactRadius ** 2 - offset ** 2) + 1e-9;
    clip(npc[axis] - extent, npc[axis] + extent);
  }
  p[axis] = end;
}
export function move(p: Point, x: number, y: number, ms: number, slow = false) {
  const d =
    ((slow ? 75 : 130) * Math.min(ms, 50)) / 1000 / (Math.hypot(x, y) || 1);
  slide(p, "x", x * d);
  slide(p, "y", y * d);
}
