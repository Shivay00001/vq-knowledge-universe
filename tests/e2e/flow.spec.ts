import { expect, test } from "@playwright/test";

// The main flow, at 390x844: open a domain, open a branch, hold the page button,
// write a note, reload, and read the note back.
test("browse, long press, note, reload", async ({ page }) => {
  await page.goto("/");

  // 1. Tap a domain.
  await page.getByRole("link", { name: /Universe & Cosmos/ }).click();
  await expect(page.getByRole("heading", { name: "Universe & Cosmos" })).toBeVisible();

  // 2. Open a branch.
  await page.getByRole("button", { name: "Big Bang Theory", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").getByText("Universe & Cosmos · Cosmology")).toBeVisible();
  const sheetBox = await page.getByRole("dialog").locator("div.anim-sheet").boundingBox();
  expect(sheetBox!.x + sheetBox!.width).toBeLessThanOrEqual(390);

  // 3. Type a note and save it.
  const note = "Check the 1948 steady-state reply.";
  await page.getByLabel("Your note").fill(note);
  await page.getByRole("button", { name: /Save note/ }).click();
  await expect(page.getByRole("button", { name: /Note saved/ })).toBeVisible();

  // 4. Reload and read the note back. The reload keeps the domain page.
  await page.reload();
  await expect(page).toHaveURL(/\/u\/a$/);
  await page.getByRole("button", { name: "Big Bang Theory", exact: true }).click();
  await expect(page.getByLabel("Your note")).toHaveValue(note);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  // 4b. A seeded Hindi note renders in the Devanagari face, inside 390px.
  await page.getByRole("button", { name: /History of Astronomy/ }).click();
  await page.getByRole("button", { name: "Ancient Astronomy", exact: true }).click();
  const hindi = page.getByRole("dialog").locator('p[lang="hi"]');
  await expect(hindi).toBeVisible();
  const hindiFont = await hindi.evaluate((el) => getComputedStyle(el).fontFamily);
  expect(hindiFont).toContain("Noto Serif Devanagari");
  const hindiBox = await hindi.boundingBox();
  expect(hindiBox!.x + hindiBox!.width).toBeLessThanOrEqual(390);
  await page.keyboard.press("Escape");

  // 5. Long press the page button on Today: 500 ms hold adds five pages.
  await page.getByRole("link", { name: "Today" }).click();
  await expect(page.getByTestId("pages-today")).toBeVisible();
  const before = Number((await page.getByTestId("pages-today").innerText()).trim());

  const plus = page.getByTestId("add-page");
  await plus.scrollIntoViewIfNeeded();
  const box = await plus.boundingBox();
  if (!box) throw new Error("The + button has no box");
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(750);
  await page.mouse.up();

  await expect
    .poll(async () => Number((await page.getByTestId("pages-today").innerText()).trim()))
    .toBe(before + 5);

  // A plain click still adds exactly one.
  await plus.click();
  await expect
    .poll(async () => Number((await page.getByTestId("pages-today").innerText()).trim()))
    .toBe(before + 6);

  // 6. No sideways scroll at 390px on Today or on the domain page.
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.goto("/u/a");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
