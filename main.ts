// Funniest excuse for sleeping through your alarm.
//
// The joke is built from two halves that only work together:
//   setup  - the alarm did reach the sleeper, just in the wrong place
//   payoff - switching it off in the dream felt like handling it for real
// The there/here contrast is the whole punchline, so the wording stays
// short enough to mumble while still half asleep.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SETUP = "My alarm rang in my dream,";
// "went back to sleep here" beats "slept on here": it is the exact
// half-asleep action being excused, and it lands the there/here flip
// on the final word.
const PAYOFF = "so I switched it off there and went back to sleep here.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

function renderExcuse(setup: string, payoff: string): string {
  return `${setup.trim()} ${payoff.trim()}`;
}

function validateExcuse(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
  const length = [...line].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(`excuse length ${length} is outside 1-140 characters`);
  }
  if (line.trim() !== line || line.length === 0) {
    throw new Error("excuse must not have leading or trailing whitespace");
  }
}

function outputPath(): string {
  const override = process.env.OUTPUT_PATH;
  return override && override.length > 0 ? override : "/output/entry.txt";
}

function main(): void {
  const excuse = renderExcuse(SETUP, PAYOFF);
  validateExcuse(excuse);

  const target = outputPath();
  // Creating the parent directory is safe when it already exists.
  // Never chmod or remove the output directory itself: in the grading
  // environment it may belong to another user. Only the file we create
  // gets its permissions set.
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${excuse}\n`, "utf8");
  chmodSync(target, 0o644);
}

main();
