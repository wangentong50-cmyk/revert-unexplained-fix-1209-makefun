// The One-Sentence Debugging Rule — make.fun entry.
// Angle: name the trap (a fix you cannot explain) and hand over the
// move (revert it) in the same breath; the disguise image makes it
// stick mid-debug. Writes one line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `When a fix works but you can't say why, revert it: an unexplained green test is just the bug wearing your patch as a disguise.`;

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);
// Structure: trap, imperative move, then the disguise image.
const colon = LINE.indexOf(":");
if (colon < 0 || !LINE.slice(0, colon).includes("revert it")) {
  throw new Error("rule lost its trap/move before the colon");
}
console.log("Structure check passed: trap and move before the image.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
