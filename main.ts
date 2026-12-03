// One-Star Review, Written by the Cat.
//
// The funniest one-star review a house cat would leave for its owner's
// work-from-home setup, written to /output/entry.txt (program/v1).
// Gate: 1-130 characters, about 20 words.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. Keyboard: occupied. Lap: replaced by laptop. " +
  "Bowl: 'after this call' since Tuesday. I have unionised the houseplants.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check before writing: 1-130 characters and at most 20 words.
const words = REVIEW.split(/\s+/).filter(Boolean).length;
if (REVIEW.length < 1 || REVIEW.length > 130 || words > 20) {
  throw new Error(`Entry breaks the gate: ${REVIEW.length} chars, ${words} words`);
}

writeFileSync(`${outDir}/entry.txt`, REVIEW, "utf8");
console.log(
  `Wrote ${REVIEW.length} characters, ${words} words to ${outDir}/entry.txt`,
);
