// The GPS Has No Idea Where You Are — make.fun entry.
//
// What this program does: it writes exactly one joke line, spoken by a
// GPS navigation unit to a lost driver, to /output/entry.txt.
//
// Determinism contract: the output is a fixed string literal. There is
// no randomness, no clock, no environment input, no network access and
// no filesystem input, so two runs of this program always produce
// byte-identical output, as the grader requires.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line, kept as one constant so the output can never drift between
// runs. It is a single spoken sentence pair from the GPS itself: calm,
// chirpy, and confidently wrong about where the driver has ended up.
const GPS_LINE =
  "You have arrived at your destination. It is a lake. " +
  "Please exit the vehicle and begin your new life as a fish.";

// Gate limits from the competition: the entry must be UTF-8 text,
// between 1 and 200 characters, and not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < MIN_CHARS) {
    throw new Error("entry line is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (trimmed.split(/\s+/).length < 2) {
    throw new Error("entry line must be a real spoken line, not one word");
  }
  return line;
}

function main(): void {
  const line = validateLine(GPS_LINE);
  const outDir = "/output";
  const outFile = join(outDir, "entry.txt");
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, line + "\n", { encoding: "utf8" });
}

main();
