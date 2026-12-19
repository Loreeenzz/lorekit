// Serves systems/<name>/DESIGN.md as a plain file, so the docs can link to it.
import { systems } from "../../../systems.js";
export function getStaticPaths() { return systems.map((s) => ({ params: { name: s.name } })); }
export function GET({ params }) {
  const s = systems.find((x) => x.name === params.name);
  return new Response(s.raw, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
