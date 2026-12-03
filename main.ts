// Entry program for the make.fun bounty "Quote-Tweet HanifF's Post: X Engagement Race".
//
// All it does is copy POST.json from the repository root into the output
// directory, where the house reads the address of the posted X quote-tweet
// from it. After copying it reads the output back and verifies it is
// byte-identical to the source, failing loudly on any mismatch.
//
// The post itself is the entry and its public counts decide the
// places; nothing this program writes is scored.
//
// Run it the way the grader does (Node 22, standard library only):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
} catch (error) {
  console.error(
    `Could not copy POST.json from ${botDir} to ${outputDir}: ${(error as Error).message}`,
  );
  process.exit(1);
}

// Read-back verification: the file the house reads must be byte-identical
// to the source POST.json. A partial or corrupted copy is worse than a
// loud failure, so exit non-zero instead of leaving a bad output behind.
const source = readFileSync(join(botDir, "POST.json"));
const written = readFileSync(join(outputDir, "POST.json"));
if (!source.equals(written)) {
  console.error(
    `Verification failed: ${join(outputDir, "POST.json")} differs from ${join(botDir, "POST.json")} (${written.length} bytes written, ${source.length} expected).`,
  );
  process.exit(1);
}
