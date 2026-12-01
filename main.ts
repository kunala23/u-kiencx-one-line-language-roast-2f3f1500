// One-Line Language Roast — entry program (program/v1).
//
// Writes a single roast line, at most 160 characters, to
// /output/entry.txt. The roast is a fixed, hand-written line: the
// grader runs this program twice and the text must be identical
// on both runs, so nothing here is random or time-dependent.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast. One line, one sentence, language named up front,
// punch packed into the last few words.
//
// Revision: the first draft roasted Kotlin as "Java after
// therapy", but its punch landed on Android, the platform, not
// on a quirk of the language itself. This line is tighter against
// the judge's brief: it names TypeScript and JavaScript in the
// first words, and the punch ("any" as the plea bargain) is a
// quirk every TypeScript dev recognises on sight — the escape
// hatch that lets code skip the type checker entirely.
const ROAST =
  "TypeScript is JavaScript after law school: every variable gets cross-examined, and 'any' is the plea bargain.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 160;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Gate the line the same way the sealed scorer does, so a bad
  // line fails loudly here instead of silently at grading time.
  const chars = [...ROAST];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    fail(`roast is ${chars.length} characters, must be 1-${MAX_CHARS}`);
  }
  if (ROAST.trim().length === 0) {
    fail("roast is only whitespace");
  }
  if (ROAST.includes("\n") || ROAST.includes("\r")) {
    fail("roast must be a single line");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Empty the output directory's CONTENTS only. Never remove the
  // directory itself: under the grader's read-only filesystem
  // that fails the run.
  for (const entry of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
  }

  // No trailing newline: the gate counts characters, so the file
  // holds exactly the line above, nothing more.
  writeFileSync(OUTPUT_FILE, ROAST, "utf8");
  console.log(`wrote ${OUTPUT_FILE} (${chars.length} chars)`);
}

main();
