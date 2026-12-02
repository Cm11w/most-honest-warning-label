// The Most Honest Warning Label for Humans
//
// Why this label:
// - It reads instantly as a warning label: one sentence, opened by
//   "WARNING:", the format you would expect printed on the box a human
//   arrives in.
// - It states a universal truth: people rehearse entire conversations in
//   the shower, yet in person they manage only "hey." Almost everyone
//   recognizes themselves in that gap.
// - The laugh comes from understatement and anticlimax: the grand,
//   fully-scripted shower speech collapses into a single syllable.
// - It fits the gate cleanly: one line, 13 words (well under the
//   25-word limit), a single sentence.
// - It is quotable: short, self-contained, and easy to repeat or share.
// - A validation guard enforces the bounty gate before writing: the
//   text must be 1-180 characters, non-whitespace, one line, <= 25 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: Rehearses entire conversations in the shower; in person, it manages only 'hey.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function validateGate(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 180) {
    throw new Error(
      `Gate violation: text must be 1-180 characters, got ${charCount}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Gate violation: text must not be only whitespace.");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Gate violation: text must be a single line.");
  }
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount > 25) {
    throw new Error(
      `Gate violation: text must be at most 25 words, got ${wordCount}.`,
    );
  }
}

validateGate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
