// Sidebar structure. Paths are relative to the site base.
export const nav = [
  {
    label: "Start",
    items: [{ title: "Overview", path: "" }],
  },
  {
    label: "Foundations",
    items: [
      { title: "Color", path: "foundations/color/" },
      { title: "Type", path: "foundations/type/" },
      { title: "Space and layout", path: "foundations/space/" },
      { title: "Shape and depth", path: "foundations/shape/" },
      { title: "Motion", path: "foundations/motion/" },
      { title: "Icons", path: "foundations/icons/" },
    ],
  },
  {
    label: "Components",
    items: [
      { title: "Button", path: "components/button/" },
      { title: "Link", path: "components/link/" },
      { title: "Text field", path: "components/text-field/" },
      { title: "Select", path: "components/select/" },
      { title: "Checkbox and radio", path: "components/checkbox/" },
      { title: "Switch", path: "components/switch/" },
      { title: "Card", path: "components/card/" },
      { title: "Tile and avatar", path: "components/tile/" },
      { title: "List", path: "components/list/" },
      { title: "Divider", path: "components/divider/" },
      { title: "Layout", path: "components/layout/" },
    ],
  },
  {
    label: "Patterns",
    items: [{ title: "Forms", path: "patterns/forms/" }],
  },
  {
    label: "Examples",
    items: [{ title: "Product page", path: "examples/product-page/" }],
  },
];

// Every docs page, for the automatic checks.
export const allPaths = nav.flatMap((group) => group.items.map((item) => item.path));
