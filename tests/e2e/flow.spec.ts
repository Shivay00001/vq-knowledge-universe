import { mkdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

mkdirSync("shots", { recursive: true });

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

  // 4. Reload and read the note back. The deep link keeps the note open.
  await page.reload();
  await expect(page).toHaveURL(/\/u\/a\?note=a-cosmology-big-bang-theory$/);
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByLabel("Your note")).toHaveValue(note);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page).toHaveURL(/\/u\/a$/);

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
  await page.getByRole("link", { name: "Today", exact: true }).click();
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

// The full linked flow: home -> domain -> volume -> branch -> note -> back ->
// search -> note, plus reload on a note deep link, at 390x844.
test("linked flow: deep links, back/forward, search, continue reading", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("continue-reading")).toHaveCount(0);

  // Home -> domain.
  await page.getByRole("link", { name: /Universe & Cosmos/ }).click();
  await expect(page).toHaveURL(/\/u\/a$/);

  // Domain -> volume overview through the domain footer link.
  const volLink = page.getByTestId("volume-overview-link");
  await expect(volLink).toContainText("Volume 1");
  await volLink.click();
  await expect(page).toHaveURL(/\/v\/v1#overview$/);
  const overview = page.getByTestId("volume-overview");
  await expect(overview).toBeVisible();
  await expect(overview.locator('p[lang="hi"]')).toBeVisible();
  await page.screenshot({ path: "shots/390-volume-overview.png" });

  // Back returns to the domain.
  await page.goBack();
  await expect(page).toHaveURL(/\/u\/a$/);

  // Domain -> branch -> note opens with a deep-link URL.
  await page.getByRole("button", { name: "Big Bang Theory", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page).toHaveURL(/\/u\/a\?note=a-cosmology-big-bang-theory$/);
  await page.screenshot({ path: "shots/390-domain-note-open.png" });

  // Browser back closes the note; forward opens it again.
  await page.goBack();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page).toHaveURL(/\/u\/a$/);
  await page.goForward();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page).toHaveURL(/\/u\/a$/);

  // Note deep link: open by URL, reload, the note is still open.
  const deepId = "a-history-of-astronomy-ancient-astronomy";
  await page.goto(`/u/a?note=${deepId}`);
  const deepDialog = page.getByRole("dialog");
  await expect(deepDialog).toBeVisible();
  await expect(deepDialog.getByRole("heading", { name: "Ancient Astronomy" })).toBeVisible();
  await expect(deepDialog.locator('p[lang="hi"]')).toBeVisible();
  await page.reload();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").getByRole("heading", { name: "Ancient Astronomy" })).toBeVisible();
  await page.screenshot({ path: "shots/390-note-deeplink-reload.png" });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page).toHaveURL(/\/u\/a$/);

  // Search from the home field.
  await page.goto("/");
  const homeSearch = page.getByLabel("Search the universe");
  await homeSearch.fill("monsoon");
  await homeSearch.press("Enter");
  await expect(page).toHaveURL(/\/search\?q=monsoon$/);
  const hit = page.getByTestId("search-hit").first();
  await expect(hit).toBeVisible();
  await expect(page.getByTestId("search-hit").first()).toContainText(/matched in (name|path|Hindi note)/);
  await page.screenshot({ path: "shots/390-search-results.png" });

  // Clear empty state, then a no-result state.
  const field = page.getByLabel("Search the universe");
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(field).toHaveValue("");
  await expect(page).toHaveURL(/\/search$/);
  await field.fill("zzzznotathing");
  await expect(page.getByTestId("search-empty")).toBeVisible();
  await expect(page.getByTestId("search-empty")).toContainText("Nothing under");

  // A Hindi note word finds the note and says the note matched.
  const noteWord = "ज्ञान";
  await field.fill(noteWord);
  const noteHit = page.locator('[data-testid="search-hit"][data-matched="note"]').first();
  await expect(noteHit).toBeVisible();
  await noteHit.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page).toHaveURL(/\/u\/[a-p]\?note=/);
  await page.screenshot({ path: "shots/390-search-note-open.png" });

  // Back from the note returns to the search results with the query intact.
  await page.goBack();
  await expect(page).toHaveURL(/\/search\?q=/);
  await expect(page.getByLabel("Search the universe")).not.toHaveValue("");
  await expect(page.getByTestId("search-hit").first()).toBeVisible();

  // Home shows the last opened note and its link opens the note again.
  await page.goto("/");
  const cont = page.getByTestId("continue-reading");
  await expect(cont).toBeVisible();
  await expect(cont).toContainText("Continue reading");
  await page.screenshot({ path: "shots/390-home-continue-reading.png" });
  await cont.getByRole("link", { name: /Open note/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page).toHaveURL(/\/u\/[a-p]\?note=/);
});

// Mobile polish: no sideways scroll at 360, 390 and 430; every tap target is at
// least 44x44; Hindi notes stay readable.
test("mobile polish: widths, tap targets, Hindi note", async ({ page }) => {
  // Three widths over 15 routes, plus the deep note and tap-target scans.
  test.setTimeout(120_000);
  const paths = [
    "/",
    "/v",
    "/v/v1",
    "/today",
    "/pipeline",
    "/pipeline/v1/1",
    "/plan",
    "/plan/blueprint",
    "/plan/timeline",
    "/plan/settings",
    "/u/a",
    "/u/a?note=a-history-of-astronomy-ancient-astronomy",
    "/search?q=theory",
    "/privacy",
    "/download",
  ];

  for (const width of [360, 390, 430]) {
    await page.setViewportSize({ width, height: width === 360 ? 640 : 844 });
    for (const path of paths) {
      await page.goto(path);
      await expect(page.locator("main").first()).toBeVisible();
      const sw = await page.evaluate(() =>
        Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
      );
      expect(sw, `${path} at ${width}px`).toBeLessThanOrEqual(width);
    }
  }

  // Deepest note view at 360px: sheet fits, Hindi note is comfortable.
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/u/a?note=a-history-of-astronomy-ancient-astronomy");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const sheet = await dialog.locator("div.anim-sheet").boundingBox();
  expect(sheet!.x).toBeGreaterThanOrEqual(0);
  expect(sheet!.x + sheet!.width).toBeLessThanOrEqual(360);
  const hindi = dialog.locator('p[lang="hi"]').first();
  const style = await hindi.evaluate((el) => {
    const cs = getComputedStyle(el);
    return { family: cs.fontFamily, lineHeight: parseFloat(cs.lineHeight), fontSize: parseFloat(cs.fontSize) };
  });
  expect(style.family).toContain("Noto Serif Devanagari");
  expect(style.lineHeight / style.fontSize).toBeGreaterThanOrEqual(1.7);
  const hindiBox = await hindi.boundingBox();
  expect(hindiBox!.x + hindiBox!.width).toBeLessThanOrEqual(360);
  await page.screenshot({ path: "shots/360-note-open.png" });

  // Every tap target is at least 44x44 at 390px.
  await page.setViewportSize({ width: 390, height: 844 });
  const scan = async (root = "main") =>
    page.evaluate((scope) => {
      const out: { tag: string; text: string; w: number; h: number }[] = [];
      const els = document.querySelectorAll(
        `${scope} a[href], ${scope} button, ${scope} select, ${scope} input, nav a[href], nav button`,
      );
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        if (r.width === 0 || r.height === 0 || cs.visibility === "hidden" || cs.display === "none") continue;
        if (r.width < 43.5 || r.height < 43.5) {
          out.push({
            tag: el.tagName,
            text: (el.textContent || "").trim().slice(0, 30),
            w: Math.round(r.width * 10) / 10,
            h: Math.round(r.height * 10) / 10,
          });
        }
      }
      return out;
    }, root);

  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator("main").first()).toBeVisible();
    expect(await scan(), `tap targets on ${path}`).toEqual([]);
  }

  // Tabs, search clear and the open note sheet controls.
  await page.goto("/");
  const tabs = page.getByRole("navigation", { name: "Main" }).getByRole("link");
  for (let i = 0; i < (await tabs.count()); i += 1) {
    const box = await tabs.nth(i).boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
  await page.getByLabel("Search the universe").fill("monsoon");
  const clear = page.getByRole("button", { name: "Clear search" });
  const clearBox = await clear.boundingBox();
  expect(clearBox!.width).toBeGreaterThanOrEqual(44);
  expect(clearBox!.height).toBeGreaterThanOrEqual(44);

  await page.goto("/u/a?note=a-cosmology-big-bang-theory");
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(await scan('[role="dialog"]')).toEqual([]);
  const close = page.getByRole("dialog").getByRole("button", { name: "Close", exact: true });
  const closeBox = await close.boundingBox();
  expect(closeBox!.width).toBeGreaterThanOrEqual(44);
  expect(closeBox!.height).toBeGreaterThanOrEqual(44);

  // Opening and closing a note keeps the scroll position.
  await page.keyboard.press("Escape");
  await page.goto("/u/a");
  await page.getByRole("button", { name: /History of Astronomy/ }).click();
  const node = page.getByRole("button", { name: "Ancient Astronomy", exact: true });
  await node.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  await node.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect.poll(async () => page.evaluate(() => window.scrollY)).toBe(before);
});

test("PWA: manifest, icons, CSP and offline reading", async ({ page, context }) => {
  await page.goto("/");

  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute("content");
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("object-src 'none'");
  expect(csp).toContain("worker-src 'self'");

  const manifest = await page.evaluate(async () => (await fetch("/manifest.webmanifest")).json());
  expect(manifest.display).toBe("standalone");
  expect(manifest.name).toContain("Knowledge Universe");
  for (const icon of manifest.icons) {
    const res = await page.request.get(icon.src);
    expect(res.status(), icon.src).toBe(200);
  }

  // Open a page, let the service worker take control, then go offline and reload it.
  await page.goto("/u/a");
  await expect(page.getByRole("heading", { name: "Universe & Cosmos" })).toBeVisible();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.goto("/u/a");
  await expect(page.getByRole("heading", { name: "Universe & Cosmos" })).toBeVisible();
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Knowledge Universe" })).toBeVisible();
  await context.setOffline(false);
});

test("download page lists artifacts and hosted links return 200", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Download/ }).first()).toBeVisible();
  await page.getByRole("link", { name: /Download/ }).first().click();
  await expect(page).toHaveURL(/\/download$/);
  await expect(page.locator("main")).toContainText("Install the app");
  await expect(page.getByTestId("download-list").locator("li").first()).toBeVisible();

  // The Play block shows the signed APK and AAB, the graphics and the listing.
  const playBlock = page.getByTestId("play-store-block");
  await expect(playBlock).toBeVisible();
  await expect(playBlock).toContainText("Google Play build");
  await expect(playBlock).toContainText("site.freebuff.knowledgeuniverse");
  await expect(playBlock).toContainText("1.1.0 (2)");
  await expect(playBlock.locator("img").first()).toBeVisible();
  await expect(playBlock.locator('a[href$=".aab"]')).toBeVisible();
  await expect(playBlock.locator('a[href$=".apk"]').first()).toBeVisible();
  const privacyLink = playBlock.getByRole("link", { name: /Privacy policy/ });
  await privacyLink.click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.locator("main")).toContainText("What the app stores");
  await expect(page.locator("main")).toContainText("ऐप क्या रखता है");
  await expect(page.locator("main")).toContainText("Nothing. There is no server");
  await page.goBack();
  await expect(page).toHaveURL(/\/download$/);
  const links = page.getByTestId("download-list").locator("a[download]");
  const count = await links.count();
  for (let i = 0; i < count; i += 1) {
    const href = await links.nth(i).getAttribute("href");
    expect(href).toMatch(/^\/downloads\//);
    const res = await page.request.get(href!);
    expect(res.status(), href!).toBe(200);
    expect(Number(res.headers()["content-length"] ?? (await res.body()).length)).toBeLessThan(25 * 1024 * 1024);
  }
});

test("reduced motion turns page animation off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const duration = await page.locator("main").evaluate((el) => getComputedStyle(el).animationDuration);
  expect(parseFloat(duration)).toBeLessThan(0.01);
});
