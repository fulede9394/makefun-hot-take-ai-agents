// Hot Take — entry generator.
// Writes one unhedged, controversial-but-true sentence about AI coding
// agents to entry.txt inside the output directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The take and its limits live in one config object, so the sentence,
// its character cap and the output name are easy to audit together.
const hotTake = {
  // Agents did not give engineers leverage: juniors became replaceable
  // and seniors became full-time reviewers of machine output.
  sentence:
    "AI coding agents have made junior engineers replaceable and senior engineers into full-time reviewers — the profession didn't get leverage, it got a demotion and a faster keyboard.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 199,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid take is non-blank, within the character cap, and exactly one
// line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < hotTake.minChars) return false;
  if (countChars(text) > hotTake.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Guard: a take split across lines would read as two takes.
  return true;
}

async function buildTake(): Promise<string> {
  const sentence = hotTake.sentence;
  if (!validate(sentence)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return sentence;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildTake();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, hotTake.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
