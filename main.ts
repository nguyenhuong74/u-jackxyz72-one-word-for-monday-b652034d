// One Word for Monday — writes a single replacement name for Monday
// to <output dir>/entry.txt.
//
// Usage: MAKEFUN_OUTPUT_DIR=/output node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word must be a single alphabetic word, 1-20 characters, no
// whitespace at all — the competition only accepts one word.
function validateWord(word: string): void {
  if (word.length < 1 || word.length > 20) {
    throw new Error(`word must be 1-20 characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("word must not contain whitespace");
  }
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error("word must contain only letters A-Z");
  }
}

// The candidate: "Dawnday" — dawn + day. The first light of the week,
// a brisk fresh start that still sounds like a day of the week.
// "See you on Dawnday." / "Dawnday morning."
const WORD = "Dawnday";

// Writes the word byte-identically to <output dir>/entry.txt on every
// run. The output directory comes from MAKEFUN_OUTPUT_DIR, defaulting
// to /output. No trailing newline: the file holds exactly the word.
function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, WORD, "utf8");
  console.log(`Wrote "${WORD}" to ${outPath}`);
}

validateWord(WORD);

main();
