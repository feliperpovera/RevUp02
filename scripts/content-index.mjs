// Writes src/config/content-index.json: only the fields menus, routes and <head> need from
// service-pages.json and blog-posts.json, so the full page copy stays out of the first JS chunk.
import { readFileSync, writeFileSync } from "node:fs";
const read = (f) => JSON.parse(readFileSync(new URL(`../src/config/${f}`, import.meta.url)));
const pick = (o, keys) => Object.fromEntries(keys.filter((k) => k in o).map((k) => [k, o[k]]));
const index = {
  services: read("service-pages.json").map((p) => pick(p, ["path", "alt", "name", "title", "description", "lang", "hidden"])),
  posts: read("blog-posts.json").map((p) => pick(p, ["slug", "alt", "title", "description", "lang"])),
};
writeFileSync(new URL("../src/config/content-index.json", import.meta.url), JSON.stringify(index, null, 1) + "\n");
