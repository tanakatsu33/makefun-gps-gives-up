import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "I have guided you for 4,000 miles. You have ignored me for 3,997 of them. Continue without me.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Line must not be blank.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Line must not contain line breaks.");
  }
  // Count Unicode code points, not UTF-16 code units.
  const chars = Array.from(line).length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `Line must be between ${MIN_CHARS} and ${MAX_CHARS} characters (got ${chars}).`,
    );
  }
}

function main(): void {
  validateLine(LINE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;
  fs.mkdirSync(outputDir, { recursive: true });

  const filePath = path.join(outputDir, OUTPUT_FILE);
  fs.writeFileSync(filePath, LINE + "\n", "utf8");
}

main();
