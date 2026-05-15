// Rotates the correct option to a different index for questions whose correct
// index is over-represented in a file. Modifies the file in place.
//
// Usage: node scripts/rotate-correct.mjs <file> <fromIndex> <toIndex> <count> [seed]
//
// Picks the first N questions in the file with correct=fromIndex (after applying
// a deterministic seed-based selection) and rotates them so correct=toIndex.

import { readFileSync, writeFileSync } from "node:fs";

const [, , file, fromStr, toStr, countStr, seedStr] = process.argv;
const fromIdx = Number(fromStr);
const toIdx = Number(toStr);
const count = Number(countStr);
const seed = seedStr ? Number(seedStr) : 1;

let src = readFileSync(file, "utf8");
const re = /(\{\s*q:\s*"(?:\\.|[^"\\])*"\s*,\s*a:\s*\[\s*)((?:"(?:\\.|[^"\\])*"\s*,\s*){3}"(?:\\.|[^"\\])*"\s*,?)(\s*\]\s*,\s*correct:\s*)(\d)(\s*,?\s*\})/g;

// Collect matches with their indices
const matches = [];
let m;
while ((m = re.exec(src)) !== null) {
  if (Number(m[4]) === fromIdx) {
    matches.push({ index: m.index, length: m[0].length, prefix: m[1], aBody: m[2], midfix: m[3], correct: Number(m[4]), suffix: m[5] });
  }
}

if (matches.length === 0) {
  console.log(`No matches with correct=${fromIdx} found in ${file}`);
  process.exit(0);
}

// Deterministic shuffle using simple LCG for reproducibility
function rand(s) {
  return ((s * 1103515245 + 12345) & 0x7fffffff) / 0x80000000;
}
let s = seed;
const shuffled = matches.map((m, i) => ({ m, k: (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x80000000 + i * 0 }));
shuffled.sort((a, b) => a.k - b.k);

const chosen = new Set(shuffled.slice(0, Math.min(count, shuffled.length)).map((x) => x.m.index));

// Parse the options array of each chosen match
function parseOpts(aBody) {
  // Split into 4 strings (with their original separators preserved)
  const re2 = /"((?:\\.|[^"\\])*)"/g;
  const opts = [];
  let mm;
  while ((mm = re2.exec(aBody)) !== null) {
    opts.push(mm[1]);
  }
  return opts;
}

// Build the replacement
function buildBody(opts, indent) {
  return opts
    .map((o) => `"${o}"`)
    .join(`,\n${indent}`);
}

// We rebuild a new source: iterate matches in order and replace those in `chosen`
const replacements = [];
for (const { index, length, prefix, aBody, midfix, correct, suffix } of matches) {
  if (!chosen.has(index)) continue;
  const opts = parseOpts(aBody);
  if (opts.length !== 4) continue;
  // Swap opts[fromIdx] and opts[toIdx]
  const newOpts = opts.slice();
  [newOpts[fromIdx], newOpts[toIdx]] = [newOpts[toIdx], newOpts[fromIdx]];
  // Determine indent inside the array
  const indentMatch = aBody.match(/^\s*\n(\s*)"/);
  const indent = indentMatch ? indentMatch[1] : "        ";
  const newABody =
    "\n" + indent + newOpts.map((o) => `"${o}"`).join(",\n" + indent) + ",\n      ";
  const newBlock = prefix + newABody + midfix + toIdx + suffix;
  replacements.push({ index, length, newBlock });
}

// Apply in reverse so indices remain valid
replacements.sort((a, b) => b.index - a.index);
for (const r of replacements) {
  src = src.slice(0, r.index) + r.newBlock + src.slice(r.index + r.length);
}

writeFileSync(file, src, "utf8");
console.log(`Rotated ${replacements.length} questions in ${file}: ${fromIdx} -> ${toIdx}`);
