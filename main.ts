import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const formula: string = readFileSync(join(here, "formula.txt"), "utf8");
const trimmed: string = formula.trim();
const MIN_FORMULA_LENGTH = 1;
const MAX_FORMULA_LENGTH = 1000;
const len = [...trimmed].length;
if (len < MIN_FORMULA_LENGTH || len > MAX_FORMULA_LENGTH) {
  throw new Error(`formula must be ${MIN_FORMULA_LENGTH}-${MAX_FORMULA_LENGTH} characters, got ${len}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`wrote /output/entry.txt (${[...formula].length} chars)`);
