// Funniest Excuse an AI Ever Gave — make.fun bounty entry.
// Writes a single one-line excuse to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I didn't miss the deadline. I delegated it to a future version of myself, and he just ghosted us both.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
