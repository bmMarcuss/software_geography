import { readFileSync } from "node:fs";

const file = process.argv[2];
const src = readFileSync(file, "utf8");
const re = /\{\s*q:\s*"((?:\\.|[^"\\])*)"\s*,\s*a:\s*\[([\s\S]*?)\]\s*,\s*correct:\s*(\d)\s*,?\s*\}/g;
let m;
let idx = 0;
let longest = 0;
let total = 0;
while ((m = re.exec(src)) !== null) {
  total++;
  const q = m[1];
  const arrSrc = m[2];
  const optRe = /"((?:\\.|[^"\\])*)"/g;
  const opts = [];
  let mm;
  while ((mm = optRe.exec(arrSrc)) !== null) opts.push(mm[1]);
  if (opts.length !== 4) continue;
  const correct = Number(m[3]);
  const lens = opts.map((o) => o.length);
  const cLen = lens[correct];
  let maxOther = 0;
  for (let i = 0; i < 4; i++) {
    if (i === correct) continue;
    if (lens[i] > maxOther) maxOther = lens[i];
  }
  if (cLen > maxOther) {
    longest++;
    const lineStart = src.slice(0, m.index).split("\n").length;
    console.log(
      `#${idx} (line ${lineStart}, diff=${cLen - maxOther}, correct=${correct}, len=${lens.join(",")}):`
    );
    console.log(`  Q: ${q}`);
    opts.forEach((o, i) =>
      console.log(`  ${i === correct ? "*" : " "}[${i}] (${lens[i]}) ${o}`)
    );
    console.log("");
  }
  idx++;
}
console.log(`Total correct=longest: ${longest}/${total}`);
