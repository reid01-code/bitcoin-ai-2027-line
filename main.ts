import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By the end of 2027, at least one AI agent will hold its own Bitcoin wallet, earn sats for completed work, and spend them without a human clicking approve.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`LINE must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.includes("\r") || LINE.includes("\n")) {
  throw new Error("LINE must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading or trailing whitespace");
}
if (LINE.includes("  ")) {
  throw new Error("LINE must not contain double spaces");
}
// On-subject guard: the prediction must name 2027, so the line cannot
// drift into a timeless slogan the end of 2027 could never prove wrong.
if (!LINE.includes("2027")) {
  throw new Error("LINE must name 2027");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt bytes differ from LINE");
}
console.log(LINE);
