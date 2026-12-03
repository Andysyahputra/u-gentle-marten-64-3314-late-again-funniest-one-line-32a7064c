// Late Again: Funniest One-Line Excuse
// Writes exactly one line — the excuse — to /output/entry.txt.
// Node built-ins only. No network, no randomness, no clock reads,
// no environment reads. The output is fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late. My neighbour asked me to witness his will. Apparently \u201ccan we hurry this up?\u201d sounded threatening.";

// The gate requires one line of 1-159 characters. Fail loudly instead
// of writing something the scorer would reject.
if (EXCUSE.includes("\n") || EXCUSE.length < 1 || EXCUSE.length > 159) {
  throw new Error("excuse must be a single line of 1-159 characters");
}

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
