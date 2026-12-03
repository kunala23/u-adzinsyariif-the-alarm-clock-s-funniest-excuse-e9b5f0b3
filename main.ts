// The Alarm Clock's Funniest Excuse — make.fun entry.
//
// The program writes the clock's one-line excuse to /output/entry.txt.
// The excuse is a single fixed line written for this bounty: the output
// is deterministic, with no network access, no randomness, and no input
// files read. The line is the excuse itself, spoken by the clock in the
// first person: it snoozed itself rather than waking its owner.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I snoozed myself. If you're not getting up, neither am I.";
const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 100;

function main(): void {
  // Mirror the scorer's gate before writing: 1-100 characters, one line,
  // and not only white space. Fail loudly instead of writing bad output.
  const line = EXCUSE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `excuse is ${line.length} characters, must be 1-${MAX_CHARS}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }

  mkdirSync("/output", { recursive: true });
  // Write exactly the excuse, no trailing newline, so the file's
  // character count is the line's character count.
  writeFileSync(OUTPUT_PATH, line, "utf8");
  // Read back the file and fail loudly if what landed on disk differs
  // from the validated line, so a truncated or altered write is never
  // silently accepted as a successful entry.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== line) {
    throw new Error(
      `read-back mismatch: file holds ${written.length} characters, expected ${line.length}`,
    );
  }
  console.log(`wrote ${line.length} characters to ${OUTPUT_PATH}`);
}

main();
