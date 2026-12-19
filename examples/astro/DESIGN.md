# Quiet

**Version 1.1 · part of the Lorekit collection**

Quiet is a calm, product-first design system. A white page, one narrow column, one text size, hierarchy from grey instead of size, grey tiles instead of borders, soft pill shapes, one coral accent, and color that lives only in the icons. The product or content is the hero; everything around it stays out of the way.

This document is the source of truth. Every value lives in [`tokens.css`](src/styles/tokens.css). Use the tokens, never raw hex or pixel values, and follow the rules below in whatever framework the project uses.

---

## 1. Set up a project

1. Copy `tokens.css` into the project and import it once, before any other styles.
2. Load only the Inter Medium (500) font file:
   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap" rel="stylesheet">
   ```
3. Choose the theme on the `html` element: no attribute for light, `data-lk-theme="dark"` to force dark, `data-lk-theme="auto"` to follow the visitor's system.
4. Add these base styles:
   ```css
   html { -webkit-text-size-adjust: 100%; }
   body {
     margin: 0;
     background: var(--lk-page);
     color: var(--lk-ink);
     font-family: var(--lk-font);
     font-size: var(--lk-size);
     font-weight: var(--lk-weight);
     line-height: var(--lk-leading-ui);
     letter-spacing: var(--lk-tracking);
   }
   *, *::before, *::after { box-sizing: border-box; }
   h1, h2, h3, h4, h5, h6 { margin: 0; font-size: var(--lk-size); font-weight: var(--lk-weight-strong); }
   p { margin: 0; }
   button, input, select, textarea { font: inherit; letter-spacing: inherit; color: inherit; }
   code, kbd, pre { font-family: var(--lk-font-mono); font-size: var(--lk-size); letter-spacing: var(--lk-tracking-code); }
   :focus-visible { outline: var(--lk-focus-width) solid var(--lk-focus); outline-offset: var(--lk-focus-offset); border-radius: var(--lk-focus-radius); }
   ```
5. With Tailwind, map the tokens into the theme so utilities and tokens stay identical (`bg-tile`, `text-muted`, `rounded-pill`). The Lorekit skill writes this mapping.

---

## 2. Principles

1. **One size.** All text is 15px: titles, paragraphs, buttons, navigation, labels. Hierarchy never comes from size.
2. **Grey does the work.** Key words are ink, everything else is muted. A title is only heavier (600). Faint is for marks, never for text people read.
3. **Tiles, not borders.** Group related things on a light grey tile. Lists inside a tile are white rows. No borders on surfaces, almost no shadows.
4. **Soft shapes.** Everything you press is a pill. Surfaces have generous, consistent radii. No square corners.
5. **The content is the hero.** Lead with the thing itself: a demo, a grid, a list, a code snippet. No big headline over empty space.
6. **Color lives in the icons.** The interface is neutral plus one coral accent. Playful color comes only from tinted icons.
7. **One curve.** Every transition uses the same easing. Colors change fast, presses scale slightly, nothing loops for decoration.

---

## 3. Color

### Neutrals

Most of every page.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--lk-page` | `#ffffff` | `#0b0b0c` | Page background |
| `--lk-tile` | `#f5f5f7` | `#19191b` | Cards, panels, icon tiles, grouped rows |
| `--lk-tile-hover` | `#ececef` | `#222225` | A tile or linked card under the pointer |
| `--lk-inset` | `#ffffff` | `#0f0f10` | Rows and fields sitting on a tile |
| `--lk-ink` | `#0a0a0a` | `#f5f5f5` | Titles, key words, links, focus ring |
| `--lk-muted` | `#6e6e6e` | `#a1a1a6` | All supporting text: descriptions, nav, captions, hints |
| `--lk-faint` | `#a3a3a3` | `#6b6b70` | Plus marks, input icons, placeholders. Never text |
| `--lk-rule` | `#d4d4d4` | `#3a3a3e` | Link underlines, a rare hairline |
| `--lk-line-strong` | `#86868b` | `#6e6e73` | Outlines of small controls (checkbox, radio, switch track off) |

### Controls

| Token | Light | Dark | Use |
|---|---|---|---|
| `--lk-button` / `--lk-button-hover` | `#111111` / `#000000` | `#f5f5f5` / `#ffffff` | The main action |
| `--lk-on-button` | `#ffffff` | `#0b0b0c` | Text and marks on the main action |
| `--lk-button-chip` | `#2e2e2e` | `#dcdcdc` | A count or price chip inside the main action |
| `--lk-quiet` / `--lk-quiet-hover` | 6% / 9% black | 8% / 12% white | The next action |
| `--lk-float` | 86% white | 86% near-black | A small pill floating on a tile or media |
| `--lk-thumb` | `#ffffff` | `#ffffff` | Switch thumb when off |
| `--lk-disabled` | `0.45` | `0.45` | Opacity of anything disabled |

### Accent

One warm coral, used a few times per screen at most.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--lk-accent` | `#f25c45` | `#ff7a63` | Coral icons, dots, small marks. Graphics only |
| `--lk-accent-solid` | `#d2412b` | `#ff7a63` | A coral filled pill, once per page at most |
| `--lk-on-accent` | `#ffffff` | `#0b0b0c` | Text on the coral pill |
| `--lk-accent-text` | `#c23a25` | `#ff9a86` | Coral words |
| `--lk-accent-soft` | `#fff1ee` | 14% coral | Coral tile, text selection |

### Status

For messages only, never decoration, and never in place of the accent.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--lk-live` | `#22c55e` | `#22c55e` | The small live or online dot |
| `--lk-success-text` | `#15803d` | `#4ade80` | Success messages |
| `--lk-danger` | `#d92d20` | `#ff6b5e` | Error outlines and marks |
| `--lk-danger-text` | `#b42318` | `#ff8a80` | Error messages |

### Icon tints

For icons and illustration only. See [Icons](#7-icons).

| Token | Light | Dark |
|---|---|---|
| `--lk-tint-coral` | `#e8503a` | `#ff7a63` |
| `--lk-tint-amber` | `#c76e00` | `#fbbf24` |
| `--lk-tint-lime` | `#5f9a0c` | `#a3e635` |
| `--lk-tint-teal` | `#0d9488` | `#2dd4bf` |
| `--lk-tint-sky` | `#0284c7` | `#38bdf8` |
| `--lk-tint-indigo` | `#5b5bd6` | `#818cf8` |
| `--lk-tint-violet` | `#8b5cf6` | `#a78bfa` |
| `--lk-tint-pink` | `#db2777` | `#f472b6` |
| `--lk-tint-fill` | `0.3` | `0.3` |

### Color rules

- Write a sentence as **ink key phrase, muted rest**: `<p><b>Copy a skill in one click.</b> Every skill has its own page.</p>` with `b` in ink and the paragraph in muted. This is the main hierarchy device.
- Use one coral moment per screen: a dot, a word or one pill.
- Status colors appear only next to the message they describe.
- Icon tints never touch text, buttons, links, borders or states such as selected and error.

---

## 4. Type

| Role | Size | Weight | Color | Line height |
|---|---|---|---|---|
| Title, section label | 15px `--lk-size` | 600 | ink | 1.45 |
| Text, buttons, nav, labels | 15px | 500 | ink | 1.45 |
| Supporting text, paragraphs | 15px | 500 | muted | 1.625 |
| Caption, help and error under a field | 13px `--lk-size-caption` | 500 | muted (error: danger-text) | 1.45 |
| Code | 15px, system mono | 500 | ink | 1.45 |
| Figure: one big number, such as a price | 24px `--lk-size-figure` | 500 | ink | 1.2 |

- **Font:** Inter, loading only the Medium (500) file. Set titles to 600; the browser thickens Medium, which is part of the look. Do not load a real 600 file: it looks sharper and different.
- **Code:** system monospace (`--lk-font-mono`, SF Mono on Apple). No web font.
- **Tracking:** `-0.03em` on text, `-0.02em` on buttons and chips, `-0.01em` on code.
- **Measure:** paragraphs stay within `--lk-copy` (512px).
- **Smoothing:** leave it at the browser default. Never set `-webkit-font-smoothing: antialiased`; it makes the text thinner.
- **Numbers that line up** in columns get `font-variant-numeric: tabular-nums`.
- **Headings** get `text-wrap: balance`.

---

## 5. Space and layout

### Space scale

| Token | Value | Typical use |
|---|---|---|
| `--lk-space-1` | 4px | Gaps between icon tiles |
| `--lk-space-2` | 8px | Between cards in a grid, inside small controls |
| `--lk-space-3` | 12px | Inside controls, between rows, between buttons |
| `--lk-space-4` | 16px | Inside rows, from a section label to its content, phone side padding |
| `--lk-space-5` | 20px | Card padding |
| `--lk-space-6` | 24px | Between blocks inside a section |
| `--lk-space-8` | 32px | Around large groups |
| `--lk-space-12` | 48px | Page top on phones |
| `--lk-space-16` | 64px | Page top on larger screens |
| `--lk-space-24` | 96px | Between sections |

### Widths

| Token | Value | Use |
|---|---|---|
| `--lk-column` | 576px | The page column |
| `--lk-copy` | 512px | Paragraph width |
| `--lk-wide` | 1280px | Rare full-width strips, such as a gallery |
| `--lk-gutter` | 16px | Minimum side padding at every width |

Group siblings with `gap` on flex or grid, not margins on each child.

### Breakpoints

| Token | Value | What changes |
|---|---|---|
| `--lk-bp-sm` | 480px | Below it, label-and-value rows stack, field-and-button rows stack, side padding stays 16px |
| `--lk-bp-md` | 768px | Below it, sidebars become a top bar with a menu button; grids drop to two columns at most |
| `--lk-bp-lg` | 1024px | From here, a sidebar can sit beside the content |
| `--lk-bp-xl` | 1280px | The widest a wide grid grows |

Media queries can't read CSS variables, so write the literal value and name the token in a comment: `@media (max-width: 480px) /* --lk-bp-sm */`. Prefer layouts that adapt by themselves (`auto-fit` grids, wrapping rows) over many breakpoints.

### Page layout skeletons

Pick one per page. They define width and rhythm, not sections, so every project can fill them differently.

**Narrow column** (default, most pages)
- One centered column of `--lk-column` plus `--lk-gutter` on each side.
- Header at the top: name on the left in 600, two or three muted links on the right.
- Content blocks 24px apart; sections 96px apart; each section opens with a 15px/600 label and an optional muted hint on the right.
- Page top 64px (48px on phones), bottom 64px.

**Column with sidebar** (docs, settings, dashboards)
- Sidebar 248px on the left with the name, grouped muted links (current link: ink on a tile pill) and settings at the bottom.
- Content area centered at up to 704px.
- Below 860px the sidebar becomes a top bar with a menu button that opens the links.

**Wide grid** (galleries, catalogues)
- A strip up to `--lk-wide`, still with `--lk-gutter` sides.
- Items in a responsive grid: columns appear when each can be at least a set width (160px for small items, 240px for cards), 8px apart.
- Headers and text above the grid stay in the narrow column.

---

## 6. Shape and depth

### Radius

| Token | Value | Use |
|---|---|---|
| `--lk-radius-tile` | 22% | Icon tiles: a soft squircle |
| `--lk-radius-card` | 22px | Cards and panels |
| `--lk-radius-row` | 18px | Grouped rows, small panels, multi-line fields |
| `--lk-radius-inset` | 14px | White rows sitting inside a card |
| `--lk-radius-avatar` | 12px | Avatars and app icons |
| `--lk-radius-tip` | 10px | Tooltips |
| `--lk-radius-mark` | 6px | Small marks: brand mark, inline code, keyboard keys, focus corners |
| `--lk-radius-media` | 24px | Video and large images |
| `--lk-radius-pill` | 999px | Everything pressable, single-line fields, chips |

### Sizes

| Token | Value | Use |
|---|---|---|
| `--lk-control` | 46px | Height of pressable pills |
| `--lk-control-sm` | 32px | Small floating pills |
| `--lk-icon-tile` | 44px | Icon tiles and avatars (40px on phones) |

### Depth

| Token | Use |
|---|---|
| `--lk-shadow-float` | Only a small pill floating on media or a tile |
| `--lk-shadow-overlay` | Only things above the page: dialogs, menus, toasts |

### Layers

Use these for `z-index`, never raw numbers.

| Token | Value | Use |
|---|---|---|
| `--lk-layer-base` | 0 | Normal content |
| `--lk-layer-sticky` | 10 | Sticky headers and toolbars |
| `--lk-layer-menu` | 20 | Menus, popovers, dropdowns |
| `--lk-layer-overlay` | 30 | Dialogs, sheets and the `--lk-scrim` behind them |
| `--lk-layer-toast` | 40 | Toasts |
| `--lk-layer-tooltip` | 50 | Tooltips |

### How the foundations combine

These are the default treatments. Build them in the project's own framework.

- **Surface:** `--lk-tile` background, `--lk-radius-card`, `--lk-pad-card` padding (20px), `--lk-gap-stack` between its children (16px). No border, no shadow. Inside it, fields and rows switch to `--lk-inset`.
- **Row inside a surface:** `--lk-inset`, `--lk-radius-inset`, `--lk-pad-row-y` by `--lk-pad-row-x` padding (12px by 16px), `--lk-gap-rows` between rows (8px).
- **Main action:** `--lk-button` pill, `--lk-control` tall, 20px side padding, `--lk-on-button` text at 500 weight with `-0.02em` tracking. Hover goes to `--lk-button-hover`.
- **Next action:** same shape on `--lk-quiet`, ink text.
- **Single-line field:** pill, `--lk-control-field` tall (44px), 18px side padding, `--lk-tile` on a page and `--lk-inset` on a surface, placeholder in faint.
- **Checkbox, radio, switch:** start from the native input with `accent-color: var(--lk-button)`, 20px, at least a 44px tall row around it. When restyled, the off state is a 1.5px `--lk-line-strong` outline (checkbox corners `--lk-radius-mark`, radio and switch fully round) and the on state fills with `--lk-button` and a `--lk-on-button` mark or thumb.
- **Link:** ink with a `--lk-rule` underline, 2px offset, darkening to ink on hover.
- **Focus:** a 2px ink outline, 3px away, following the element's own radius.
- **Disabled:** `--lk-disabled` opacity, no hover, `not-allowed` cursor.

---

## 7. Icons

- Use an open-license line set (Lucide by default), 20px, stroke 1.75, in a 44px tile of `--lk-tile` (white `--lk-inset` when inside a surface).
- Color comes from the icon, never the tile: the stroke uses a tint and the shape is filled with the same tint at `--lk-tint-fill` (30%), which gives a soft two-tone look.
  ```css
  .icon { color: var(--lk-tint-teal); }
  .icon svg { fill: currentColor; fill-opacity: var(--lk-tint-fill); }
  ```
- In a wall or grid of icons, step through the eight tints by 5 (index × 5 mod 8). Every neighbour, across and down, then gets a different color.
- Give each thing one tint and keep it everywhere that thing appears.
- Hover on a pressable tile: the tile goes to `--lk-tile-hover` and the icon tilts slightly (−10°, 1.1×). Press: scale `--lk-press`.
- Never copy icons or artwork from another brand.

---

## 8. Motion

| Token | Value | Use |
|---|---|---|
| `--lk-ease` | `cubic-bezier(0.3, 0.7, 0.4, 1)` | Everything that moves |
| `--lk-ease-sheet` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Sheets and panels rising |
| `--lk-ease-travel` | `cubic-bezier(0.65, 0, 0.35, 1)` | Something travelling across the page |
| `--lk-duration-color` | 140ms | Text and underline color |
| `--lk-duration-press` | 160ms | Backgrounds and press scale |
| `--lk-duration-lift` | 220ms | Small lifts and icon pops |
| `--lk-duration-sheet` | 420ms | Sheets |
| `--lk-press` | 0.97 | Scale on press |
| `--lk-nudge` | 2px | An arrow moving on hover |

- Animate `transform`, `opacity` and colors only.
- Under `prefers-reduced-motion`, the tokens already set every duration to 0, press to 1 and nudge to 0. State changes still happen, they just don't move.
- No sound. Nothing loops for decoration (a slow live dot pulse is the one exception, and it stops under reduced motion).

---

## 9. States

Every screen that loads, fills or saves data needs these four. Build them before calling a screen done.

### Empty

- Sits where the content would be, inside the same surface, centered in a calm block of space.
- An icon tile with one tint, a 600 title, one muted line that says what will appear, and one action.
- Wording: "No skills yet." then "Add your first one and it shows up here." then a main action "Add skill".
- First-use empty states invite; filtered-to-nothing states offer to clear the filter: "Nothing matches 'xyz'. Clear search".

### Loading

- Under 300ms: show nothing. Up to about 2s: skeletons. Longer or unknown: skeletons plus a muted line saying what is happening ("Loading skills").
- **Skeleton:** blocks in `--lk-skeleton` with the same radii and sizes as the content they stand for (pills for buttons, rows for rows). A slow opacity pulse (1.6s, `--lk-ease-travel`, 1 to 0.55) that stops under reduced motion.
- **Spinner:** only inside a control that is busy, such as a button saving. A 14px ring in `currentColor` with one gap, keeping the button's label ("Saving"). Mark the control `aria-busy="true"` and stop further presses.
- Never block the whole page with a spinner.

### Error

- **Field error:** `--lk-danger` 1.5px inset outline on the field, a 13px `--lk-danger-text` message under it that says how to fix it, linked with `aria-describedby`. When a field and its button share a row, the message still sits directly under the field, also after the row stacks on phones.
- **Section error:** inside the surface that failed, a row with an icon tile whose icon is `--lk-danger` (status color, not a tint), a 600 title ("Couldn't load skills"), a muted line with the reason if known, and a quiet "Try again" action. The rest of the page keeps working.
- **Page error:** the narrow column with the same pattern and a main action back to safety ("Go to home").
- Keep the person's input when something fails.

### Success

- Most successes need no message: the change is visible. Confirm only what isn't visible.
- **Toast:** a small pill-cornered panel (`--lk-radius-row`) on `--lk-inset` with `--lk-shadow-overlay`, at `--lk-layer-toast`, bottom center on phones and bottom right on larger screens. One line in ink, an optional quiet action ("Undo"). Leaves after 4s, stays while hovered or focused. Announced with `role="status"`.
- **Inline:** a short `--lk-success-text` line next to what changed ("Saved"), fading after 3s.
- Never use coral or a tint for success.

---

## 10. Data and density

### Numbers

- Digits everywhere, `tabular-nums` wherever numbers line up or change (tables, counters, prices).
- Group thousands (12,480), keep units next to the number (15px, 2.4 MB, 3 min), use the visitor's locale when the project supports one.
- Right-align numbers in tables; left-align text.
- Big single numbers use `--lk-size-figure` (24px) with a 13px muted label under them. Changes read as "+12% vs last week" in muted, not green or red, unless the change is the warning.

### Charts

- Series take `--lk-chart-1` to `--lk-chart-8` in order; the order alternates hue families so neighbours differ. Use as few series as the point needs; past five, group the rest as "Other" in `--lk-faint`.
- Lines 2px with round caps; an area under a single line at `--lk-chart-area` (14%) of its color; bars with `--lk-radius-inset` top corners.
- Gridlines in `--lk-chart-grid`, horizontal only. Axis labels 13px muted. No chart borders, no shadows, no 3D.
- Label series directly at the line end when there is room; otherwise a legend of dots and muted names above the chart.
- Draw everything to one scale; every axis label names a value the chart reaches. Mark the latest point with a dot.
- A chart always has a text summary nearby ("Installs grew 12% this week") for people who can't see it.

### Tables

- Header row: 13px muted labels, no background. Body rows: 15px, separated by space and a `--lk-tile` hover, not lines.
- Inside a surface, rows are white (`--lk-inset`) like any list.
- On phones, turn each row into a stacked card of label and value pairs, or let the table scroll inside its surface with the first column pinned.

### Compact density

- Put `data-lk-density="compact"` on any container: a table, a sidebar, a whole dashboard. Control heights drop to 36px (small pills 28px), tiles to 36px, and padding and gaps tighten through the density tokens.
- Type stays 15px. Hierarchy rules don't change.
- Use compact only for dense, mouse-first tools. Keep public pages and phone layouts at the default density.

| Token | Default | Compact |
|---|---|---|
| `--lk-control` | 46px | 36px |
| `--lk-control-field` | 44px | 36px |
| `--lk-control-sm` | 32px | 28px |
| `--lk-icon-tile` | 44px | 36px |
| `--lk-pad-card` | 20px | 16px |
| `--lk-pad-row-y` / `--lk-pad-row-x` | 12px / 16px | 8px / 12px |
| `--lk-gap-stack` | 16px | 12px |
| `--lk-gap-rows` | 8px | 4px |

---

## 11. Brand

- **Wordmark:** the product name in Inter at 15px and 600 weight, ink, sentence case, next to a 20px mark. Never larger in the header; the product, not the logo, is the hero.
- **Mark:** a 20px rounded square (`--lk-radius-mark`, 6px) in ink with one simple shape in `--lk-accent` (a dot, a letter, a glyph). It works in one color too.
- **Favicon:** the mark alone as an SVG, ink square with the coral shape, plus a 180px PNG for Apple devices. No text in the favicon.
- **Social share image** (1200 × 630): `--lk-page` background, the mark and name top left at 2× size, one line of ink text and one of muted text in the left half, and the product's real content (a screenshot or icon wall) on the right. No gradients, no stock photos.
- **Photos and illustration:** real product screenshots first, cropped and placed in `--lk-radius-media` frames on a tile. Illustrations, when needed, are built from the icon set and tints, flat, two-tone, never 3D.

---

## 12. Themes

- Light is the default. `data-lk-theme="dark"` forces dark; `data-lk-theme="auto"` follows the visitor's system setting.
- Dark is not an inversion: the page is near-black, tiles are one step lighter, the main action becomes a light pill with dark text, and tints get brighter.
- Every color pair in this document passes in both themes. Check a new pair in both before using it.

---

## 13. Writing voice

- **Plain and short.** One idea per sentence. Say what the person gets, not how it works inside.
- **Sentence case everywhere:** titles, buttons, labels, menus. Only the first word and names get a capital.
- **Lead with the key phrase,** in ink, then the detail in muted: "**Copy a skill in one click.** Every skill has its own page."
- **Buttons start with a verb** and say exactly what happens: Copy skill, Save changes, Send invite. Not OK, Submit or Click here.
- **Links name the destination:** See pricing, Read the docs.
- **Errors say what went wrong and how to fix it,** without blame: "Use lowercase letters and dashes, like my-skill." Not "Invalid input."
- **Empty states say what will appear and how to start:** "No skills yet. Add your first one to see it here."
- **Numbers as digits** (5 skills, 19 Dec 2026). Units written the usual way (15px, 2 MB).
- **Avoid** filler ("simply", "just"), exclamation marks, emoji as labels, and jargon the reader didn't use first.

---

## 14. Accessibility

- **Text contrast:** at least 4.5:1. Ink and muted pass on page, tile and inset in both themes; faint does not, so it is never text.
- **Non-text contrast:** at least 3:1 for icons, control outlines and focus rings. Every tint and `--lk-line-strong` passes on the tile.
- **Focus:** every link, button, field and custom control shows the 2px ink focus ring on keyboard focus. Never remove it.
- **Targets:** pressable things are at least 44px tall at the default density; small floating pills (32px) only where space is tight and there is room around them. Compact density (36px) is for mouse-first tools and still meets the 24px minimum.
- **Labels:** every field has a visible label (search may use a visually hidden one). Icon-only buttons have an `aria-label`. Help and error text is linked with `aria-describedby`; invalid fields get `aria-invalid="true"`.
- **Structure:** real headings in order, real buttons for actions and links for navigation, one `main` per page, a skip link on pages with long navigation.
- **Motion:** respect `prefers-reduced-motion` (built into the tokens); skeleton pulses and spinners slow down or stop.
- **Announcements:** toasts use `role="status"`; busy controls use `aria-busy="true"`; loading regions say what is loading.
- **Charts:** every chart has a text summary; color is never the only way to tell series apart (direct labels or a legend with names).
- **Color is never the only signal:** errors also have text, states also change shape or wording.

---

## 15. Review checklist

Check every finished page against this before calling it done.

- [ ] Only `--lk-*` tokens are used; no raw hex, pixel sizes or font names in component styles.
- [ ] All text is 15px, except captions and help or error text (13px) and a single figure (24px).
- [ ] Hierarchy comes from ink versus muted and 500 versus 600, not from size.
- [ ] No text is set in faint.
- [ ] Surfaces are grey tiles with no borders and no shadows; rows inside them are white.
- [ ] Everything pressable is a pill; one black main action per area.
- [ ] Coral appears at most a few times; icon tints appear only on icons.
- [ ] Content sits in the chosen layout skeleton; sections are 96px apart and open with a 15px/600 label.
- [ ] Focus rings are visible; every control is reachable by keyboard.
- [ ] Contrast passes in light and dark; the page has been viewed in both.
- [ ] Empty, loading, error and success states exist for every screen that loads or saves data.
- [ ] `z-index` uses the layer tokens; overlays sit above sticky headers.
- [ ] Numbers use tabular figures; charts use the chart tokens in order and have a text summary.
- [ ] `lorekit-check` (from the Lorekit skill) reports no raw values.
- [ ] Reduced motion stops all movement.
- [ ] Copy follows the writing voice: sentence case, verbs on buttons, errors that explain the fix.
- [ ] The page has been viewed at 375, 768 and 1440 px with no sideways scrolling.

---

## Changelog

- **1.1** States (empty, loading, error, success), breakpoints, layers, data and density (numbers, charts, tables, compact density), brand. New tokens: chart, layer, breakpoint, density, skeleton, scrim, radius-mark, focus-radius. "How the foundations combine" now uses the density tokens.
- **1.0** First release: foundations, page layout skeletons, writing voice, accessibility rules and review checklist.
