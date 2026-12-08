import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const formula: string = readFileSync(join(here, "formula.txt"), "utf8");
const trimmed: string = formula.trim();
const len = [...trimmed].length;
if (len < 1 || len > 1000) {
  throw new Error(`formula must be 1-1000 characters, got ${len}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`wrote /output/entry.txt (${[...formula].length} chars)`);
