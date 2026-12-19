#!/usr/bin/env node
// lorekit-check: flags styles that bypass a Lorekit system's --lk-* tokens.
// Usage: node check.mjs [project folder]   (defaults to the current folder)
// Also flags Tailwind arbitrary values such as bg-[#fff] or text-[18px] in class attributes.
// Exit code 1 when something is flagged. Add "lk-ignore" in a comment on a line to skip it.
// Plain Node, no dependencies.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, extname, basename } from "node:path";

const root = process.argv[2] || process.cwd();
const skipDirs = new Set(["node_modules", "dist", "build", ".astro", ".angular", ".next", ".output", ".svelte-kit", ".git", "coverage", "out", "vendor"]);
const skipFiles = new Set(["tokens.css", "lorekit-tailwind.css", "lorekit-preset.cjs"]);
const styleExts = new Set([".css", ".scss", ".sass", ".less"]);
const markupExts = new Set([".html", ".astro", ".vue", ".svelte", ".jsx", ".tsx"]);

const rules = [
  { id: "raw-color", why: "use a color token such as var(--lk-ink); project variables should point at tokens too", test: (prop, value) => !/^--lk-/.test(prop) && prop !== "box-shadow" && /#[0-9a-f]{3,8}\b|\b(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\(/i.test(stripVars(value)) },
  { id: "raw-font-size", why: "use var(--lk-size), var(--lk-size-caption) or var(--lk-size-figure)", test: (prop, value) => prop === "font-size" && !/var\(--lk-/.test(value) && !/^(inherit|initial|unset|1em|100%|smaller|larger)$/.test(value.trim()) },
  { id: "raw-font-family", why: "use var(--lk-font) or var(--lk-font-mono)", test: (prop, value) => prop === "font-family" && !/var\(--lk-font/.test(value) && !/^(inherit|initial|unset)$/.test(value.trim()) },
  { id: "raw-font-weight", why: "use var(--lk-weight) or var(--lk-weight-strong); Quiet only has 500 and 600", test: (prop, value) => prop === "font-weight" && !/var\(--lk-/.test(value) && !/^(inherit|initial|unset|500|600)$/.test(value.trim()) },
  { id: "raw-radius", why: "use a radius token such as var(--lk-radius-card)", test: (prop, value) => /^border(-(top|bottom)-(left|right))?-radius$/.test(prop) && !/var\(--lk-/.test(value) && !/^(0|0px|50%|inherit|initial|unset)$/.test(value.trim()) },
  { id: "raw-shadow", why: "use var(--lk-shadow-float) or var(--lk-shadow-overlay), or none", test: (prop, value) => prop === "box-shadow" && !/var\(--lk-/.test(value) && !/^(none|inherit|initial|unset)$/.test(value.trim()) && !/^inset 0 0 0 /.test(value.trim()) },
  { id: "raw-z-index", why: "use a layer token such as var(--lk-layer-menu)", test: (prop, value) => prop === "z-index" && /^\d+$/.test(value.trim()) && Number(value) > 1 },
  { id: "raw-easing", why: "use var(--lk-ease) or var(--lk-ease-sheet)", test: (prop, value) => /^(transition|transition-timing-function|animation|animation-timing-function)$/.test(prop) && /cubic-bezier\(|\bease(-in|-out|-in-out)?\b/.test(stripVars(value)) },
  { id: "font-smoothing", why: "leave font smoothing at the browser default", test: (prop) => prop === "-webkit-font-smoothing" || prop === "-moz-osx-font-smoothing" },
];

function stripVars(value) {
  // Ignore fallbacks inside var(--lk-…, fallback) and color-mix with tokens.
  return value.replace(/var\(--lk-[\w-]+(,[^)]*)?\)/g, "");
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (skipDirs.has(name) || name.startsWith(".") && name !== ".") continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if ((styleExts.has(extname(name)) || markupExts.has(extname(name))) && !skipFiles.has(basename(name))) out.push(full);
  }
  return out;
}

// Pull declarations with their line numbers from CSS text, <style> blocks and style="" attributes.
function declarations(text, ext) {
  const found = [];
  const scan = (chunk, offsetLine) => {
    const lines = chunk.split("\n");
    lines.forEach((line, i) => {
      if (/lk-ignore/.test(line)) return;
      const clean = line.replace(/\/\*.*?\*\//g, "").replace(/(^|\s)\/\/.*$/, "");
      for (const m of clean.matchAll(/(?:^|[;{\s"'])(-{0,2}[a-z][a-z-]*)\s*:\s*([^;{}"']+?)\s*(?=;|}|"|'|$)/gi)) {
        const prop = m[1].toLowerCase();
        if (/^(https?|data|mailto)$/.test(prop)) continue;
        found.push({ line: offsetLine + i + 1, prop, value: m[2] });
      }
    });
  };
  if (styleExts.has(ext)) { scan(text, 0); return found; }
  for (const m of text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) scan(m[1], text.slice(0, m.index).split("\n").length - 1 + (m[0].indexOf(">") >= 0 ? 0 : 0));
  for (const m of text.matchAll(/style\s*=\s*["']([^"']*)["']/gi)) scan(m[1], text.slice(0, m.index).split("\n").length - 1);
  return found;
}

// Tailwind arbitrary values in class attributes that bypass tokens: bg-[#fff], text-[18px], rounded-[8px], shadow-[...].
const tailwindRule = { id: "raw-tailwind", why: "use a Lorekit utility (bg-tile, text-caption, rounded-card…) or var(--lk-…) inside the brackets" };
function tailwindFindings(text) {
  const out = [];
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (/lk-ignore/.test(line)) return;
    for (const attr of line.matchAll(/(?:class|className|class:list)\s*=\s*["'{`]([^"'`}]*)/g)) {
      for (const cls of attr[1].split(/\s+/)) {
        const m = cls.match(/^(?:[\w-]+:)*-?([a-z-]+)-\[([^\]]+)\]$/);
        if (!m || /var\(--lk-/.test(m[2])) continue;
        const [, util, value] = m;
        const colorish = /#[0-9a-f]{3,8}|\b(rgb|rgba|hsl|hsla|oklch)\(/i.test(value);
        const typeOrShape = /^(text|rounded(-[trbl]{1,2})?|shadow|font|leading|tracking|ease|z)$/.test(util) && !/^(color:|length:)?var\(/.test(value);
        if (colorish || typeOrShape) out.push({ line: i + 1, prop: "class", value: cls });
      }
    }
  });
  return out;
}

const files = walk(root);
const findings = [];
files.sort();
for (const file of files) {
  const text = readFileSync(file, "utf8");
  if (markupExts.has(extname(file))) {
    for (const t of tailwindFindings(text)) findings.push({ file: relative(root, file), ...t, rule: tailwindRule });
  }
  for (const d of declarations(text, extname(file))) {
    for (const rule of rules) {
      if (rule.test(d.prop, d.value)) findings.push({ file: relative(root, file), ...d, rule });
    }
  }
}

if (!findings.length) {
  console.log(`lorekit-check: no raw values in ${files.length} file(s).`);
  process.exit(0);
}
findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
for (const f of findings) console.log(`${f.file}:${f.line}  ${f.rule.id}  ${f.prop}: ${f.value.trim()}  → ${f.rule.why}`);
const byRule = findings.reduce((acc, f) => ((acc[f.rule.id] = (acc[f.rule.id] || 0) + 1), acc), {});
console.log(`\nlorekit-check: ${findings.length} raw value(s) in ${new Set(findings.map((f) => f.file)).size} file(s): ${Object.entries(byRule).map(([k, v]) => `${k} ${v}`).join(", ")}.`);
process.exit(1);
