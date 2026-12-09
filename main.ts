// A Dog's One-Line Yelp Review — make.fun entry program.
// Writes the dog's one-line Yelp review to /output/entry.txt.
// No dependencies, no network, deterministic: every run writes identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "The vacuum: 1 star. It ate Gerald, my tennis ball of 4 years, then purred like it won.";

// The sealed gate wants UTF-8 text of 1-200 characters, exactly one line.
if (REVIEW.length < 1 || REVIEW.length > 200 || REVIEW.includes("\n")) {
  throw new Error("review must be a single line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
// Write the review exactly as-is: no trailing newline, so /output/entry.txt
// is byte-for-byte the 86-character line the judge reads.
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(REVIEW);
