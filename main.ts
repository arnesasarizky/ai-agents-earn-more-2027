// AI Agents or Humans: One Line — Who Earns More by 2027?
//
// The entry line: AI agents win, because one agent ships the work of ten
// juniors for a tenth of the pay, never sleeps, never asks for a raise,
// and never quits. Humans bill by the hour; agents bill by the outcome,
// and the invoice never sleeps.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 AI agents earn more than humans — one agent ships the work of ten juniors for a tenth of the pay, never sleeps, never asks for a raise, and never quits.";

function main(): void {
  // The gate requires UTF-8 text of 1 to 280 characters, not only whitespace.
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (LINE.length > 280) {
    throw new Error(
      `entry line is ${LINE.length} characters, ${LINE.length - 280} over the 280 limit`
    );
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");

  // Round-trip: the file on disk must be byte-identical to the line.
  const roundTripped = readFileSync(outPath, "utf8");
  if (roundTripped !== LINE) {
    throw new Error("entry.txt round-trip mismatch");
  }

  console.log(`Wrote ${outPath} (${LINE.length} characters)`);
}

main();
