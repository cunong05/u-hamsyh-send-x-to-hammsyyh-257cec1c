// main.ts — entry program for the make.fun bounty
// "Send X to @hammsyyh_" (u-hamsyh-send-x-to-hammsyyh-257cec1c).
//
// The entry is a short video posted natively on X; this repository hands
// in that post's address. All this program has to do is copy POST.json
// from the repository root into the output directory, byte for byte.
//
// Deterministic by construction: no network, no wall clock, no files
// outside the repository. Two runs write identical bytes.
//
// Run the way the grader does:
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const src = join(botDir, "POST.json");
const raw = readFileSync(src, "utf8");

// Fail loudly on a malformed hand-in instead of silently copying it:
// POST.json must be a JSON object naming the post's address.
let post: unknown;
try {
  post = JSON.parse(raw);
} catch {
  throw new Error(`POST.json is not valid JSON: ${src}`);
}
if (
  typeof post !== "object" ||
  post === null ||
  typeof (post as { url?: unknown }).url !== "string"
) {
  throw new Error(`POST.json must be a JSON object with a string "url": ${src}`);
}

mkdirSync(outDir, { recursive: true });
// Write the original bytes back out, unchanged, so the copy is exact.
writeFileSync(join(outDir, "POST.json"), raw, "utf8");
