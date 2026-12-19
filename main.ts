import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line entry for the fridge-at-midnight bounty.
const ENTRY =
  "At midnight my fridge is not judging what I eat, it is judging that I opened it again hoping the leftovers had become a different meal.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${ENTRY.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${ENTRY}\n`, "utf8");

console.log(`Wrote 1 line (${ENTRY.length} characters) to ${outputPath}`);
