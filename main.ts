// One Line: The Worst Advice You Ever Actually Followed
// A single confessional line of at most 140 characters, written to
// /output/entry.txt for the pairwise judge.
import { mkdirSync, writeFileSync } from "node:fs";

// The advice, followed twice, and the very concrete price: a badge
// demoted to parking-garage duty.
const line =
  '"Ask forgiveness, not permission" — HR has forgiven me twice; my badge now opens only the parking garage.';

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`line is ${line.length} chars; needs one line of 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/140 chars)`);
