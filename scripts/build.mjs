import { cp, mkdir, rm, readFile, stat } from "node:fs/promises";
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
  "robots.txt",
  "sitemap.xml",
  ".nojekyll",
]) {
  await cp(path.join(root, file), path.join(output, file), { recursive: true });
}
await cp(path.join(root, "404.html"), path.join(output, "404.html"));
const html = await readFile(path.join(output, "index.html"), "utf8");
for (const match of html.matchAll(/(?:src|href)="\.\/([^"#?]+)"/g)) {
  if (!(await stat(path.join(output, match[1]))).isFile())
    throw new Error(`Missing asset: ${match[1]}`);
}
console.log(
  "Built dist/ with all referenced local assets. No runtime dependencies.",
);
