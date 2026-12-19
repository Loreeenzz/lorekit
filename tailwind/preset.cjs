/**
 * Lorekit preset for Tailwind CSS v3.
 * Usage in tailwind.config.js:
 *   presets: [require("@loreeenzz/lorekit/tailwind/preset")]
 * Also import "@loreeenzz/lorekit/tokens.css" once in your global CSS so the variables exist.
 */
const v = (name) => `var(--lk-${name})`;

module.exports = {
  theme: {
    extend: {
      colors: {
        bg: v("bg"),
        surface: { DEFAULT: v("surface"), muted: v("surface-muted"), sunken: v("surface-sunken") },
        border: { DEFAULT: v("border"), strong: v("border-strong") },
        fg: v("text"),
        muted: v("text-muted"),
        subtle: v("text-subtle"),
        inverse: v("text-inverse"),
        ink: { DEFAULT: v("ink"), hover: v("ink-hover") },
        accent: {
          DEFAULT: v("accent"),
          solid: v("accent-solid"),
          "solid-hover": v("accent-solid-hover"),
          text: v("accent-text"),
          soft: v("accent-soft"),
          "soft-strong": v("accent-soft-strong"),
        },
        success: v("success"),
        warning: v("warning"),
        danger: v("danger"),
      },
      fontFamily: { sans: v("font-sans"), mono: v("font-mono") },
      fontSize: {
        xs: v("text-xs"),
        sm: v("text-sm"),
        base: v("text-base"),
        md: v("text-md"),
        lg: v("text-lg"),
        xl: v("text-xl"),
        "2xl": v("text-2xl"),
        "3xl": v("text-3xl"),
      },
      borderRadius: {
        xs: v("radius-xs"),
        sm: v("radius-sm"),
        md: v("radius-md"),
        lg: v("radius-lg"),
        xl: v("radius-xl"),
        pill: v("radius-pill"),
      },
      boxShadow: { xs: v("shadow-xs"), sm: v("shadow-sm"), md: v("shadow-md"), lg: v("shadow-lg") },
      maxWidth: { measure: v("measure"), content: v("content"), wide: v("wide") },
      transitionDuration: {
        instant: v("duration-instant"),
        fast: v("duration-fast"),
        base: v("duration-base"),
        slow: v("duration-slow"),
      },
      transitionTimingFunction: { out: v("ease-out"), "in-out": v("ease-in-out"), spring: v("ease-spring") },
    },
  },
};
