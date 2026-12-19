# Lorekit

A quiet design system for my personal projects: one 15px text size, hierarchy from grey, grey tiles instead of borders, pill controls, one coral accent and color that lives in the icons.

- **Docs:** https://loreeenzz.github.io/lorekit/ (built from [`docs/`](docs/))
- **Rules:** [DESIGN.md](DESIGN.md)
- **Tokens:** [tokens.css](tokens.css) · **Components:** [components.css](components.css)

## Install

```bash
npm install github:Loreeenzz/lorekit#v0.3.0
```

Load only Inter Medium (500), for example `https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap`. Titles at 600 are thickened from it by the browser. Code uses the system monospace.

```css
/* Your global stylesheet */
@import "@loreeenzz/lorekit/lorekit.css";
```

```html
<html class="lk" data-lk-theme="auto">
```

`class="lk"` turns on the base styles. Leave out `data-lk-theme` for light, use `dark` to force dark or `auto` to follow the visitor's system.

Then build from the `lk-` classes: `lk-button`, `lk-card`, `lk-input`, `lk-list`, `lk-stack` and the rest. Every one is documented with all its states.

### Tailwind CSS v4

```css
@import "tailwindcss";
@import "@loreeenzz/lorekit/tailwind/theme.css";
@import "@loreeenzz/lorekit/components.css";
```

Token classes include `bg-tile`, `text-muted`, `bg-button`, `rounded-card`, `rounded-pill`, `ease-lk`, `max-w-column` and icon colors such as `text-tint-teal`.

### Tailwind CSS v3

```js
// tailwind.config.js
module.exports = {
  presets: [require("@loreeenzz/lorekit/tailwind/preset")],
};
```

Import `@loreeenzz/lorekit/lorekit.css` in your global stylesheet as well.

## Develop

```bash
npm install
npm install --prefix docs
npm run docs:dev        # docs at http://localhost:4321/lorekit/
npm test                # contrast, install smoke test, accessibility and screenshots
```

- `npm run test:contrast` fails if a text pair drops below 4.5:1 or an icon or control mark below 3:1, in light and dark.
- `npm run test:smoke` packs the package, installs it into a fresh Astro app and builds it.
- `npm run test:docs` runs an axe accessibility scan on every docs page in both themes, and compares screenshots of every component page at 375 and 1440 px. Update screenshots after an intended change with `npx playwright test --grep @visual --update-snapshots`.

## Releasing

Tag a version (`v0.4.0`) and push it. Projects bump the tag in their `package.json`.

## Licence

MIT
