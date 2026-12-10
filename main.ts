// The Funniest One-Line Excuse for Being Late
// Writes exactly one line (1-120 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The lift stopped at every floor to apologise for the previous one, so I'm late with it.";

// Gate guard: the entry must be a single line of 1-120 characters,
// with no stray whitespace at either end (the judge reads it raw).
const line = EXCUSE.trim();
if (
  line.length < 1 ||
  line.length > 120 ||
  line.includes("\n") ||
  line.includes("\r") ||
  line !== EXCUSE
) {
  throw new Error(`excuse must be one clean line of 1-120 chars, got ${EXCUSE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
