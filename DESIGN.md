# Lorekit design rules

Lorekit is a quiet product-page system: a 576px white column, one text size, hierarchy from grey level and weight, grey tiles instead of borders, pill controls, and one coral accent used rarely. The product itself is the hero; everything around it stays calm.

All values live in [`tokens.css`](tokens.css). Always use the tokens, never raw hex.

## Principles

1. **One size.** Everything is 15px: titles, copy, buttons, nav. Hierarchy never comes from size.
2. **Grey does the work.** Key words in ink, everything else in muted. Faint is only for marks, icons and placeholders, never text. Titles are only heavier (600).
3. **Tiles, not borders.** Things are grouped on a light grey tile. Lists inside a tile are white rows. No borders, almost no shadows.
4. **Pills for actions.** Black for the main action, a quiet grey pill for the next one.
5. **Color lives in the icons.** Icons get a set of soft tints; the interface itself stays neutral plus coral.
6. **One curve.** Every transition uses the same easing. Colors change fast; presses scale slightly.

## Color

| Token | Value | Use |
|---|---|---|
| `--lk-page` | `#ffffff` | Page background |
| `--lk-tile` | `#f5f5f7` | Cards, icon tiles, question rows |
| `--lk-tile-hover` | `#ececef` | A tile or linked card under the pointer |
| `--lk-inset` | `#ffffff` | Rows and inputs sitting on a tile |
| `--lk-ink` | `#0a0a0a` | Titles, key words, links, nav on hover |
| `--lk-muted` | `#6e6e6e` | Supporting text, nav, captions, section hints (5.1:1 on page, 4.7:1 on tile) |
| `--lk-faint` | `#a3a3a3` | Plus marks, input icons, placeholders. Never text people read (2.5:1) |
| `--lk-line-strong` | `#86868b` | Checkbox and radio outlines, switch track off (3.6:1) |
| `--lk-rule` | `#d4d4d4` | Link underlines |
| `--lk-button` | `#111111` | Primary pill, `#000` on hover |
| `--lk-quiet` | 6% black | Secondary pill, 9% on hover |
| `--lk-accent` | `#f25c45` | Coral icons and dots only |
| `--lk-accent-solid` | `#d2412b` | A coral pill with white text, once per page at most |
| `--lk-accent-text` | `#c23a25` | Coral words |
| `--lk-danger` / `--lk-danger-text` | `#d92d20` / `#b42318` | Error outlines / error text |
| `--lk-success-text` | `#15803d` | Success text |
| `--lk-live` | `#22c55e` | The small live dot |

Sentence pattern: `<b>Key phrase.</b> The rest of the sentence in muted, with an <a>ink link</a>.`

## Type

- **Inter**, loading only the Medium (500) file. All text is 500. Titles and section labels are set to 600, which the browser thickens from Medium; do not load a real 600, it looks sharper and different.
- Code uses the system monospace (`ui-monospace`, SF Mono on Apple), 15px, tracking `-0.01em`. No web font for code.
- Leave font smoothing at the browser default. Do not set `-webkit-font-smoothing: antialiased`; it makes the text thinner.
- Size `--lk-size` (15px) everywhere. `--lk-size-caption` (13px) for captions, help and error text under fields. `--lk-size-figure` (24px) only for a single big number such as a price.
- Tracking `-0.03em` on text, `-0.02em` on buttons.
- Line height 1.45 for single lines and controls, 1.625 for paragraphs.
- Paragraphs stay within `--lk-copy` (512px).

## Layout

- One centered column of `--lk-column` (576px) with `--lk-gutter` (16px) sides.
- Hero: header, then the product (an icon wall, a demo, a code card), then 2 or 3 short paragraphs, then pills.
- Sections are 96px apart (`--lk-space-24`). Each opens with a 15px/600 label, optionally a faint hint on the right, then 16px to content.
- Cards in a grid sit 8px apart. Card padding is 20px.
- Wide strips (`--lk-wide`, 1280px) are rare, for galleries only.

## Shape

| Token | Value | Use |
|---|---|---|
| `--lk-radius-tile` | 22% | Icon tiles (44px, 40px on phones), a soft squircle |
| `--lk-radius-card` | 22px | Cards and panels |
| `--lk-radius-row` | 18px | Question rows, swatches |
| `--lk-radius-inset` | 14px | White rows inside a card |
| `--lk-radius-avatar` | 12px | App icons and avatars |
| `--lk-radius-media` | 24px | Video and large images |
| `--lk-radius-pill` | 999px | Buttons, inputs, chips |

Depth: `--lk-shadow-float` only for a small white pill floating on media. `--lk-shadow-overlay` only for sheets and dialogs.

## Controls

- Main pill: 46px tall, 20px side padding, 12px gap, `--lk-button` background, white text. A count or price can sit in a `--lk-button-chip` pill inside (padding 6px 6px 6px 20px).
- Quiet pill: same size, `--lk-quiet` background, ink text, an arrow that nudges 2px right on hover.
- Small floating pill: 32px, `--lk-float` with `--lk-shadow-float`.
- Inputs: white pill, 44px, 18px side padding, sitting on a tile.
- Press: scale `--lk-press` (0.97).
- Focus: 2px ink outline, 3px offset, pill-shaped on pills.

## Icons

- Lucide line icons, 20px, stroke 1.75, on a grey tile (tiles stay grey, never colored).
- Icons carry the color: one of the eight tints for the stroke, and the same tint at `--lk-tint-fill` (30%) as a soft filled body, which gives a friendly two-tone look.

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

- Every tint is at least 3:1 on `--lk-tile`.
- Tints are for icons and illustration only. Never for text, buttons, links, borders or states such as selected or error. The interface stays neutral plus coral.
- In a wall or grid, mix the tints so neighbours differ. A single icon in a card or row picks one tint and keeps it everywhere that thing appears (a skill keeps its color).
- Hover: tile darkens to `--lk-tile-hover`, icon tilts slightly. Click: a small pop.
- Never copy another brand's icons or artwork.

## Motion

| Token | Value | Use |
|---|---|---|
| `--lk-ease` | `cubic-bezier(0.3, 0.7, 0.4, 1)` | Everything |
| `--lk-ease-sheet` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Sheets rising |
| `--lk-duration-color` | 140ms | Text and underline color |
| `--lk-duration-press` | 160ms | Backgrounds and press scale |
| `--lk-duration-lift` | 220ms | Small lifts and icon pops |
| `--lk-duration-sheet` | 420ms | Sheets |

Under `prefers-reduced-motion` every duration is 0, press scale is 1 and the arrow nudge is 0. No sound.

## Accessibility

- Body text meets 4.5:1 on both page and tile. Faint is for non-essential text only.
- Every control is at least 44px tall, except the small floating pill (32px).
- Visible focus on every link, button, input and summary.

## Theme

Light is the default. `data-lk-theme="dark"` forces dark; `data-lk-theme="auto"` follows the visitor's system setting. Every component is designed and checked in both.

## Components

Components live in [`components.css`](components.css) as `lk-` classes (BEM: `lk-button`, `lk-button--quiet`, `lk-card__title`). The docs site shows each one with every state, do and don't, and copyable markup. Build interfaces only from these classes and the tokens; add new page-specific CSS only for layout the helpers can't express.

| Group | Classes |
|---|---|
| Actions | `lk-button` (`--quiet`, `--accent`, `--float`, `--sm`, `--block`, `--chip`), `lk-icon-button`, `lk-link` |
| Inputs | `lk-field`, `lk-label`, `lk-help`, `lk-error`, `lk-input`, `lk-textarea`, `lk-select`, `lk-check`, `lk-switch`, `lk-fieldset`, `lk-input-group`, `lk-field-row` |
| Surfaces | `lk-card`, `lk-tile`, `lk-tint`, `lk-avatar`, `lk-list`, `lk-divider` |
| Layout | `lk-container`, `lk-stack`, `lk-cluster`, `lk-grid`, `lk-section-head` |
| Text | `lk-copy`, `lk-title`, `lk-muted`, `lk-caption`, `lk-figure`, `lk-code`, `lk-kbd`, `lk-visually-hidden` |

States: hover, press and focus are built in. Disabled uses the `disabled` attribute (or `aria-disabled="true"` on links). Loading uses `aria-busy="true"`. Errors use `aria-invalid="true"` plus an `lk-error` message linked with `aria-describedby`.
