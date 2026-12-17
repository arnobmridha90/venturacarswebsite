import fs from "node:fs";
import path from "node:path";

export type LivePage = {
  route: string;
  head: Record<string, string | null>;
  jsonld: Record<string, unknown>[];
  islands: Record<string, Record<string, unknown> | null>;
  hero?: string;
  main: string;
};

const DIR = path.join(process.cwd(), "content", "live");

export function routeToFile(route: string) {
  return route === "/" ? "index" : route.replace(/^\//, "").replace(/\//g, "__");
}
export function loadPage(route: string): LivePage | null {
  const f = path.join(DIR, `${routeToFile(route)}.json`);
  if (!fs.existsSync(f)) return null;
  return JSON.parse(fs.readFileSync(f, "utf8"));
}
export function allRoutes(): string[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")).route as string);
}
export function footerHtml(): string {
  return fs.readFileSync(path.join(DIR, "_footer.html"), "utf8");
}
