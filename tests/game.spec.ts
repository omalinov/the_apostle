import { test, expect } from "@playwright/test";
test("walk through Karlovo", async ({ page }) => {
  test.setTimeout(150000);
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
  await walk("w", "y", 414, -1);
  await expect(page.locator("main")).toHaveAttribute("data-y", "414");
  await walk("s", "y", 570);
  const hud = page.locator("aside");
  // Wait on the westbound market circuit to exercise contact capture.
  await walk("a", "x", 450, -1);
  await walk("s", "y", 617);
  await expect(hud).toContainText("In pursuit", { timeout: 12000 });
  await page.screenshot({ path: "docs/screenshots/watch.png" });
  await expect(panel).toContainText("Caught", { timeout: 10000 });
  await press("Escape");
  await click("Retry checkpoint");
  await expect(hud).toContainText("Nikola");
  // Follow the northern side of the square.
  await walk("d", "x", 1035);
  await expect(hud).not.toContainText("pursuit");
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
  await walk("d", "x", 889);
  await walk("w", "y", 781, -1);
  await expect(hud).toContainText("Rug rack");
  await press("h");
  await expect(hud).toContainText("Hidden");
  await page.screenshot({ path: "docs/screenshots/cover.png" });
  await walk("d", "x", 1000);
  await walk("w", "y", 685, -1);
  await walk("d", "x", 1158);
  await expect(hud).toContainText("Hay cart");
  await press("h");
  await expect(hud).toContainText("Hidden");
  await page.screenshot({ path: "docs/screenshots/hay-cart.png" });
  // Wait under cover until the eastern patrol turns onto the southern street.
  await page.waitForFunction(
    () => {
      const { roadX, roadY } = document.querySelector("main")!.dataset;
      return Number(roadY) >= 910 && Number(roadX) > 1300;
    },
    undefined,
    { timeout: 55000 },
  );
  await walk("a", "x", 1000, -1);
  await walk("s", "y", 790);
  await walk("d", "x", 1430);
  await walk("s", "y", 855);
  // Let the eastern patrol see Levski at the exit on its next lap.
  await page.waitForFunction(
    () => document.querySelector("aside")?.textContent?.includes("In pursuit"),
    undefined,
    { timeout: 60000 },
  );
  await press("e");
  await expect(panel).toContainText("You can’t leave Karlovo during a chase");
  await expect(
    panel.getByRole("button", { name: "Leave Karlovo" }),
  ).toHaveCount(0);
  await click("Back");
  await expect(panel).toContainText("Caught", { timeout: 10000 });
  await click("Retry checkpoint");
  await expect(hud).toContainText("Leave through the east gate");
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

test("Bulgarian capture allows a full restart", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Влез в Карлово" }).click();
  await page.keyboard.down("d");
  await page.waitForFunction(
    () => Number(document.querySelector("main")!.dataset.x) >= 897,
  );
  await page.keyboard.up("d");
  await page.keyboard.down("s");
  await page.waitForFunction(
    () => Number(document.querySelector("main")!.dataset.y) >= 617,
  );
  await page.keyboard.up("s");
  await expect(page.locator("aside")).toContainText("Преследват те", {
    timeout: 12000,
  });
  await expect(page.locator("dialog")).toContainText("Заловен си", {
    timeout: 12000,
  });
  await page.getByRole("button", { name: "Играй отново" }).click();
  await expect(page.locator("main")).toHaveAttribute("data-x", "780");
  await expect(page.locator("aside")).toContainText("Намери Стоян");
  await expect(page.locator("aside")).not.toContainText("Преследват те");
});

test("pursuit survives losing sight and ends at the rug rack", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "English" }).click();
  await page.getByRole("button", { name: "Enter Karlovo" }).click();
  const hud = page.locator("aside");
  async function walk(key: string, axis: string, n: number, sign = 1) {
    await page.keyboard.down(key);
    await page.waitForFunction(
      ([axis, n, sign]) =>
        Number(document.querySelector("main")!.getAttribute("data-" + axis)) *
          Number(sign) >=
        Number(n) * Number(sign),
      [axis, n, sign],
      { timeout: 10000 },
    );
    await page.keyboard.up(key);
  }
  await walk("a", "x", 650, -1);
  await walk("s", "y", 617);
  await expect(hud).toContainText("In pursuit");
  await walk("s", "y", 935);
  await walk("d", "x", 890);
  await walk("w", "y", 781, -1);
  await expect(hud).toContainText("In pursuit");
  await page.keyboard.press("h");
  await expect(hud).toContainText("Hidden");
  await page.keyboard.press("h");
  await expect(hud).not.toContainText("In pursuit");
});
