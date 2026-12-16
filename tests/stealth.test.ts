import { it, expect } from "vitest";
import {
  advance,
  alertLevel,
  patrols,
  sees,
  shelters,
  shelterAt,
  reach,
} from "../src/stealth";
import { blocked } from "../src/world";

it("clips vision at the market wall and leaves the side opening visible", () => {
  const g = { ...patrols()[0], x: 900, facing: -Math.PI / 2 };
  expect(reach(g, g.facing)).toBeCloseTo(117);
  expect(sees(g, { x: 900, y: 520 })).toBe(true);
  expect(sees(g, { x: 900, y: 450 })).toBe(false);
  expect(sees(g, { x: 940, y: 450 })).toBe(true);
  expect(sees(g, { x: 900, y: 675 })).toBe(false);
  expect(sees(g, { x: 945, y: 390 })).toBe(false);
});

it("continues after losing sight for over five seconds until H at cover", () => {
  const [g, other] = patrols();
  advance(g, { x: 980, y: 620 }, false, 50);
  expect(g.seen).toBe(true);
  const p = { x: 270, y: 375 };
  for (let i = 0; i < 120; i++) {
    advance(g, p, false, 50);
    expect(g.walking).toBe(true);
    expect(g.seen).toBe(false);
    expect(g.chasing).toBe(true);
    expect(blocked(g.x, g.y)).toBe(false);
  }
  expect(other.chasing).toBe(false);
  advance(g, p, true, 50);
  expect(g.chasing).toBe(true);
  advance(g, shelters[0], false, 50);
  expect(g.chasing).toBe(true);
  advance(g, shelters[0], true, 50);
  expect(g.chasing).toBe(false);
});
it("routes around the rug rack and catches by contact", () => {
  const [g] = patrols();
  advance(g, { x: 980, y: 620 }, false, 50);
  for (let i = 0; i < 200 && g.suspicion < 100; i++) {
    advance(g, { x: 890, y: 810 }, false, 50);
    expect(blocked(g.x, g.y)).toBe(false);
  }
  expect(alertLevel(g.suspicion)).toBe("caught");
});
it("returns both guards to their circuits from either hiding place", () => {
  for (const cover of shelters) {
    expect(shelterAt(cover)).toBe(cover);
    for (const g of patrols()) {
      Object.assign(g, { x: cover.x, y: cover.y, chasing: true });
      const visited = new Set<number>();
      for (let i = 0; i < 1500; i++) {
        advance(g, cover, true, 50);
        expect(g.chasing).toBe(false);
        expect(blocked(g.x, g.y)).toBe(false);
        visited.add(g.next);
      }
      expect(visited.size).toBe(g.points.length);
    }
  }
});
it("covers multiple streets while leaving the starting point safe", () => {
  for (const g of patrols()) {
    const xs: number[] = [],
      ys: number[] = [];
    for (let i = 0; i < 1000; i++) {
      advance(g, { x: 780, y: 540 }, false, 50);
      expect(g.chasing).toBe(false);
      xs.push(g.x);
      ys.push(g.y);
    }
    expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(500);
    expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(500);
  }
});

it("can follow Levski into distant streets without stalling on scenery", () => {
  const destinations = [
    { x: 35, y: 70 },
    { x: 78, y: 940 },
    { x: 430, y: 390 },
    { x: 940, y: 480 },
    { x: 1500, y: 1100 },
    { x: 1460, y: 860 },
    { x: 1500, y: 70 },
    ...shelters,
  ];
  for (const p of destinations) {
    expect(blocked(p.x, p.y)).toBe(false);
    for (const g of patrols()) {
      g.chasing = true;
      for (let i = 0; i < 700 && g.suspicion < 100; i++) {
        advance(g, p, false, 50);
        if (blocked(g.x, g.y)) throw Error("Guard crossed a solid footprint");
      }
      expect(g.suspicion, g.id + " to " + p.x + "," + p.y).toBe(100);
    }
  }
});

it("uses the actual prop edges for collision, shelter access and sight", () => {
  for (const cover of shelters) {
    const { x, y, w, h } = cover.object;
    expect(blocked(x, y - h / 2)).toBe(true);
    expect(shelterAt({ x: x - w / 2 - 14, y: y - h / 2 })).toBe(cover);
    expect(shelterAt({ x, y: y + 37 })).toBeUndefined();
    expect(reach({ x, y: y + 20 }, -Math.PI / 2)).toBeCloseTo(20);
  }
});

it("keeps a safe approach to each prop over full patrol circuits", () => {
  for (const g of patrols()) {
    for (let i = 0; i < 1200; i++) {
      advance(g, { x: 780, y: 540 }, false, 50);
      for (const cover of shelters) {
        for (const dx of [-20, 0, 20]) {
          const p = { x: cover.x + dx, y: cover.y };
          if (sees(g, p))
            throw Error(
              g.id +
                " at " +
                g.x +
                "," +
                g.y +
                " sees " +
                cover.object.kind +
                " at " +
                p.x +
                "," +
                p.y,
            );
        }
      }
    }
  }
});
