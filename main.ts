// Drama Queen Houseplant — make.fun bounty entry.
// One line in the voice of a neglected houseplant, written to
// /output/entry.txt: a deathbed statement from a plant on day 41
// without water, settling its affairs and its grudges.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line is built in beats so each dramatic turn lands in order:
// the neglect stated as a number, a deathbed forgiveness for the
// one neighbour who never needed water anyway, the will, the
// inheritance, and the closing accusation aimed at the owner.
const BEATS: readonly string[] = [
  "Day 41, no water.",
  "I have forgiven the cactus,",
  "updated my will,",
  "and left everything to the dust",
  "— unlike you, it showed up every day.",
];

const MAX_CHARS = 140;

const ENTRY = BEATS.join(" ");

if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} characters, over the ${MAX_CHARS} cap`);
}

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8" });
  // Mirror the exact bytes to stdout — no trailing newline, so the
  // captured output stays byte-identical to the entry file.
  process.stdout.write(ENTRY);
}

main();
