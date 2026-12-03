// The Houseplant's Complaint, One Line — make.fun entry
// Writes one text message, in the voice of a houseplant after a week
// without water, to /output/entry.txt. Gate: 1 to 140 characters of UTF-8
// text, and the brief caps the line at 20 words.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day 7. My leaves are curling, my soil is dust, and you just walked past carrying water for yourself.";

const CHAR_LIMIT = 140;
const MARGIN = 5;
const WORD_LIMIT = 20;
if (LINE.length > CHAR_LIMIT - MARGIN) {
  throw new Error(
    `Line is ${LINE.length} characters; must stay at or under ${CHAR_LIMIT - MARGIN}.`,
  );
}
if (LINE.split(/\s+/).length > WORD_LIMIT) {
  throw new Error(
    `Line is ${LINE.split(/\s+/).length} words; must stay at or under ${WORD_LIMIT}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters, ${LINE.split(/\s+/).length} words to /output/entry.txt`);
