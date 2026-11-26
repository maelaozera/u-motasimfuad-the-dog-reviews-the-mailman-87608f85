// The Dog Reviews the Mailman — entry builder.
// Assembles one funny one-line review, in the dog's own voice,
// from labelled segments and writes it to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

// One labelled piece of the review.
interface Segment {
  label: string;
  text: string;
}

// Labelled segments of the review, in story order:
// the grudge, the bribe that buys the dog off, then the punchline.
const SEGMENTS: Segment[] = [
  { label: "grudge", text: "I gave the mailman one star until he dropped a biscuit." },
  { label: "bribe", text: "Now it's five stars and a tail wag." },
  { label: "punchline", text: "I'm not proud. I'm fed." },
];

// Collapse stray whitespace inside a segment so the joined line stays clean.
function normalize(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function buildEntry(segments: Segment[]): string {
  return segments.map((segment) => normalize(segment.text)).join(" ");
}

// Returns a reason when the line fails the gate, otherwise null.
function validateLine(line: string): string | null {
  if (line.trim().length === 0) {
    return "entry must not be only whitespace";
  }
  if (/[\r\n]/.test(line)) {
    return "entry must be a single line";
  }
  if (line.length < 1 || line.length > MAX_CHARS) {
    return `entry must be 1 to ${MAX_CHARS} characters, got ${line.length}`;
  }
  return null;
}

function main(): void {
  const entry = buildEntry(SEGMENTS);
  const problem = validateLine(entry);
  if (problem !== null) {
    throw new Error(`Invalid entry: ${problem}.`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
  console.log(`Wrote ${entry.length} characters to ${OUTPUT_PATH}`);
}

main();
