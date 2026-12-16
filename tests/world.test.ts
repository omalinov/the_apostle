import { it, expect } from "vitest";
import {
  act,
  blocks,
  blocked,
  fresh,
  move,
  nearby,
  sites,
  type Site,
} from "../src/world";
it("normalizes diagonals and clamps stalls", () => {
  const s = fresh();
  move(s, 1, 1, 5000);
  expect(Math.hypot(s.x - 780, s.y - 540)).toBeCloseTo(6.5);
  const x = s.x;
  move(s, 1, 0, 40, true);
  expect(s.x - x).toBe(3);
});
it("blocks footprints, boundaries and NPCs, slides along a wall", () => {
  for (const b of blocks) expect(blocked(b.x, b.y - b.h / 2)).toBe(true);
  expect(blocked(0, 500)).toBe(true);
  expect(blocked(620, 540)).toBe(true);
  const p = { x: 690, y: 310 };
  for (let i = 0; i < 10; i++) move(p, 1, -1, 50);
  expect(p.y).toBe(308);
  expect(p.x).toBeGreaterThan(720);
});
it("checks radial distance", () => {
  expect(nearby({ x: 662, y: 540 })).toBe("merchant");
  expect(nearby({ x: 662, y: 541 })).toBeUndefined();
});
it.each([30, 60] as const)(
  "requires visits in order, awards once and allocates %i",
  (amount) => {
    const s = fresh();
    function visit(site: Site) {
      Object.assign(s, sites[site]);
      s.x += 30;
    }
    act(s, "accept", []);
    expect(s.stage).toBe("available");
    visit("exit");
    act(s, "leave", []);
    expect(s.stage).toBe("available");
    visit("merchant");
    act(s, "decline", []);
    expect(s.stage).toBe("declined");
    act(s, "accept", []);
    act(s, "claim", []);
    act(s, "confirm", []);
    expect(s.stage).toBe("accepted");
    visit("delegate");
    act(s, "confirm", []);
    act(s, "claim", []);
    expect(s.funds).toBe(0);
    visit("merchant");
    act(s, "claim", []);
    act(s, "claim", []);
    act(s, amount, []);
    expect(s.funds).toBe(60);
    visit("host");
    act(s, amount, []);
    act(s, amount, []);
    act(s, "leave", []);
    expect(s).toMatchObject({
      stage: "funded",
      treasury: amount,
      funds: 60 - amount,
      supporters: 1,
      readiness: amount / 3,
    });
    visit("exit");
    act(s, "leave", [{ chasing: false }, { chasing: true }]);
    expect(s.stage).toBe("funded");
    act(s, "leave", []);
    expect(s.stage).toBe("finished");
    expect(fresh()).toMatchObject({
      stage: "available",
      treasury: 0,
      funds: 0,
      supporters: 0,
      readiness: 0,
    });
  },
);

it("rechecks proximity when accepting a previously declined offer", () => {
  const s = fresh();
  s.x = sites.merchant.x + 42;
  act(s, "decline", []);
  move(s, 1, 0, 40);
  act(s, "accept", []);
  expect(s.stage).toBe("declined");
  move(s, -1, 0, 40);
  act(s, "accept", []);
  expect(s.stage).toBe("accepted");
});

it("stays at contact when frame durations change", () => {
  const p = { x: 780, y: 418 };
  for (const ms of [50, 50, 50, 50, 16, 50, 8]) {
    move(p, 0, -1, ms);
    expect(p.y).toBe(414);
    expect(blocked(p.x, p.y)).toBe(false);
  }
});
