// Fails when a text color pair drops below 4.5:1 or an icon or control mark below 3:1.
// Checks systems/<name>/tokens.css for every system, light and dark. No dependencies.
import { readFileSync, readdirSync, existsSync } from "node:fs";

const systemsDir = new URL("../systems/", import.meta.url);
const names = readdirSync(systemsDir).filter((n) => existsSync(new URL(`${n}/tokens.css`, systemsDir)));
let failed = 0;

for (const name of names) {
  console.log(`\n${name}`);
  const css = readFileSync(new URL(`${name}/tokens.css`, systemsDir), "utf8");

  function block(selectorStart) {
    const i = css.indexOf(selectorStart);
    if (i < 0) throw new Error(`Block not found: ${selectorStart}`);
    const open = css.indexOf("{", i);
    let depth = 0, j = open;
    for (; j < css.length; j++) {
      if (css[j] === "{") depth++;
      if (css[j] === "}" && --depth === 0) break;
    }
    const vars = {};
    for (const m of css.slice(open + 1, j).matchAll(/(--lk-[\w-]+)\s*:\s*([^;]+);/g)) vars[m[1]] = m[2].trim();
    return vars;
  }

  const light = block(":root {");
  const dark = { ...light, ...block('[data-lk-theme="dark"] {') };
  const auto = { ...light, ...block('[data-lk-theme="auto"] {') };

  function resolve(vars, name, depth = 0) {
    const v = vars[name];
    if (!v) throw new Error(`Missing token ${name}`);
    const m = v.match(/^var\((--lk-[\w-]+)\)$/);
    return m && depth < 5 ? resolve(vars, m[1], depth + 1) : v;
  }
  function rgb(hex) {
    const h = hex.replace("#", "");
    if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`Not a solid hex color: ${hex}`);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  }
  function lum(hex) {
    const [r, g, b] = rgb(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function ratio(a, b) {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  }

  // [foreground, background, minimum, why]
  const pairs = [
    ["--lk-ink", "--lk-page", 4.5, "text"],
    ["--lk-ink", "--lk-tile", 4.5, "text on a card"],
    ["--lk-muted", "--lk-page", 4.5, "supporting text"],
    ["--lk-muted", "--lk-tile", 4.5, "supporting text on a card"],
    ["--lk-muted", "--lk-inset", 4.5, "supporting text in a row"],
    ["--lk-on-button", "--lk-button", 4.5, "primary button label"],
    ["--lk-on-accent", "--lk-accent-solid", 4.5, "coral button label"],
    ["--lk-accent-text", "--lk-page", 4.5, "coral words"],
    ["--lk-accent-text", "--lk-tile", 4.5, "coral words on a card"],
    ["--lk-danger-text", "--lk-page", 4.5, "error text"],
    ["--lk-danger-text", "--lk-tile", 4.5, "error text on a card"],
    ["--lk-success-text", "--lk-tile", 4.5, "success text on a card"],
    ["--lk-danger", "--lk-page", 3, "error outline"],
    ["--lk-line-strong", "--lk-page", 3, "checkbox outline"],
    ["--lk-line-strong", "--lk-tile", 3, "checkbox outline on a card"],
    ["--lk-ink", "--lk-tile", 3, "focus ring on a card"],
    ...["coral", "amber", "lime", "teal", "sky", "indigo", "violet", "pink"].map((t) => [`--lk-tint-${t}`, "--lk-tile", 3, `${t} icon on a tile`]),
    ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => [`--lk-chart-${n}`, "--lk-page", 3, `chart series ${n} on the page`]),
    ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => [`--lk-chart-${n}`, "--lk-tile", 3, `chart series ${n} on a card`]),
  ];

  for (const [theme, vars] of [["light", light], ["dark", dark], ["auto (dark)", auto]]) {
    for (const [fg, bg, min, why] of pairs) {
      const r = ratio(resolve(vars, fg), resolve(vars, bg));
      const ok = r >= min;
      if (!ok) failed++;
      console.log(`${ok ? "pass" : "FAIL"}  ${theme.padEnd(11)} ${r.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} on ${bg}  ${why}`);
    }
  }

  // The dark and auto blocks must stay identical.
  const darkBlock = block('[data-lk-theme="dark"] {');
  const autoBlock = block('[data-lk-theme="auto"] {');
  const drift = Object.keys({ ...darkBlock, ...autoBlock }).filter((k) => darkBlock[k] !== autoBlock[k]);
  if (drift.length) {
    failed++;
    console.log(`FAIL  dark and auto blocks differ: ${drift.join(", ")}`);
  }

}

console.log(failed ? `\n${failed} check(s) failed.` : `\nAll contrast checks passed for ${names.length} system(s).`);
process.exit(failed ? 1 : 0);
