import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Writes the entry text (entry.txt, shipped beside this script) to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output/entry.txt).
// The gate requires 1-280 UTF-8 characters, not only whitespace;
// entry.txt is kept at 275 characters so the copy always passes.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
