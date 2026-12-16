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
export function act(s: State, a: Action) {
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
      if (a === "leave") s.stage = "finished";
  }
}
// Footprints use the bottom centre as their origin.
type Kind = "house" | "stall" | "tree" | "wall" | "inn" | "committee";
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
row("inn", 254, 128, [1080, 465]);
row("committee", 224, 128, [451, 801]);
row("stall", 130, 66, [534, 480], [348, 493], [894, 763]);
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
  [1071, 742],
  [192, 999],
  [1410, 1013],
  [561, 1020],
  [78, 802],
  [1460, 500],
  [640, 165],
);
export function blocked(x: number, y: number) {
  return (
    x < 14 ||
    y < 50 ||
    x > width - 14 ||
    y > height - 10 ||
    blocks.some(
      (b) =>
        Math.abs(x - b.x) < b.w / 2 + 10 && y > b.y - b.h - 6 && y < b.y + 6,
    ) ||
    [sites.merchant, sites.delegate, sites.host].some(
      (p) => Math.hypot(x - p.x, y - p.y) < 22,
    )
  );
}
export function move(p: Point, x: number, y: number, ms: number, slow = false) {
  const d =
    ((slow ? 75 : 130) * Math.min(ms, 50)) / 1000 / (Math.hypot(x, y) || 1);
  if (!blocked(p.x + x * d, p.y)) p.x += x * d;
  if (!blocked(p.x, p.y + y * d)) p.y += y * d;
}
