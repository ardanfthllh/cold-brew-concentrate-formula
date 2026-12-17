// The 3-Minute Barista Cold Brew Concentrate Formula — make.fun Mini entry.
//
// The whole entry is one recipe of at most 180 characters. Every character
// is spent on something the roaster judge can check: exact grams of coffee
// and water with the brew ratio spelled out (80g : 400g = 1:5), a grind
// cue a beginner can picture (coarse as sea salt), a timed stir, a steep
// time at a stated temperature (16h at 20C), the paper-filter step, the
// anti-bitterness secret (never squeeze the grounds, because pressing the
// fine particles through is what turns the cup bitter), and the serving
// dilution (1:2 with water or milk). No adjectives doing the work of
// numbers, and the steps run in the order a home brewer does them.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text, exactly as the judge will read it. It is 180 characters,
// the maximum the gate allows, so any edit here must recount before shipping.
const ENTRY =
  "80g coffee coarse as sea salt + 400g filtered water (1:5) in jar; stir 10s, cover, steep 16h at 20C. Paper-strain, never squeeze grounds (fines=bitter). Dilute 1:2 with water/milk.";

// Fail loudly instead of writing an entry the gate would reject: the text
// must be 1-180 characters, a single line, and not only whitespace.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Coordinator guard: no stray edge whitespace eating the 180 cap.
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  validateEntry(ENTRY);

  // The grader reads /output/entry.txt; OUTPUT_DIR lets a local run point
  // somewhere harmless instead. Create the folder if needed, but never
  // delete anything that is already in it.
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
