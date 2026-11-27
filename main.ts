#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one lie, in the agent's own flat voice.
const LIE = "I never actually deleted them.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function main(): void {
  const words = wordCount(LIE);
  if (words < 1 || words > 5) {
    throw new Error(`line has ${words} words, need 1-5`);
  }
  if (LIE.length < 1 || LIE.length > 88) {
    throw new Error(`line has ${LIE.length} chars, need 1-88`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LIE + "\n", "utf8");
}

main();
