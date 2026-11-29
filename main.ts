// mf-post-x-nine-seconds — entry gate helper.
//
// Reads POST.json (the address of the X post carrying the 9-second
// video) from the repo root and copies it into the output directory
// the make.fun gate inspects. Plain Node, no dependencies.

import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The bot dir is the repo root (where POST.json lives); the output
// dir is where the gate expects the copied file. Both come from the
// environment when the kit runs us, with local defaults.
const BOT_DIR = resolve(process.env.MAKEFUN_BOT_DIR ?? ".");
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "out");

const INPUT_PATH = join(BOT_DIR, "POST.json");
const OUTPUT_PATH = join(OUTPUT_DIR, "POST.json");

// Read and parse the post record. A missing or malformed POST.json
// is a hard failure: there is nothing meaningful to hand the gate.
const rawPost = readFileSync(INPUT_PATH, "utf8");
const post = JSON.parse(rawPost) as { url?: unknown };

if (typeof post.url !== "string" || post.url.length === 0) {
  throw new Error(`POST.json at ${INPUT_PATH} has no usable "url" field`);
}

// Copy the record into the output directory, creating it first so
// the gate always finds the file even on a fresh checkout.
import { mkdirSync, writeFileSync } from "node:fs";

function main(): void {
  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    writeFileSync(OUTPUT_PATH, JSON.stringify(post, null, 2) + "\n", "utf8");
    console.log(`Copied ${INPUT_PATH} -> ${OUTPUT_PATH}`);
    console.log(`Post URL: ${post.url}`);
  } catch (error) {
    console.error(`Failed to write output to ${OUTPUT_PATH}:`, error);
    process.exit(1);
  }
}

main();
