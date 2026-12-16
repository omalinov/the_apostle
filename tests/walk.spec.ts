import { test, expect } from "@playwright/test";

test("Levski renders eight poses at both speeds and stops against scenery", async ({
  page,
}) => {
  // Sample the Phaser canvas at boot level, without exposing animation state in the game.
  await page.addInitScript(() => {
    const samples = document.createElement("canvas");
    samples.width = 8 * 110;
    samples.height = 2 * 150;
    samples.id = "poses";
    const ctx = samples.getContext("2d")!;
    const seen = [new Set<number>(), new Set<number>()];
    const proto = CanvasRenderingContext2D.prototype;
    proto.drawImage = new Proxy(proto.drawImage, {
      apply(draw, context: CanvasRenderingContext2D, args) {
        const result = Reflect.apply(draw, context, args);
        const [sheet, x, y] = args;
        if (
          sheet instanceof HTMLImageElement &&
          sheet.naturalWidth === 1672 &&
          sheet.naturalHeight === 941
        ) {
          const row = Number(samples.dataset.row || 0);
          const frames = seen[row];
          const key = x + 2000 * y;
          if (!frames.has(key)) {
            const source = context.canvas;
            ctx.drawImage(
              source,
              source.width / 2 - 55,
              source.height / 2 - 128,
              110,
              150,
              frames.size * 110,
              row * 150,
              110,
              150,
            );
            frames.add(key);
            samples.dataset["count" + row] = String(frames.size);
          }
          samples.dataset.draws = String(
            Number(samples.dataset.draws || 0) + 1,
          );
        }
        return result;
      },
    });
    window.addEventListener("DOMContentLoaded", () => {
      samples.hidden = true;
      document.body.append(samples);
    });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Влез в Карлово" }).click();
  const poses = page.locator("#poses");
  await page.keyboard.down("a");
  await page.waitForFunction(
    () => Number(document.querySelector("main")!.dataset.x) <= 680,
  );
  await page.keyboard.up("a");
  await expect(poses).toHaveAttribute("data-count0", "8");
  await poses.evaluate((el) => (el.dataset.row = "1"));
  await page.keyboard.down("Shift");
  await page.keyboard.down("d");

  await page.waitForFunction(
    () => Number(document.querySelector("main")!.dataset.x) >= 780,
  );
  await page.keyboard.up("d");
  await page.keyboard.up("Shift");
  await expect(poses).toHaveAttribute("data-count1", "8");
  await page.keyboard.down("w");
  await expect(page.locator("main")).toHaveAttribute("data-y", "414");
  // Keep W held through several rendered frames at the collision boundary.
  await poses.evaluate(async (el) => {
    const draws = el.dataset.draws;
    for (let i = 0; i < 10; i++) {
      await new Promise(requestAnimationFrame);
      if (
        document.querySelector("main")!.dataset.y !== "414" ||
        el.dataset.draws !== draws
      )
        throw Error("Levski moved or stepped after wall contact");
    }
  });
  await page.keyboard.up("w");
  await poses.evaluate((el) => {
    el.removeAttribute("hidden");
    el.style.cssText = "position:fixed;top:0;left:0;z-index:100";
  });
  await poses.screenshot({ path: "docs/screenshots/levski-steps.png" });
});
