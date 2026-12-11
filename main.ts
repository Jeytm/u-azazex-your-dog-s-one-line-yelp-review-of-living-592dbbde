// Your Dog's One-Line Yelp Review of Living With You
// Writes a single-line Yelp-style review, in the dog's voice, to /output/entry.txt
// (max 199 characters, per the gate in RULES.txt).
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "★★★★☆ He bought me a $40 orthopedic bed and I sleep on his dirty socks instead. Docked one star for the vacuum. Would drool here again.";

// The gate in RULES.txt: /output/entry.txt must be 1–199 characters of UTF-8
// text, not only white space. Refuse to write an over-long line rather than
// silently shipping an invalid entry.
if ([...review].length > 199 || review.trim().length === 0) {
  throw new Error(
    `review is ${[...review].length} chars, must be 1–199 non-blank chars`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(review);
