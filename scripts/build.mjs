import "./generate.mjs";
import { cp, mkdir, rm, readFile, stat, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of [
  "index.html",
  "styles.css",
  "app.js",
  "assets",
  "projects",
  "robots.txt",
  "sitemap.xml",
  ".nojekyll",
  "404.html",
]) {
  await cp(path.join(root, file), path.join(output, file), { recursive: true });
}
const pages = [path.join(output, "index.html")];
for (const entry of await readdir(path.join(output, "projects")))
  pages.push(path.join(output, "projects", entry, "index.html"));
for (const page of pages) {
  const html = await readFile(page, "utf8");
  for (const match of html.matchAll(
    /(?:src|href)="(\.\.?\/[^"#?]*)(?:#[^"]*)?"/g,
  )) {
    const asset = path.resolve(path.dirname(page), match[1]);
    const info = await stat(asset).catch(() => {
      throw new Error(`Missing local reference ${match[1]} in ${page}`);
    });
    if (info.isDirectory()) await stat(path.join(asset, "index.html"));
  }
}
console.log(
  `Built and checked ${pages.length} pages with local asset and page links. No runtime dependencies.`,
);
