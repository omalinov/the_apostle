import { test, expect } from "@playwright/test";
test("walk through Karlovo", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  const press = (key: string) => page.keyboard.press(key);
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  const panel = page.locator("dialog");
  async function walk(key: string, axis: string, n: number, sign = 1) {
    await page.keyboard.down(key);
    await page.waitForFunction(
      ([axis, n, sign]) =>
        Number(document.querySelector("main")!.getAttribute("data-" + axis)) *
          Number(sign) >=
        Number(n) * Number(sign),
      [axis, n, sign],
      { timeout: 15000 },
    );
    await page.keyboard.up(key);
  }
  await click("Влез в Карлово");
  await press("e");
  await expect(panel).toBeHidden();
  await walk("a", "x", 650, -1);
  await press("e");
  await expect(panel).toContainText("60 гроша");
  await page.screenshot({ path: "docs/screenshots/quest-bg.png" });
  await click("Откажи");
  await press("Escape");
  await click("English");
  await click("Back");
  await press("e");
  await click("Accept");
  await press("j");
  await expect(panel).toContainText("Nikola");
  await press("Escape");
  await expect(panel).toBeHidden();
  await walk("d", "x", 780);
  await page.screenshot({ path: "docs/screenshots/karlovo.png" });
  await walk("w", "y", 417, -1);
  await page.waitForTimeout(300);
  await expect(page.locator("main")).toHaveAttribute("data-y", /41[4-9]|420/);
  await walk("s", "y", 538);
  await walk("d", "x", 1035);
  await press("e");
  await click("Take the note");
  await walk("a", "x", 650, -1);
  await press("e");
  await click("Collect donation");
  await press("e");
  await expect(panel).not.toContainText("Collect donation");
  await click("Back");
  await walk("s", "y", 860);
  await press("e");
  await click("30 grosh");
  await page.setViewportSize({ width: 1440, height: 900 });
  await walk("d", "x", 1430);
  await press("e");
  await click("Leave Karlovo");
  await expect(panel).toContainText("Readiness · +10");
  await page.screenshot({ path: "docs/screenshots/result.png" });
  await click("Play again");
  await expect(page.locator("aside")).toContainText("Find Stoyan");
  await expect(page.locator("main")).toHaveAttribute("data-x", "780");
  expect(errors).toEqual([]);
});
