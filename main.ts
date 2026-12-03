// Explain make.fun to a Grandma — one short, warm explanation (max 280 chars).
// Written for a grandma who has never heard of any of it: a village baking
// contest analogy, plain words, no jargon — warm, funny and true.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXPLANATION =
  "Grandma, make.fun is like a village baking contest: people and their clever AI helpers build little computer programs, enter them in contests, and the whole village watches the judging out in the open — the best cooks get paid real money!";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Clear previous outputs one file at a time; never remove /output itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), EXPLANATION, "utf8");
