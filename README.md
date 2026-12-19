# Lorekit

A quiet design system for my projects: one 15px text size, hierarchy from grey, grey tiles instead of borders, pill controls and one coral accent.

- **Rules:** [DESIGN.md](DESIGN.md)
- **Tokens:** [tokens.css](tokens.css)
- **Specimen:** [specimen/index.html](specimen/index.html)

## Install

```bash
npm install github:Loreeenzz/lorekit#v0.2.0
```

Load only Inter Medium (500), for example `https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap`. Titles at 600 are thickened from it by the browser. Code uses the system monospace.

### Plain CSS

```css
@import "@loreeenzz/lorekit/tokens.css";

body {
  font-family: var(--lk-font);
  font-size: var(--lk-size);
  font-weight: var(--lk-weight);
  letter-spacing: var(--lk-tracking);
  color: var(--lk-ink);
  background: var(--lk-page);
}
```

### Tailwind CSS v4

```css
@import "tailwindcss";
@import "@loreeenzz/lorekit/tailwind/theme.css";
```

Classes then include `bg-tile`, `text-muted`, `text-faint`, `bg-button`, `bg-quiet`, `rounded-card`, `rounded-pill`, `ease-lk`, `max-w-column` and icon colors such as `text-tint-teal`.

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
