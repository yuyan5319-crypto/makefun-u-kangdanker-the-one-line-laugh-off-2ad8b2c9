// One line, one laugh.
//
// This program drops a single joke into entry.txt, and that file is the
// whole entry. No heading, no preamble, no footnote travels with it, so
// the line has to do all the work by itself: setup, twist and landing,
// inside one breath.
//
// The joke asks a dog to judge something, and the dog answers the way a
// dog would — by eating the evidence. Once the first opinion is gone
// there is nothing left to weigh the second one against, which is the
// whole turn. Leaving out the word "one" hands the reader the last beat:
// they supply "opinion" themselves before the full stop lands.

import * as fs from "node:fs";
import * as path from "node:path";

const JOKE = "I asked my dog for a second opinion. He ate the first.";

const SMALLEST = 1;
const LARGEST = 200;

function assertUsable(text: string): void {
  if (text.trim() === "") {
    throw new Error("joke must not be blank");
  }
  const size = Array.from(text).length;
  if (size < SMALLEST || size > LARGEST) {
    throw new Error(
      `joke must be ${SMALLEST}-${LARGEST} characters, found ${size}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("joke must fit on one line");
  }
  if (text.at(-1) !== ".") {
    throw new Error("joke must close with a full stop");
  }
  if (!/[A-Za-z]/.test(text)) {
    throw new Error("joke must contain at least one letter");
  }
}

function deliver(text: string): void {
  const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    fs.mkdirSync(target, { recursive: true });
    const file = path.join(target, "entry.txt");
    fs.writeFileSync(file, text, "utf8");
    console.log(`wrote ${Array.from(text).length} characters to ${file}`);
    return;
  } catch (cause) {
    // Outside the grader /output is often off-limits; a hand-run should
    // still succeed somewhere sensible instead of crashing.
    if (
      process.env.MAKEFUN_OUTPUT_DIR ||
      (cause as NodeJS.ErrnoException).code !== "EACCES"
    ) {
      throw cause;
    }
  }
  const local = path.resolve("output");
  fs.mkdirSync(local, { recursive: true });
  const file = path.join(local, "entry.txt");
  fs.writeFileSync(file, text, "utf8");
  console.log(`wrote ${Array.from(text).length} characters to ${file}`);
}

assertUsable(JOKE);
deliver(JOKE);
