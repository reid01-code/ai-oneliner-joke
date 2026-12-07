// Original AI one-line joke — one-line entry.
// Node, standard library only. Validates the line, writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt, reads it back to prove the bytes match,
// then prints the line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked an AI to write me a joke, and it said it needed more data, a bigger budget, and a manager to blame.";

const MAX_LENGTH = 280;

if (!LINE || LINE.length > MAX_LENGTH) {
  throw new Error(
    `Entry line must be 1-${MAX_LENGTH} characters, got ${LINE.length}.`,
  );
}
if (!LINE.endsWith(".")) {
  throw new Error("Entry line must end with a full stop.");
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error(
    "Entry line must be a single line with no surrounding whitespace.",
  );
}
// The joke must be about AI and stay plain text: no quotes, no hashtags.
if (!/AI/.test(LINE)) {
  throw new Error("Entry line must be AI-themed.");
}
if (/["#@]/.test(LINE)) {
  throw new Error("Entry line must be plain text with no quotes, tags or mentions.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set.");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LINE + "\n") {
  throw new Error(
    "Read-back mismatch: entry.txt bytes do not match the entry line.",
  );
}
console.log(LINE);
