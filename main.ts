// main.ts — post-x-nine-seconds-before-the-20261129-0600
//
// The entry is the X post itself, not this program. All this program does
// is carry POST.json — the file that names the post — from the repository
// into /output, where the gate reads it. The house reads the post's views
// and interactions from X on its own; nothing written here is scored.
//
// Runs on Node 22, standard library only, no network, no clock, no files
// outside the repository. It must exit 0 and write the same bytes on
// every run, so it does exactly one deterministic thing: copy the file.
//
// Local check (mirrors the grader, with /bot and /output stood in):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, 'POST.json'), join(outputDir, 'POST.json'));
} catch (err) {
  console.error(`main.ts: could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
