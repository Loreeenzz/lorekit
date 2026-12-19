---
name: lorekit
description: Apply a Lorekit design system (such as Quiet) to a project. Use when starting or restyling a website or app UI and the user asks for Lorekit, Quiet, or "my design system". Copies the system's DESIGN.md and tokens.css into the project, wires the font, theme and Tailwind, then builds and reviews every page against the system's rules.
---

# Lorekit

Lorekit is a collection of design systems. Each system is a folder with two files:

- `DESIGN.md`: the rules, values, layouts, writing voice, accessibility rules and review checklist.
- `tokens.css`: every value as a CSS variable. All systems share the same `--lk-*` names.

The systems live in the Lorekit repo, two folders above this skill: resolve this skill's real directory (`realpath` of the base directory, since it is usually a symlink), then use `<real skill dir>/../../systems/`.

## 1. Choose the system

List the folders in `systems/`. If there is only one, or the user named one, use it. Otherwise ask which one, showing each system's first paragraph from its `DESIGN.md`. Read the chosen `DESIGN.md` in full before doing anything else.

## 2. Copy the files in

Find the project's styles folder (for example `src/styles/`, `src/assets/styles/` or the folder of the main CSS file). Ask only if there is no obvious place.

1. Copy `systems/<name>/tokens.css` into it as `tokens.css`.
2. Copy `systems/<name>/DESIGN.md` to the project root as `DESIGN.md`. If a `DESIGN.md` already exists, show the user the difference and ask before replacing it.
3. Import `tokens.css` once, before any other styles.
4. Add the base styles from section 1 of `DESIGN.md` to the global stylesheet.
5. Add the font links from section 1 of `DESIGN.md` to the document head.
6. Set the theme attribute on the `html` element: ask light, dark or auto (follows the system); default to auto.

## 3. Connect Tailwind, if the project uses it

- Tailwind v4 (CSS `@import "tailwindcss"`): copy `templates/tailwind-v4.css` next to `tokens.css` as `lorekit-tailwind.css` and import it after `tokens.css`.
- Tailwind v3 (`tailwind.config.js`): copy `templates/tailwind-v3.cjs` as `lorekit-preset.cjs` and add it to `presets`.

Then prefer these utilities (`bg-tile`, `text-muted`, `rounded-card`, `rounded-pill`) over raw values.

## 4. Point the project at the rules

Add this line to the project's `AGENTS.md` (or `CLAUDE.md` if there is no `AGENTS.md`; create `AGENTS.md` if neither exists):

```
Design system: follow DESIGN.md (Lorekit · <System name> <version>). Use only the --lk-* tokens in <path to tokens.css>. Check every page against the review checklist in DESIGN.md before calling it done.
```

This way later sessions follow the system without this skill.

## 5. Build with the system

- Build every interface in the project's own framework, following `DESIGN.md`. Lorekit ships no components: create them in the project from the rules in "How the foundations combine" and the rest of the document.
- Use only `--lk-*` tokens for colors, sizes, radii, shadows and motion.
- Pick a page layout skeleton from `DESIGN.md` for each page.
- Write copy in the system's writing voice.
- When something is not covered, choose the option most consistent with the principles, and tell the user what you decided.

## 6. Review before calling it done

Go through the review checklist at the end of `DESIGN.md` for every page you built or changed. View each page at 375, 768 and 1440 px, in light and dark. Report the checklist result to the user, including anything that does not pass yet.

## Updating a project to a newer system version

Compare the project's `DESIGN.md` version with the one in the Lorekit repo. If newer, show the changelog, then replace `DESIGN.md` and `tokens.css` and re-run the review checklist on the main pages.
