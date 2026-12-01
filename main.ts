// Placard from 3026 — one deadpan museum wall card, one sentence.
// The program writes the placard text to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const placard =
  "The robot vacuum, a flat disc that roamed the house each night eating dust, hair and the occasional charging cable, was treated as a pet, given a name, and apologised to whenever it became wedged under the sofa.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), placard, "utf8");
