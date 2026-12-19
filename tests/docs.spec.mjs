import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readdirSync, existsSync } from "node:fs";

// Accessibility scan of the gallery: home, every system page and every example, light and dark.
const systemsDir = new URL("../systems/", import.meta.url);
const systems = readdirSync(systemsDir).filter((n) => existsSync(new URL(`${n}/DESIGN.md`, systemsDir)));
const examples = systems.flatMap((n) => {
  const dir = new URL(`../docs/src/pages/systems/${n}/examples/`, import.meta.url);
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".astro")).map((f) => `systems/${n}/examples/${f.replace(".astro", "")}/`) : [];
});
const paths = ["", ...systems.map((n) => `systems/${n}/`), ...examples];

for (const theme of ["light", "dark"]) {
  for (const path of paths) {
    test(`accessibility · ${theme} · /${path}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      await page.addInitScript((t) => { try { localStorage.setItem("lk-theme", t); } catch (e) {} }, theme);
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      const summary = results.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help} → ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
      expect(summary, summary.join("\n")).toEqual([]);
    });
  }
}
