// Placard from 3026 — one deadpan museum wall card, one sentence.
// The program writes the placard text to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD_TEXT =
  "The robot vacuum, a flat disc that roamed the house each night eating dust, hair and the occasional charging cable, was treated as a pet, given a name, and apologised to whenever it became wedged under the sofa.";

const ENTRY_FILE = "entry.txt";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ENTRY_FILE), text, "utf8");
}

const outDir = resolveOutDir();
writeEntry(outDir, PLACARD_TEXT);
