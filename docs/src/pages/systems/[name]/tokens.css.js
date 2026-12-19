// Serves systems/<name>/tokens.css as a plain file.
import { systems } from "../../../systems.js";
export function getStaticPaths() { return systems.map((s) => ({ params: { name: s.name } })); }
export function GET({ params }) {
  const s = systems.find((x) => x.name === params.name);
  return new Response(s.tokens, { headers: { "Content-Type": "text/css; charset=utf-8" } });
}
