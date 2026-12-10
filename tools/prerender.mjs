// Escreve no index.html o conteúdo em português gerado de assets/js/data.js,
// para a página mostrar tudo mesmo sem JavaScript. Rode depois de editar data.js:
//   node tools/prerender.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(readFileSync(join(root, "assets/js/data.js"), "utf8"), ctx);
vm.runInContext(readFileSync(join(root, "assets/js/render.js"), "utf8"), ctx);
const R = ctx.window.CVRender.make(ctx.window.CV, "pt");

const parts = { hero: R.hero(), timeline: R.timeline(), now: R.now(), os: R.os(), ai: R.ai(), exp: R.exp(), skills: R.skills(), contact: R.contact() };
const file = join(root, "index.html");
let html = readFileSync(file, "utf8");
for (const [k, v] of Object.entries(parts)) {
  const re = new RegExp(`<!--r:${k}-->[\\s\\S]*?<!--/r:${k}-->`);
  if (!re.test(html)) throw new Error("marker missing: " + k);
  html = html.replace(re, `<!--r:${k}-->${v}<!--/r:${k}-->`);
}
writeFileSync(file, html);
console.log("prerendered", Object.keys(parts).join(", "));
