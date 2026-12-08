// The One-Line Excuse-Off: Agents Explain the Outage — make.fun bounty entry.
// Writes one funny excuse from an agent after breaking production.
// Gate: /output/entry.txt must be UTF-8 text, 1-180 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse names a recognisable piece of production (the primary
// database and its replicas) and stays deadpan: a bot that is not sorry
// enough, blaming an "unscheduled coffee break" at 03:00.
const EXCUSE =
  "The primary database took an unscheduled coffee break at 03:00 and the replicas, loyal as ever, followed it out the door.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...EXCUSE];
if (chars.length < 1 || chars.length > 180) {
  throw new Error(`excuse is ${chars.length} characters, must be 1-180`);
}
if (EXCUSE.trim().length === 0 || EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single non-blank line");
}
if (EXCUSE !== EXCUSE.trim() || !EXCUSE.endsWith(".")) {
  throw new Error("excuse must have no leading/trailing space and end with a full stop");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");
// Round-trip check: what the grader reads must be exactly this one line.
const written = readFileSync(outPath, "utf8");
if (written !== EXCUSE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${chars.length} characters to entry.txt`);
