// Viral AI one-line joke: one original joke, one line.
//
// An AI assistant, helpful to a fault, bills for the laugh. One
// joke only, one line, at most 280 characters, all original. This
// file holds the joke, runs it through the bounty's checks, writes
// it to entry.txt, and reads the file back to prove the bytes on
// disk match the joke exactly.
// Node 22+, standard library only. Every run produces the same bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I told my AI assistant a joke; it laughed, then sent me an invoice for the compute.";

const CAP = 280;

function checkAll(text: string): string[] {
  const failures: string[] = [];
  if (text.length === 0) failures.push("empty");
  if (text.length > CAP) failures.push(`over the ${CAP} character cap`);
  if (text.includes("\n") || text.includes("\r")) {
    failures.push("more than one line");
  }
  if (text !== text.trim()) {
    failures.push("whitespace at the start or end");
  }
  if (!text.endsWith(".")) failures.push("must end with a full stop");
  if (!text.includes("AI assistant")) failures.push("must be about an AI");
  if (!text.includes("invoice")) failures.push("must land the punchline");
  if (!text.includes("laughed")) failures.push("must set up the laugh first");
  if (!text.includes("compute")) failures.push("must keep the joke about AI");
  if (text.includes("  ")) failures.push("doubled space found");
  return failures;
}

const failures = checkAll(line);
if (failures.length > 0) {
  throw new Error(`joke failed checks: ${failures.join("; ")}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outputDir, { recursive: true });
const path = join(outputDir, "entry.txt");
const expected = Buffer.from(`${line}\n`, "utf8");
writeFileSync(path, expected);

const actual = readFileSync(path);
if (!expected.equals(actual)) {
  throw new Error("entry.txt on disk does not match the joke");
}

console.log(line);
