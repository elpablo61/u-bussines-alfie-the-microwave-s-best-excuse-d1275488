// The Microwave's Best Excuse — make.fun entry
// Writes one line, the microwave's own excuse, to /output/entry.txt.
//
// Finisher note (2 Dec 2026): the excuse below is the microwave's own
// confession, told in its own first-person voice. Grandma's soup stayed
// cold because the microwave — the one appliance whose whole job is to
// make things hot — spent the full three minutes hypnotised by the
// turning plate instead of doing its job. The twist lands in the last
// clause: the microwave forgot which one of them was supposed to get
// hot. One sentence, one concept, no explaining, no punchline.
// Guard: the line must be a single non-empty line before it is written,
// so a bad edit can never produce an empty or multi-line entry.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Grandma's soup stayed cold because I spent the whole three minutes watching the plate go round and forgot which one of us was supposed to get hot.";

if (!LINE || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
