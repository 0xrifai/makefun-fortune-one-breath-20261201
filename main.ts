/**
 * Fortune in One Breath — make.fun entry.
 *
 * Writes a single sentence of fortune-cookie wisdom for a person living
 * in 2026 to the absolute path /output/entry.txt (UTF-8, 1-80 chars).
 *
 * The line is composed here in code, validated against the gate, and
 * then written out. Nothing is read from the network, the git history,
 * or any file outside this repository.
 */
import { mkdirSync, writeFileSync } from "node:fs";

/** The gate: entry text must be 1-80 characters, not only whitespace. */
const MAX_CHARS = 80;

/** The fortune itself — one sentence, written fresh for this entry. */
const FORTUNE =
  "In a world that refreshes hourly, grow something that takes a season.";

/**
 * Validate a candidate fortune against the competition gate and return
 * it unchanged when it passes. Throws on any violation so a bad line
 * can never be written out silently.
 */
function validateFortune(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("fortune must not be empty or only whitespace");
  }
  if ([...line].length > MAX_CHARS) {
    throw new Error(
      `fortune is ${[...line].length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (trimmed !== line) {
    throw new Error("fortune must not have leading or trailing whitespace");
  }
  // A fortune is a single sentence: exactly one sentence terminator,
  // at the very end.
  const terminators = (line.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("fortune must be exactly one sentence");
  }
  return line;
}

/** Compose the entry line: validate, then hand it to the writer. */
function composeEntry(): string {
  return validateFortune(FORTUNE);
}

/**
 * Summarise the entry for the run log: its length in characters and
 * its sentence count, so a human reading the output can see at a
 * glance that the gate is satisfied.
 */
function describeEntry(line: string): string {
  const chars = [...line].length;
  return `fortune (${chars} chars, 1 sentence): ${line}`;
}

function main(): void {
  const entry = composeEntry();
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
  console.log(describeEntry(entry));
}

main();
