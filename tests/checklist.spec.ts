import { expect, test, type Page } from "@playwright/test";

// Home "Sound familiar?" board: ticks light the services they map to, and the headline follows the count.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("gx-consent", JSON.stringify({ v: 1, analytics: false, at: "2026-12-22T00:00:00.000Z" })));
});

const open = async (page: Page) => {
  await page.goto("/");
  const board = page.locator(".pn-board");
  await board.scrollIntoViewIfNeeded();
  return {
    tick: (label: string) => page.getByRole("button", { name: label }),
    board,
    tile: (name: string) => board.locator(".pn-tile").filter({ has: page.getByRole("heading", { name, exact: true }) }),
  };
};

test("starts with nothing ticked and every tile off", async ({ page }) => {
  const c = await open(page);
  await expect(page.getByRole("heading", { level: 2, name: "Tick what sounds like your business." })).toBeVisible();
  await expect(page.getByText("We’ll show you where we’d start. No email needed.")).toBeVisible();
  await expect(c.board).toHaveAttribute("aria-live", "polite");
  await expect(c.board.getByText("Nothing ticked yet")).toBeVisible();
  await expect(c.board.getByText("Tick a few to see where we’d start.")).toBeVisible();
  await expect(c.board.locator(".pn-tile")).toHaveCount(5);
  await expect(c.board.locator(".pn-tile.on")).toHaveCount(0);
  await expect(c.board.locator(".pn-n")).toHaveText(["01", "02", "03", "04", "05"]);
  await expect(c.board.getByRole("link", { name: "Talk it through with us" })).toHaveAttribute("href", "/contact");
});

test("“People visit, but few get in touch” lights Web design and Analytics, each fixing 1 tick", async ({ page }) => {
  const c = await open(page);
  const t = c.tick("People visit, but few get in touch");
  await t.click();
  await expect(t).toHaveAttribute("aria-pressed", "true");
  await expect(c.board.getByText("1 ticked")).toBeVisible();
  await expect(c.board.getByText("Here’s where we’d start.")).toBeVisible();
  for (const name of ["Web design & development", "Analytics & optimisation"]) {
    await expect(c.tile(name)).toHaveClass(/\bon\b/);
    await expect(c.tile(name).locator(".pn-why")).toHaveText("Fixes 1 tick");
  }
  await expect(c.board.locator(".pn-tile.on")).toHaveCount(2);
  // Unticking turns them off again.
  await t.click();
  await expect(t).toHaveAttribute("aria-pressed", "false");
  await expect(c.board.locator(".pn-tile.on")).toHaveCount(0);
});

test("three ticks: “You need the whole engine, not a patch.”, and tiles count every tick they fix", async ({ page }) => {
  const c = await open(page);
  await c.tick("People visit, but few get in touch").click();
  await c.tick("I spend on ads with little to show").click();
  await c.tick("I don’t know what’s actually working").click();
  await expect(c.board.getByText("3 ticked")).toBeVisible();
  await expect(c.board.getByText("You need the whole engine, not a patch.")).toBeVisible();
  await expect(c.tile("Analytics & optimisation").locator(".pn-why")).toHaveText("Fixes 3 ticks");
  await expect(c.tile("Lead generation").locator(".pn-why")).toHaveText("Fixes 1 tick");
  await expect(c.tile("SEO & content")).not.toHaveClass(/\bon\b/);
});

test("works from the keyboard, with a Teal focus ring", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop", "keyboard");
  const c = await open(page);
  const t = c.tick("My website looks outdated");
  await t.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(t).toBeFocused();
  await expect(t).toHaveCSS("outline-color", "rgb(46, 216, 195)");
  await page.keyboard.press("Space");
  await expect(t).toHaveAttribute("aria-pressed", "true");
  await expect(c.tile("Web design & development").locator(".pn-why")).toHaveText("Fixes 1 tick");
});

test("layout: 3 / 2 / 1 tick columns and 5 / 3 / 2 tile columns; no sideways scroll", async ({ page }) => {
  await open(page);
  const cols = (sel: string) => page.locator(sel).evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length);
  const w = page.viewportSize()!.width;
  expect(await cols(".pn-ticks")).toBe(w > 900 ? 3 : w > 600 ? 2 : 1);
  expect(await cols(".pn-tiles")).toBe(w > 1100 ? 5 : w > 600 ? 3 : 2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("lit tiles don't lift", async ({ page }) => {
    const c = await open(page);
    await c.tick("My website looks outdated").click();
    await expect(c.tile("Web design & development")).toHaveClass(/\bon\b/);
    await expect(c.tile("Web design & development")).toHaveCSS("transform", "none");
  });
});
