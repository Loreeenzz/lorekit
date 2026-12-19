/**
 * Lorekit preset for Tailwind CSS v3. Works with every Lorekit system (shared token names).
 * Save as lorekit-preset.cjs, then in tailwind.config.js:
 *   presets: [require("./lorekit-preset.cjs")]
 * Also import tokens.css once in the global CSS.
 */
const v = (name) => `var(--lk-${name})`;

module.exports = {
  theme: {
    extend: {
      colors: {
        page: v("page"),
        tile: { DEFAULT: v("tile"), hover: v("tile-hover") },
        inset: v("inset"),
        ink: v("ink"),
        muted: v("muted"),
        faint: v("faint"),
        rule: v("rule"),
        "line-strong": v("line-strong"),
        button: { DEFAULT: v("button"), hover: v("button-hover"), chip: v("button-chip") },
        "on-button": v("on-button"),
        quiet: { DEFAULT: v("quiet"), hover: v("quiet-hover") },
        float: v("float"),
        accent: { DEFAULT: v("accent"), solid: v("accent-solid"), text: v("accent-text"), soft: v("accent-soft") },
        live: v("live"),
        "on-accent": v("on-accent"),
        "success-text": v("success-text"),
        danger: { DEFAULT: v("danger"), text: v("danger-text") },
        chart: { 1: v("chart-1"), 2: v("chart-2"), 3: v("chart-3"), 4: v("chart-4"), 5: v("chart-5"), 6: v("chart-6"), 7: v("chart-7"), 8: v("chart-8"), grid: v("chart-grid") },
        skeleton: v("skeleton"),
        scrim: v("scrim"),
        tint: {
          coral: v("tint-coral"),
          amber: v("tint-amber"),
          lime: v("tint-lime"),
          teal: v("tint-teal"),
          sky: v("tint-sky"),
          indigo: v("tint-indigo"),
          violet: v("tint-violet"),
          pink: v("tint-pink"),
        },
      },
      fontFamily: { sans: v("font"), mono: v("font-mono") },
      fontSize: {
        base: [v("size"), { lineHeight: v("leading-ui"), letterSpacing: v("tracking") }],
        caption: v("size-caption"),
        figure: v("size-figure"),
      },
      fontWeight: { normal: v("weight"), semibold: v("weight-strong") },
      lineHeight: { ui: v("leading-ui"), copy: v("leading-copy") },
      letterSpacing: { lk: v("tracking"), control: v("tracking-control") },
      borderRadius: {
        tile: v("radius-tile"),
        card: v("radius-card"),
        row: v("radius-row"),
        inset: v("radius-inset"),
        avatar: v("radius-avatar"),
        tip: v("radius-tip"),
        media: v("radius-media"),
        pill: v("radius-pill"),
        mark: v("radius-mark"),
      },
      boxShadow: { float: v("shadow-float"), overlay: v("shadow-overlay") },
      maxWidth: { column: v("column"), copy: v("copy"), wide: v("wide") },
      height: { control: v("control"), "control-sm": v("control-sm"), field: v("control-field") },
      zIndex: { sticky: v("layer-sticky"), menu: v("layer-menu"), overlay: v("layer-overlay"), toast: v("layer-toast"), tooltip: v("layer-tooltip") },
      transitionDuration: { color: v("duration-color"), press: v("duration-press"), lift: v("duration-lift"), sheet: v("duration-sheet") },
      transitionTimingFunction: { lk: v("ease"), sheet: v("ease-sheet"), travel: v("ease-travel") },
    },
  },
};
