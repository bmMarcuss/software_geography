#!/usr/bin/env node
// Rebalance the `correct` distribution of MCQ questions by swapping options.
// Reads a question file, parses each MCQ block, then for selected questions
// swaps the correct option with one at a target index to shift the distribution
// toward a more uniform 0/1/2/3 spread.
//
// Usage: node scripts/balance-correct.mjs <file>
// The script PREVIEWS the changes and writes them in place.

import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/balance-correct.mjs <file>");
  process.exit(1);
}
const path = join(here, "..", "src", "data", "questions", file);
let src = readFileSync(path, "utf8");

// Use the same regex as the audit, but capturing the entire literal block too.
const re = /(\{\s*q:\s*"(?:\\.|[^"\\])*"\s*,\s*a:\s*\[)([\s\S]*?)(\]\s*,\s*correct:\s*)(\d)(\s*,?\s*\})/g;

const blocks = [];
let m;
while ((m = re.exec(src)) !== null) {
  const head = m[1];
  const arrSrc = m[2];
  const mid = m[3];
  const correct = Number(m[4]);
  const tail = m[5];
  const index = m.index;
  const length = m[0].length;
  blocks.push({ head, arrSrc, mid, correct, tail, index, length });
}

const counts = [0, 0, 0, 0];
for (const b of blocks) counts[b.correct]++;
console.log(`Before: ${counts.join(" / ")} (total ${blocks.length})`);

const target = Math.floor(blocks.length / 4);
const want = [target, target, target, target];
// distribute remainder
for (let i = 0; i < blocks.length - target * 4; i++) want[i]++;
console.log(`Target: ${want.join(" / ")}`);

// Make changes to blocks (in-memory) to shift correct values toward target.
// Strategy: for each block where current correct index has overflow, swap that
// option with the option currently at an under-represented index.
const current = [...counts];

// Pseudo-random but deterministic shuffle of block order so we don't always
// rebalance from the top.
let seed = 12345;
function rng() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 0xffffffff; }
const order = [...blocks.keys()].sort(() => rng() - 0.5);

for (const idx of order) {
  // Determine if we should swap.
  let overflow = -1;
  for (let i = 0; i < 4; i++) if (current[i] > want[i]) { overflow = i; break; }
  if (overflow === -1) break;
  const b = blocks[idx];
  if (b.correct !== overflow) continue;
  // Find an underrepresented target index that is not the current correct.
  let target = -1;
  for (let i = 0; i < 4; i++) if (current[i] < want[i] && i !== b.correct) { target = i; break; }
  if (target === -1) break;
  // Swap the option at `correct` with the option at `target`.
  // Parse the array source to locate the four string literals.
  const optRe = /"((?:\\.|[^"\\])*)"/g;
  const matches = [];
  let mm;
  while ((mm = optRe.exec(b.arrSrc)) !== null) {
    matches.push({ start: mm.index, end: mm.index + mm[0].length, text: mm[0], value: mm[1] });
  }
  if (matches.length !== 4) continue;
  // Build new arrSrc by replacing tokens.
  const a = matches[b.correct];
  const c = matches[target];
  // Replace c with a's text, then a with c's text. Splice carefully (later index first).
  const [first, second] = b.correct < target ? [a, c] : [c, a];
  let newArr = b.arrSrc;
  newArr = newArr.slice(0, second.start) + (second === a ? c.text : a.text) + newArr.slice(second.end);
  newArr = newArr.slice(0, first.start) + (first === a ? c.text : a.text) + newArr.slice(first.end);
  b.arrSrc = newArr;
  b.correct = target;
  b.dirty = true;
  current[overflow]--;
  current[target]++;
}

// Rebuild file content from blocks.
let out = "";
let cursor = 0;
for (const b of blocks) {
  out += src.slice(cursor, b.index);
  out += b.head + b.arrSrc + b.mid + String(b.correct) + b.tail;
  cursor = b.index + b.length;
}
out += src.slice(cursor);

writeFileSync(path, out);
console.log(`After:  ${current.join(" / ")}`);
console.log(`Wrote ${path}`);
