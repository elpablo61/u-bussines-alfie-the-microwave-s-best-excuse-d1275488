// The Microwave's Best Excuse — make.fun entry
// Writes one line, the microwave's own excuse, to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Grandma's soup stayed cold because I spent the whole three minutes watching the plate go round and forgot which one of us was supposed to get hot.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
