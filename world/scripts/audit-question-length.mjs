#!/usr/bin/env node
// Audit how often the correct answer is the longest option.
// Usage: node scripts/audit-question-length.mjs
//
// Reports per-file:
//   - total questions
//   - how many have correct answer strictly longer than every distractor
//   - how many have correct answer >= 1.3x the avg distractor length
//   - mean length of correct vs distractors

import { readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const questionsDir = join(here, "..", "src", "data", "questions");

const files = readdirSync(questionsDir).filter(
  (f) => f.endsWith(".ts") && !["index.ts", "types.ts"].includes(f)
);

function extractQuestions(src) {
  // crude parser: walks the file looking for { q: "...", a: [...], correct: N }
  // Returns array of { q, options:[...], correct }
  const out = [];
  const re = /\{\s*q:\s*"((?:\\.|[^"\\])*)"\s*,\s*a:\s*\[([\s\S]*?)\]\s*,\s*correct:\s*(\d)\s*,?\s*\}/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const q = m[1];
    const arrSrc = m[2];
    const optRe = /"((?:\\.|[^"\\])*)"/g;
    const opts = [];
    let mm;
    while ((mm = optRe.exec(arrSrc)) !== null) opts.push(mm[1]);
    if (opts.length === 4) {
      out.push({ q, options: opts, correct: Number(m[3]) });
    }
  }
  return out;
}

let allTotalCorrect = 0;
let allLongestCorrect = 0;
let allBiased = 0;
let totalQ = 0;

console.log(
  "file                       total  correct=longest   bias>=1.3x  avg_correct  avg_distractor".replace(
    /\s+/g,
    "  "
  )
);
console.log("─".repeat(96));

for (const f of files) {
  const src = readFileSync(join(questionsDir, f), "utf8");
  const qs = extractQuestions(src);
  let longestCorrect = 0;
  let biased = 0;
  let sumCorrectLen = 0;
  let sumDistractorLen = 0;
  let distractorCount = 0;
  for (const q of qs) {
    const cLen = q.options[q.correct].length;
    sumCorrectLen += cLen;
    let maxOther = 0;
    let sumOther = 0;
    for (let i = 0; i < 4; i++) {
      if (i === q.correct) continue;
      const l = q.options[i].length;
      if (l > maxOther) maxOther = l;
      sumOther += l;
      distractorCount++;
      sumDistractorLen += l;
    }
    const avgOther = sumOther / 3;
    if (cLen > maxOther) longestCorrect++;
    if (avgOther > 0 && cLen / avgOther >= 1.3) biased++;
  }
  totalQ += qs.length;
  allTotalCorrect += qs.length;
  allLongestCorrect += longestCorrect;
  allBiased += biased;
  const avgC = qs.length ? sumCorrectLen / qs.length : 0;
  const avgD = distractorCount ? sumDistractorLen / distractorCount : 0;
  console.log(
    `${f.padEnd(26)} ${String(qs.length).padStart(4)}  ${String(longestCorrect).padStart(14)} (${((longestCorrect / qs.length) * 100).toFixed(0)}%)  ${String(biased).padStart(8)} (${((biased / qs.length) * 100).toFixed(0)}%)   ${avgC.toFixed(0).padStart(6)}   ${avgD.toFixed(0).padStart(8)}`
  );
}

console.log("─".repeat(96));
console.log(
  `Total                      ${totalQ}   ${allLongestCorrect} (${((allLongestCorrect / totalQ) * 100).toFixed(0)}%)        ${allBiased} (${((allBiased / totalQ) * 100).toFixed(0)}%)`
);
