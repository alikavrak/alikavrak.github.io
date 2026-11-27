import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const pages = new Map([
  ["/", await readFile("dist/index.html", "utf8")],
  ["/404.html", await readFile("dist/404.html", "utf8")],
]);
const attr = (html, name) => [...html.matchAll(new RegExp(`\\s${name}="([^"]+)"`, "g"))].map(match => match[1]);
const ids = new Map([...pages].map(([path, html]) => [path, new Set(attr(html, "id"))]));
const errors = [];
let checked = 0;

for (const [path, html] of pages) {
  if (ids.get(path).size !== attr(html, "id").length) errors.push(`${path}: duplicate ID`);
  for (const value of [...attr(html, "aria-controls"), ...attr(html, "aria-labelledby")]) {
    for (const id of value.split(/\s+/)) {
      if (!ids.get(path).has(id)) errors.push(`${path}: missing ARIA target ${id}`);
    }
  }
  for (const reference of [...attr(html, "href"), ...attr(html, "src")]) {
    const url = new URL(reference, "https://local.invalid" + path);
    if (url.origin !== "https://local.invalid") {
      if (!["https:", "mailto:"].includes(url.protocol)) errors.push(`${path}: unexpected URL ${reference}`);
      continue;
    }
    checked++;
    if (url.hash && !ids.get(url.pathname)?.has(decodeURIComponent(url.hash.slice(1)))) {
      errors.push(`${path}: missing fragment ${reference}`);
    }
    if (!pages.has(url.pathname)) {
      try {
        await access(resolve("dist", "." + url.pathname));
      } catch {
        errors.push(`${path}: missing asset ${reference}`);
      }
    }
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Checked ${checked} internal link and asset references, plus duplicate IDs and ARIA targets.`);
}
