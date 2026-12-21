// scripts/build.mjs
// Builds dist/: compiles the SCSS to one linked stylesheet, fills the tile
// wall into the HTML pages, and copies the static files.

import { compile } from "sass";
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url).pathname;
const dist = root + "dist/";
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(root + "src/static", dist, { recursive: true });

const css = compile(root + "src/styles/main.scss", { style: "compressed" }).css;
// The file name carries a hash of its content, so a new version is never cached.
const cssName = `styles.${createHash("sha256").update(css).digest("hex").slice(0, 10)}.css`;
writeFileSync(dist + cssName, css);

// The tile wall behind the top of the page. A few tiles in the side columns
// take the color of one of the tools. A fixed seed keeps the layout the same.
// Colored tiles fail contrast under the gray intro text, so they go only in
// columns that are never under it at any screen width: 0 to 4 on the left
// (outside the page column) and 18 and up on the right (past the 42rem intro).
const COLS = 26;
const ROWS = 9;
function random(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = random(2026);
const TOOLS = ["locale", "speed", "jobs"];
let tiles = "";
for (let y = 0; y < ROWS; y++) {
  for (let x = 0; x < COLS; x++) {
    const side = x <= 4 || x >= 18;
    const lit = side && rand() < 0.16 ? ` tile--${TOOLS[Math.floor(rand() * 3)]}` : "";
    // The wall ripples out from the middle of the top row.
    const delay = Math.min(16, Math.floor(Math.abs(x - 12.5)) + y);
    tiles += `<span class="tile tile--d${delay}${lit}"></span>`;
  }
}

for (const page of ["index.html", "404.html"]) {
  const html = readFileSync(root + "src/" + page, "utf8").replace("STYLESHEET", "/" + cssName).replace("<!-- TILES -->", tiles);
  writeFileSync(dist + page, html);
}

console.log(`Built dist/ with ${cssName}`);
