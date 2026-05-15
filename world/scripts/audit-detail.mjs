#!/usr/bin/env node
// Detail per-file: list each question and whether it's biased, with location info.
// Usage: node scripts/audit-detail.mjs <filename>

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/audit-detail.mjs <filename>");
  process.exit(1);
}
const path = join(here, "..", "src", "data", "questions", file);
const src = readFileSync(path, "utf8");

const re = /\{\s*q:\s*"((?:\\.|[^"\\])*)"\s*,\s*a:\s*\[([\s\S]*?)\]\s*,\s*correct:\s*(\d)\s*,?\s*\}/g;
let m;
let idx = 0;
let bad = 0;
let correctDist = [0, 0, 0, 0];
const records = [];
while ((m = re.exec(src)) !== null) {
  const q = m[1];
  const arrSrc = m[2];
  const optRe = /"((?:\\.|[^"\\])*)"/g;
  const opts = [];
  let mm;
  while ((mm = optRe.exec(arrSrc)) !== null) opts.push(mm[1]);
  if (opts.length !== 4) continue;
  const correct = Number(m[3]);
  correctDist[correct]++;
  const lens = opts.map((s) => s.length);
  const cLen = lens[correct];
  const maxOther = Math.max(...lens.filter((_, i) => i !== correct));
  const avgOther = lens.filter((_, i) => i !== correct).reduce((a, b) => a + b, 0) / 3;
  const maxAll = Math.max(...lens);
  const minAll = Math.min(...lens);
  const ratio = maxAll / minAll;
  const biased = avgOther > 0 && cLen / avgOther >= 1.3;
  const longestCorrect = cLen > maxOther;
  // line number
  const before = src.slice(0, m.index);
  const line = before.split("\n").length;
  if (biased || longestCorrect || ratio >= 1.5) {
    bad++;
    records.push({
      idx,
      line,
      ratio: ratio.toFixed(2),
      biased: biased ? "B" : " ",
      longestCorrect: longestCorrect ? "L" : " ",
      correct,
      q: q.slice(0, 80),
      cLen,
      otherLens: lens.filter((_, i) => i !== correct).join(","),
    });
  }
  idx++;
}
console.log(`Total questions: ${idx}, problematic: ${bad}`);
console.log(`Correct distribution: ${correctDist.join(" / ")}`);
console.log("idx  line  ratio  flag  correct(len)  others       question");
for (const r of records.slice(0, 400)) {
  console.log(
    `${String(r.idx).padStart(3)}  ${String(r.line).padStart(4)}  ${r.ratio.padStart(5)}  ${r.biased}${r.longestCorrect}    ${String(r.correct)}(${String(r.cLen).padStart(3)})       ${r.otherLens.padEnd(12)} ${r.q}`
  );
}
