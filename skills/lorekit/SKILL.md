---
name: lorekit
description: Apply a Lorekit design system (such as Quiet) to a project. Use when starting or restyling a website or app UI and the user asks for Lorekit, Quiet, or "my design system". Copies the system's DESIGN.md and tokens.css into the project, wires the font, theme and Tailwind, then builds and reviews every page against the system's rules with a check script.
---

# Lorekit

Lorekit is a collection of design systems. Each system is a folder with two files:

- `DESIGN.md`: the rules, values, layouts, states, writing voice, accessibility rules and review checklist.
- `tokens.css`: every value as a CSS variable. All systems share the same `--lk-*` names.

The systems live in the Lorekit repo, two folders above this skill. Resolve this skill's real directory first (`realpath` of the base directory, since it is usually a symlink); below, `<skill>` means that real directory and `<systems>` means `<skill>/../../systems/`.

Lorekit ships no components. You build every interface in the project's own framework from the rules.

## 1. Choose the system

List the folders in `<systems>`. If there is only one, or the user named one, use it. Otherwise ask which one, showing each system's first paragraph from its `DESIGN.md`. Read the chosen `DESIGN.md` in full before doing anything else.

## 2. Copy the files in

Find the project's global styles (see "Framework notes" below). Ask only if there is no obvious place.

1. Copy `<systems>/<name>/tokens.css` into the styles folder as `tokens.css`.
2. Copy `<systems>/<name>/DESIGN.md` to the project root as `DESIGN.md`. If one already exists, show the user the difference and ask before replacing it.
3. In the copied `DESIGN.md`, change the `tokens.css` link near the top to the real path from the project root (for example `src/styles/tokens.css`), so the link works in the project.
4. Import `tokens.css` once, before any other styles.
5. Add the base styles from section 1 of `DESIGN.md` to the global stylesheet, not to a component.
6. Add the font links from section 1 of `DESIGN.md` to the document head. Load only the weight it names.
7. Set the theme attribute on the `html` element: ask light, dark or auto (follows the system); default to auto.

## 3. Connect Tailwind, if the project uses it

- **Tailwind v4** (CSS with `@import "tailwindcss"`): copy `<skill>/templates/tailwind-v4.css` next to `tokens.css` as `lorekit-tailwind.css`. Import in this order: `tailwindcss`, then `tokens.css`, then `lorekit-tailwind.css`. Put the base styles inside `@layer base { … }` so utilities can still override them.
- **Tailwind v3** (`tailwind.config.js`): copy `<skill>/templates/tailwind-v3.cjs` as `lorekit-preset.cjs` and add it to `presets`. Import `tokens.css` in the global CSS.

The v4 template switches off Tailwind's own colors, text sizes, radii, shadows, fonts and easings, so `bg-red-500`, `text-2xl` or `rounded-lg` stop existing. Use the system's utilities instead: `bg-tile`, `bg-inset`, `text-muted`, `text-caption`, `text-figure`, `rounded-card`, `rounded-pill`, `shadow-overlay`, `ease-lk`, `max-w-column`, `text-tint-teal`, `font-semibold`. Spacing keeps Tailwind's 4px scale, which matches `--lk-space-*` (`p-5` is the 20px card padding). For values without a utility, write the token inside brackets: `p-[var(--lk-pad-card)]`, `z-[var(--lk-layer-menu)]`.

## 4. Point the project at the rules

Add this line to the project's `AGENTS.md` (or `CLAUDE.md` if there is no `AGENTS.md`; create `AGENTS.md` if neither exists):

```
Design system: follow DESIGN.md (Lorekit · <System name> <version>). Use only the --lk-* tokens in <path to tokens.css>. Check every page against the review checklist in DESIGN.md before calling it done.
```

Later sessions then follow the system without this skill.

## 5. Build with the system

- Follow "How the foundations combine" for surfaces, rows, actions, fields, links and checkboxes, and the rest of the document for everything else.
- Use only `--lk-*` tokens (or the Tailwind utilities that point at them) for colors, sizes, radii, shadows, layers and motion.
- Pick a page layout skeleton for each page.
- Build the empty, loading, error and success states for every screen that loads or saves data.
- Charts: draw them as inline SVG (or the project's chart library) with `stroke`/`fill` set to `var(--lk-chart-1)` and so on, gridlines in `var(--lk-chart-grid)`, plus a text summary.
- Write copy in the system's writing voice.
- When something is not covered, choose the option most consistent with the principles, and tell the user what you decided.

## 6. Review before calling it done

1. Run the check script and fix everything it flags. Mark a deliberate exception with an `lk-ignore` comment on that line.
   ```bash
   node "<skill>/scripts/check.mjs" <project folder>
   ```
   It flags raw colors, font sizes, families and weights, radii, shadows, z-index values and easings that bypass the tokens, font smoothing overrides, and Tailwind arbitrary values such as `bg-[#fff]` or `text-[18px]`. It skips `tokens.css`, the Tailwind mapping files and build folders.
2. Go through the review checklist at the end of `DESIGN.md` for every page you built or changed.
3. View each page at 375, 768 and 1440 px, in light and dark.
4. Report the result to the user: the check script output and the checklist, including anything that does not pass yet.

## Framework notes

- **Plain HTML:** put `@import "tokens.css";` as the first line of the main stylesheet (or link `tokens.css` before it). Font links and the theme attribute go in every page's `head` and `html`.
- **Astro:** global styles in `src/styles/`, imported once from the layout's frontmatter. Font links and the theme attribute go in the layout.
- **Angular:** tokens in `src/styles/tokens.css`, imported at the top of `src/styles.css` together with the base styles; font links and the theme attribute in `src/index.html`. Component styles stay encapsulated and still read the tokens, because CSS variables inherit through components.
- **Next.js, Vue, Svelte:** the same idea: tokens and base styles in the global stylesheet imported by the root layout, font links in the document head.

## Updating a project to a newer system version

Compare the version line in the project's `DESIGN.md` with the one in `<systems>/<name>/DESIGN.md`. If newer, show the user the changelog, replace both files (fixing the `tokens.css` link again), run the check script and re-run the review checklist on the main pages.
