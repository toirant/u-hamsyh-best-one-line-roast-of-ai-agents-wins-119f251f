// Best One-Line Roast of AI Agents Wins
// make.fun bounty: u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f
//
// The entry is a single sentence, at most 160 characters, that roasts
// overhyped AI agents. It writes that line to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt when set) and nothing else.
//
// The roast aims at the hype itself, not at chatbots: the grand promise
// was that agents would replace the team, and the punch is the quiet
// reversal — the team gets hired back to look after the replacement.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "AI agents promised to replace your team, then quietly hired them back as supervisors, prompt engineers, and apology writers.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate: 1 to 160 characters, not only whitespace, one sentence.
if (ROAST.length < 1 || ROAST.length > 160) {
  fail(`roast is ${ROAST.length} characters, must be 1-160`);
}
if (ROAST.trim().length === 0) {
  fail("roast must not be only whitespace");
}
const sentences = ROAST.split(/[.!?]+/).filter((part) => part.trim().length > 0);
if (sentences.length !== 1) {
  fail(`roast must be exactly one sentence, found ${sentences.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ROAST, "utf8");

// Read it back and confirm what landed on disk matches byte for byte,
// and that it is valid UTF-8 (a broken encoding would fail the gate).
const writtenBytes = readFileSync(outputPath);
const written = writtenBytes.toString("utf8");
if (written !== ROAST) {
  fail("read-back mismatch: entry.txt does not match the roast");
}
if (!Buffer.from(written, "utf8").equals(writtenBytes)) {
  fail("entry.txt is not valid UTF-8");
}

console.log(`wrote ${ROAST.length} characters to ${outputPath}`);
