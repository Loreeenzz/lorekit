# Lorekit

A collection of design systems for my projects. Each system is two files:

- **`DESIGN.md`**: the rules, values, page layouts, states, data and density, brand, writing voice, accessibility rules and a review checklist.
- **`tokens.css`**: every value as a CSS variable.

No components and no package. A project builds its own interface from the rules, in whatever framework it uses. Every system uses the same `--lk-*` token names, so a project can switch systems by swapping one file.

**Gallery:** https://loreeenzz.github.io/lorekit/

## Systems

| System | Version | In short |
|---|---|---|
| [Quiet](systems/quiet/DESIGN.md) | 1.1 | One text size, hierarchy from grey, grey tiles instead of borders, pill shapes, one coral accent, color that lives in the icons. |

## Use a system

### With the skill

The [`lorekit` skill](skills/lorekit/SKILL.md) applies a system to a project: it copies the system's `DESIGN.md` and `tokens.css` in, sets up the font, theme and Tailwind, points the project's `AGENTS.md` at the rules, and reviews every page with the check script and the checklist.

Link it into your agents once:

```bash
ln -s "$PWD/skills/lorekit" ~/.claude/skills/lorekit
```

```bash
ln -s "$PWD/skills/lorekit" ~/.config/opencode/skills/lorekit
```

Then, in a project, ask your agent to apply Lorekit or run `/lorekit`.

### Check a project

The skill's check script flags styles that bypass the tokens: raw colors, font sizes, weights and families, radii, shadows, z-index values, easings, font smoothing and Tailwind arbitrary values such as `bg-[#fff]`. Plain Node, no dependencies.

```bash
node skills/lorekit/scripts/check.mjs path/to/project
```

Mark a deliberate exception with an `lk-ignore` comment on that line.

### By hand

1. Copy `systems/<name>/tokens.css` into the project's styles and import it first.
2. Copy `systems/<name>/DESIGN.md` into the project root.
3. Follow section 1 of that `DESIGN.md` (font, theme, base styles).

## Examples

- [`examples/plain`](examples/plain): a plain HTML page set up by following the skill.
- [`examples/astro`](examples/astro): an Astro and Tailwind v4 dashboard set up by following the skill.
- The gallery's [landing page example](https://loreeenzz.github.io/lorekit/systems/quiet/examples/landing/), built only from Quiet's rules.

CI runs the check script on every example and builds the Astro one, so a change to a system or the skill that breaks a real project is caught.

## Add a system

1. Create `systems/<name>/` with a `DESIGN.md` and a `tokens.css` that defines every `--lk-*` token Quiet defines.
2. Start `DESIGN.md` with `# <Name>`, a `**Version x.y · part of the Lorekit collection**` line and a one-paragraph summary.
3. Run `npm test`. The gallery picks the new system up automatically.

## Develop

```bash
npm install
npm install --prefix docs
npm run docs:dev        # gallery at http://localhost:4321/lorekit/
npm test                # contrast, check script on the examples, Astro build, accessibility scan
```

Pushing to `main` publishes the gallery. Releases are tagged for the whole collection (`v0.5.0`); each `DESIGN.md` states its own system version.

## Licence

MIT
