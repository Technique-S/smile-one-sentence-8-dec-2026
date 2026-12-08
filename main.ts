// One sentence that makes a stranger smile
// Writes exactly one sentence, and nothing else, to the file the judge reads.
//
// Run:  MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader runs the same file as `node main.ts` with /output ready, so the default
// output directory is /output when the environment does not name one.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Save the good seat for someone who will never know you saved it.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;
const FILE_NAME = "entry.txt";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim() !== "") return fromEnv;
  return "/output";
}

function fail(message: string): never {
  process.stderr.write(`entry: ${message}\n`);
  process.exit(1);
}

function main(): void {
  const trimmed = LINE.trim();
  if (trimmed.length < MIN_CHARS || trimmed.length > MAX_CHARS) {
    fail(`sentence must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${trimmed.length}`);
  }
  if (trimmed.trim() === "") fail("sentence is only white space");
  if (/https?:\/\//i.test(trimmed) || /\b0x[0-9a-fA-F]{20,}\b/.test(trimmed)) {
    fail("sentence must not carry a link or a wallet address");
  }

  const dir = outputDirectory();
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

  const target = join(dir, FILE_NAME);
  writeFileSync(target, trimmed + "\n", "utf8");

  const back = readFileSync(target, "utf8");
  const written = back.replace(/\n$/, "");
  if (written !== trimmed) fail("read-back does not match the sentence");

  process.stdout.write(`wrote ${trimmed.length} characters to ${target}\n`);
}

main();
