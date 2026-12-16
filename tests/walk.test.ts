import { expect, it } from "vitest";
import { WalkCycle } from "../src/walk";
import { move } from "../src/world";

it("advances all eight poses by actual distance, including diagonals", () => {
  const cycle = new WalkCycle();
  expect(Array.from({ length: 8 }, () => cycle.step(6, 8))).toEqual([
    1, 2, 3, 4, 5, 6, 7, 0,
  ]);
  expect(cycle.step(-3, 0)).toBe(0);
  expect(cycle.left).toBe(true);
  expect(cycle.step(0, -7)).toBe(1);
  expect(cycle.left).toBe(true);
  expect(cycle.step(1, 0)).toBe(1);
  expect(cycle.left).toBe(false);
});
it("slows with Shift and returns to idle against a wall", () => {
  const cycle = new WalkCycle();
  expect(cycle.step(6.5, 0)).toBe(0);
  expect(cycle.step(6.5, 0)).toBe(1);
  const p = { x: 780, y: 414 };
  move(p, 0, -1, 50);
  expect(cycle.step(0, p.y - 414)).toBeNull();
  expect(cycle.step(3.75, 0)).toBe(0);
  expect(cycle.step(3.75, 0)).toBe(0);
});
