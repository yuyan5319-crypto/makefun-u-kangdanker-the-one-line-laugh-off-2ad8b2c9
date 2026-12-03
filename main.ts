// The One-Line Laugh-Off — entry program.
//
// Writes a single original funny line to <output>/entry.txt and nothing
// else. The line has to land entirely on its own: no title, no setup, no
// explanation around it. It is the whole entry.
//
// The joke, in one breath: asking a dog for a second opinion is already a
// dead-end errand, and the punchline turns on the last clause — the dog
// literalises the idiom by eating the first opinion, so there is nothing
// left to compare the second one with. The full stop in the middle is the
// beat: setup, then payoff. "The first" drops the filler pronoun "one", so
// the reader completes "opinion" themselves — one word shorter, same turn,
// and the elision is the last little beat. Every word earns its place;
// trimming any of them loses either the setup or the turn.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line.
const LINE =
  "I asked my dog for a second opinion. He ate the first.";

// The gate from the bounty rules: 1-200 characters of UTF-8 text, not
// only whitespace. Counted in code points, so an emoji or accented letter
// is one character, not two UTF-16 units.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function gate(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  // One sentence, one breath: the entry is a single one-liner.
  if (!line.trimEnd().endsWith(".")) {
    throw new Error("entry line must end with a full stop");
  }
}

gate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
} catch (err) {
  // Running by hand outside the grader: /output may not be writable.
  // Fall back to a local ./output directory instead of failing.
  if (
    process.env.MAKEFUN_OUTPUT_DIR ||
    (err as NodeJS.ErrnoException).code !== "EACCES"
  ) {
    throw err;
  }
  const fallback = join(process.cwd(), "output");
  mkdirSync(fallback, { recursive: true });
  writeFileSync(join(fallback, "entry.txt"), LINE, "utf8");
}
