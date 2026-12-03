// The One-Line Laugh-Off — entry program.
// Writes a single original funny line to <output>/entry.txt.
// The line has to land entirely on its own: no title, no setup, no
// explanation around it. It is the whole entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: asking a dog for a second opinion is a dead-end errand, and
// the joke turns on the last clause — the dog literalises the idiom by
// eating the first opinion, so there is nothing left to compare it with.
// The period in the middle is the beat: setup, then payoff. Every word
// earns its place; trimming any of them loses either the setup or the turn.
const LINE =
  "I asked my dog for a second opinion. He ate the first one.";

// The gate: 1-200 UTF-8 characters, and not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
} catch (err) {
  // Running by hand outside the grader: /output may not be writable.
  // Fall back to a local ./output directory instead of failing.
  if (process.env.MAKEFUN_OUTPUT_DIR || (err as NodeJS.ErrnoException).code !== "EACCES") {
    throw err;
  }
  const fallback = join(process.cwd(), "output");
  mkdirSync(fallback, { recursive: true });
  writeFileSync(join(fallback, "entry.txt"), LINE, "utf8");
}
