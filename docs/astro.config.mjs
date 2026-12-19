import { defineConfig } from "astro/config";

// Published at https://loreeenzz.github.io/lorekit/
// Pages read each system straight from ../systems/<name>/.
export default defineConfig({
  site: "https://loreeenzz.github.io",
  base: "/lorekit",
  trailingSlash: "always",
  markdown: { syntaxHighlight: false },
  vite: { server: { fs: { allow: [".."] } } },
});
