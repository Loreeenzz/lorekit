import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { allPaths } from "../docs/src/nav.js";

const themes = ["light", "dark"];

async function open(page, path, theme) {
  await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
  await page.addInitScript((t) => { try { localStorage.setItem("lk-theme", t); } catch (e) {} }, theme);
  await page.goto(path);
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
}

for (const theme of themes) {
  for (const path of allPaths) {
    test(`accessibility · ${theme} · /${path}`, async ({ page }) => {
      await open(page, path, theme);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      const summary = results.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help} → ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
      expect(summary, summary.join("\n")).toEqual([]);
    });
  }
}

const componentPaths = allPaths.filter((p) => p.startsWith("components/") || p.startsWith("examples/"));
for (const theme of themes) {
  for (const width of [375, 1440]) {
    for (const path of componentPaths) {
      test(`@visual ${theme} · ${width} · /${path}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await open(page, path, theme);
        await expect(page).toHaveScreenshot(`${path.replace(/\/$/, "").replace(/\//g, "-")}-${theme}-${width}.png`, { fullPage: true });
      });
    }
  }
}
