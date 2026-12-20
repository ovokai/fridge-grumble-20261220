import { mkdirSync, writeFileSync, chmodSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Revised: sharper fridge voice — the "cold" pun plus a closing jab
// at resolutions the leftovers have outlived.
const line =
  "2 AM, door wide open, you eating cheese in my light and calling ME cold—I've kept your leftovers alive longer than your resolutions.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
console.log(`chars: ${[...line].length}`);
