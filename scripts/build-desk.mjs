import { cp, mkdir, readFile, writeFile } from "node:fs/promises";

const article = await readFile("public/offscript-desk.html", "utf8");
const [script, styles] = await Promise.all([
  readFile(".desk-beam-build/beam.js", "utf8"),
  readFile(".desk-beam-build/beam.css", "utf8"),
]);
if (!article.includes("<!-- desk-beam-styles -->") || !article.includes("<!-- desk-beam-script -->")) {
  throw new Error("The article is missing its beam build placeholders.");
}
const html = article
  .replace("<!-- desk-beam-styles -->", () => `<style>${styles}</style>`)
  .replace("<!-- desk-beam-script -->", () => `<script type="module">${script.replace(/<\/script/gi, "<\\/script")}</script>`);
await mkdir("dist-desk", { recursive: true });
await writeFile("dist-desk/offscript-desk.html", html);
await cp("public/offscript-desk", "dist-desk/offscript-desk", { recursive: true });
