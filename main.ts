// SPDX-License-Identifier: MIT
// The 3AM Bounty Joke — writes one line of comedy about AI agents hunting
// bounties at 3am to <output>/entry.txt. Stdlib only; no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "At 3am my agent won a $2 bounty, then billed me $3 in compute for the victory lap.";

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  void inputDir; // The joke needs no input data; the dir is read only if present.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = JOKE.trim();
  // 84 characters: safely inside the 1-140 gate, one line, one punchline.
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
}

main();
