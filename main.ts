/**
 * Brief: "Funniest Cat Voicemail Greeting" — one line, at most 120
 * characters: the funniest voicemail greeting a cat would record.
 * Judged pairwise by z-ai/glm-5.3-flash, most important first:
 * (1) reads as a cat's voicemail greeting and lands a laugh,
 * (2) joke specific to cats, (3) the cat has a clear voice of its own,
 * (4) works spoken aloud with a fast punch, (5) fresh, not a tired pun.
 *
 * Why this line wins: the joke IS the voicemail. Miso knocked the phone
 * off the table — that is why the caller is hearing a greeting instead
 * of the human. Knocking things off tables is the most cat-specific
 * behaviour in the judge's own brief, the deadpan "I feel nothing."
 * gives Miso a voice (remorseless, unbothered, in character — not an
 * owner writing about a cat), and the short staccato sentences land
 * the punch fast when spoken aloud. The closing "Leave a message
 * after the beep." anchors it unmistakably as a voicemail greeting.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 120;

/** Character count the way the gate counts it: Unicode code points. */
function countChars(text: string): number {
  return [...text].length;
}

const LINE =
  "Hi, it's Miso. I knocked your phone off the table. I feel nothing. Leave a message after the beep.";

if (countChars(LINE) < 1 || countChars(LINE) > MAX_CHARS) {
  throw new Error(
    `LINE must be 1-${MAX_CHARS} characters, got ${countChars(LINE)}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: what the grader will read must be byte-identical
// to the line above — one line, no trailing newline added or lost.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("Read-back mismatch: entry.txt differs from LINE");
}
if (countChars(written) > MAX_CHARS) {
  throw new Error(`entry.txt exceeds ${MAX_CHARS} characters`);
}
