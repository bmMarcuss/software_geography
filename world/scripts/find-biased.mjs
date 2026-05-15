import { readFileSync } from "node:fs";

const file = process.argv[2];
const minRatio = Number(process.argv[3] || "1.5");
const src = readFileSync(file, "utf8");
const re = /\{\s*q:\s*"((?:\\.|[^"\\])*)"\s*,\s*a:\s*\[([\s\S]*?)\]\s*,\s*correct:\s*(\d)\s*,?\s*\}/g;
let m;
let idx = 0;
let biased = 0;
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
  const maxLen = Math.max(...lens);
  const minLen = Math.min(...lens);
  const ratio = maxLen / minLen;
  if (ratio >= minRatio) {
    biased++;
    const lineStart = src.slice(0, m.index).split("\n").length;
    console.log(
      `#${idx} (line ${lineStart}, ratio=${ratio.toFixed(2)}, correct=${correct}, len=${lens.join(",")}):`
    );
    console.log(`  Q: ${q}`);
    opts.forEach((o, i) =>
      console.log(`  ${i === correct ? "*" : " "}[${i}] (${lens[i]}) ${o}`)
    );
    console.log("");
  }
  idx++;
}
console.log(`Total biased (ratio>=${minRatio}): ${biased}/${total}`);
