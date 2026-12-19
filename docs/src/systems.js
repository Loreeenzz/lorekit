// Every system in ../systems/<name>/, read at build time.
const designs = import.meta.glob("../../systems/*/DESIGN.md", { eager: true });
const designsRaw = import.meta.glob("../../systems/*/DESIGN.md", { eager: true, query: "?raw", import: "default" });
const tokens = import.meta.glob("../../systems/*/tokens.css", { eager: true, query: "?raw", import: "default" });

const folder = (path) => path.split("/").at(-2);

function summarize(raw) {
  const lines = raw.split("\n");
  const title = (lines.find((l) => l.startsWith("# ")) || "# Untitled").slice(2).trim();
  const version = (raw.match(/\*\*Version ([^·*]+)/) || [])[1]?.trim() || "";
  const summary = lines.find((l) => l.trim() && !l.startsWith("#") && !l.startsWith("**")) || "";
  return { title, version, summary: summary.trim() };
}

// Light-theme values from the :root block, for swatch previews on other pages.
function lightValues(css) {
  const start = css.indexOf(":root {");
  const block = css.slice(start, css.indexOf("\n}", start));
  const out = {};
  for (const m of block.matchAll(/(--lk-[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]] = m[2].trim();
  return out;
}

export const systems = Object.keys(designs)
  .map((path) => {
    const name = folder(path);
    const raw = designsRaw[path];
    const css = tokens[path.replace("DESIGN.md", "tokens.css")] || "";
    return { name, ...summarize(raw), Content: designs[path].Content, raw, tokens: css, light: lightValues(css) };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const house = systems.find((s) => s.name === "quiet") || systems[0];
