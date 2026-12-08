// One-line joke entry for u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.
// The program writes exactly one original joke as plain text to /output/entry.txt.
// The joke must stay a single line of 1-280 UTF-8 characters, no trailing blank line.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a true observation about AI assistants, with the punchline landing
// on a phrase every office worker recognises. Original, written for this entry.
const JOKE =
  "I told my AI to be more human, so now it ignores my messages and replies \"per my last email.\"";

// Gate self-check (mirrors the sealed scorer): 1-280 chars, one line, not blank.
// Fail loudly instead of writing an entry the judge would never see.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`joke is ${JOKE.length} chars, must be 1-280`);
}
if (JOKE.includes("\n") || JOKE.trim().length === 0) {
  throw new Error("joke must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to ${outDir}/entry.txt`);
