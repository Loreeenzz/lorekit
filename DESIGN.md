# Lorekit design rules

Lorekit is a small, calm design language: a narrow white page, compact confident type, pill shapes, one coral accent, and a little playful motion. It takes its spirit from product sites where the product itself is the hero and everything else stays quiet.

All values live in [`tokens.css`](tokens.css). Use the semantic tokens (`--lk-text`, `--lk-accent-solid`), not the raw palette (`--lk-gray-600`, `--lk-coral-500`), so themes keep working.

## Principles

1. **The content is the hero.** No giant headline sitting above nothing. Lead with the thing itself: a demo, a grid, a code snippet.
2. **Quiet by default.** White and greys carry the page. Coral appears a few times per screen at most.
3. **Small and confident.** 15px body text. Hierarchy comes from weight and grey level before size.
4. **Soft shapes.** Pills for actions and chips, gentle radii for surfaces, almost no hard corners.
5. **Motion with a reason.** Movement confirms an action or draws the eye once. Nothing loops for decoration.

## Color

| Role | Token | Use |
|---|---|---|
| Page | `--lk-bg` | Page background (white) |
| Muted surface | `--lk-surface-muted` | Secondary buttons, code blocks, quiet panels |
| Border | `--lk-border` | Hairlines and card outlines |
| Text | `--lk-text` | Headings and key words |
| Muted text | `--lk-text-muted` | Body copy that supports the key words, descriptions |
| Subtle text | `--lk-text-subtle` | Placeholders and disabled text only (fails AA for body) |
| Ink | `--lk-ink` | Primary pill button, the main action |
| Accent | `--lk-accent` | Icons, dots, decorative tiles. Never body text |
| Accent solid | `--lk-accent-solid` | Filled coral buttons with white text |
| Accent text | `--lk-accent-text` | Links and coral words |
| Accent soft | `--lk-accent-soft` | Icon tile backgrounds, selected state |

Rules:

- The main action is a black ink pill. A coral filled button is for a second, attention-worthy action, or a brand moment. Use one per screen.
- A sentence can mix `--lk-text` for the key phrase and `--lk-text-muted` for the rest. That is the main hierarchy device.
- Status colors (success, warning, danger) are separate from the accent and never stand in for it.

## Type

- Font: **Geist** for everything, **Geist Mono** for code, commands and small labels that read as data.
- Scale: `xs 12 · sm 13 · base 15 · md 17 · lg 20 · xl 24 · 2xl 32 · 3xl 40`.
- Body: `base`, weight 400, leading 1.6, `--lk-text-muted` for supporting copy.
- Headings: weight 600, tracking `-0.02em`, leading 1.15. Page titles rarely go above `2xl`.
- Use weight 500 for UI labels and button text.
- Keep running text within `--lk-measure` (576px).

## Space and layout

- 4px base scale (`--lk-space-1` = 4px up to `--lk-space-24` = 96px).
- Default page: one centered column at `--lk-measure`. Go to `--lk-content` (768px) or `--lk-wide` (1200px) only for grids that need it.
- Minimum side padding is `--lk-gutter` (20px) on phones.
- Space between sections is generous: `--lk-space-16` to `--lk-space-24`.
- Group siblings with `gap`, not margins on each child.

## Shape and depth

- Buttons, chips, tags, toggles: `--lk-radius-pill`.
- Icon tiles: `--lk-radius-sm`. Inputs and small cards: `--lk-radius-md`. Cards: `--lk-radius-lg`.
- Prefer a 1px `--lk-border` over a shadow. Use `--lk-shadow-sm` for things that float (menus, toasts) and `--lk-shadow-md` or `lg` only for overlays.

## Icons

- Use an open-license line icon set (Lucide by default), 1.75px stroke, sized 16, 20 or 24px.
- Decorative icons sit on an `--lk-accent-soft` tile with the icon in `--lk-accent`.
- Do not copy icons or illustrations from other brands' sites.

## Motion

| Token | Value | Use |
|---|---|---|
| `--lk-duration-instant` | 80ms | Press feedback |
| `--lk-duration-fast` | 140ms | Hover colors and small state changes |
| `--lk-duration-base` | 220ms | Most transitions, menus, toasts |
| `--lk-duration-slow` | 360ms | Entrance of a section or panel |
| `--lk-ease-out` | | Default easing |
| `--lk-ease-spring` | | A small playful overshoot, for icons and confirmations only |

- Press: scale to `--lk-press-scale` (0.97). Hover on cards: lift by `--lk-hover-lift` (-2px).
- Animate `transform` and `opacity` only.
- Under `prefers-reduced-motion`, every duration becomes 0 and lift and press scale do nothing. This is already built into the tokens.
- No sound, no looping decoration.

## Theme

Light is the designed theme. Dark tokens are drafted and apply under `data-lk-theme="dark"`. Treat dark as a preview until it has its own review.

## Accessibility

- Body text meets WCAG AA (4.5:1). The contrast notes sit next to each token in `tokens.css`.
- Every interactive element has a visible focus ring in `--lk-focus-ring`, 2px, offset 2px.
- Hit targets are at least 40px tall for buttons and 32px for chips.
