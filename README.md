# Lorekit

A collection of design systems for my projects. Each system is two files:

- **`DESIGN.md`**: the rules, values, page layouts, writing voice, accessibility rules and a review checklist.
- **`tokens.css`**: every value as a CSS variable.

No components and no package. A project builds its own interface from the rules, in whatever framework it uses. Every system uses the same `--lk-*` token names, so a project can switch systems by swapping one file.

**Gallery:** https://loreeenzz.github.io/lorekit/

## Systems

| System | Version | In short |
|---|---|---|
| [Quiet](systems/quiet/DESIGN.md) | 1.0 | One text size, hierarchy from grey, grey tiles instead of borders, pill shapes, one coral accent, color that lives in the icons. |

## Use a system

### With the skill

The [`lorekit` skill](skills/lorekit/SKILL.md) applies a system to a project: it copies the system's `DESIGN.md` and `tokens.css` in, sets up the font, theme and Tailwind, points the project's `AGENTS.md` at the rules, and checks every page against the review checklist.

Link it into your agents once:

```bash
ln -s "$PWD/skills/lorekit" ~/.claude/skills/lorekit
```

```bash
ln -s "$PWD/skills/lorekit" ~/.config/opencode/skills/lorekit
```

Then, in a project, ask your agent to apply Lorekit or run `/lorekit`.

### By hand

1. Copy `systems/<name>/tokens.css` into the project's styles and import it first.
2. Copy `systems/<name>/DESIGN.md` into the project root.
3. Follow section 1 of that `DESIGN.md` (font, theme, base styles).

## Add a system

1. Create `systems/<name>/` with a `DESIGN.md` and a `tokens.css` that defines every `--lk-*` token Quiet defines.
2. Start `DESIGN.md` with `# <Name>`, a `**Version x.y · part of the Lorekit collection**` line and a one-paragraph summary.
3. Run `npm test`. The gallery picks the new system up automatically.

## Develop

```bash
npm install
npm install --prefix docs
npm run docs:dev        # gallery at http://localhost:4321/lorekit/
npm test                # token contrast for every system, accessibility scan of the gallery
```

Pushing to `main` publishes the gallery. Releases are tagged for the whole collection (`v0.4.0`); each `DESIGN.md` states its own system version.

## Licence

MIT
