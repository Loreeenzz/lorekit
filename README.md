# Lorekit

A calm design system for my projects: narrow white pages, compact Geist type, pill shapes, one coral accent and small purposeful motion.

- **Rules:** [DESIGN.md](DESIGN.md)
- **Tokens:** [tokens.css](tokens.css)
- **Specimen:** [specimen/index.html](specimen/index.html)

## Install

```bash
npm install github:Loreeenzz/lorekit#v0.1.0
```

Load the fonts once (Geist and Geist Mono), for example from Google Fonts or the `geist` npm package.

### Plain CSS

```css
@import "@loreeenzz/lorekit/tokens.css";

body {
  font-family: var(--lk-font-sans);
  color: var(--lk-text);
  background: var(--lk-bg);
}
```

### Tailwind CSS v4

```css
@import "tailwindcss";
@import "@loreeenzz/lorekit/tailwind/theme.css";
```

Classes then include `bg-ink`, `text-muted`, `bg-accent-soft`, `rounded-pill`, `shadow-sm` and `max-w-measure`.

### Tailwind CSS v3

```js
// tailwind.config.js
module.exports = {
  presets: [require("@loreeenzz/lorekit/tailwind/preset")],
};
```

Import `@loreeenzz/lorekit/tokens.css` in your global stylesheet so the variables exist.

## Updating

Tag a release (`v0.2.0`), then bump the tag in each project's `package.json`.

## Preview the specimen locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/specimen/`.
