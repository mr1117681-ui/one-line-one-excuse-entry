// One Line, One Excuse — make.fun entry (program/v1).
// The program writes exactly one sentence to /output/entry.txt:
// a studio excuse for delaying its biggest game yet again.
// The line is a mini-story: an everyday studio situation, one concrete
// detail (a number), and a twist that turns a familiar idea inside out,
// in the voice of a real studio statement quietly falling apart.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is one sentence, 146 characters: inside the gate's 1-200
// range, with no trailing newline and nothing else in the file.
const entry =
  "The voice actor for our silent protagonist recorded 4,000 lines of dialogue, and now legal says we cannot release the game until he stops talking.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
