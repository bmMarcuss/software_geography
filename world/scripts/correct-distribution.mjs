import { readFileSync } from "node:fs";
for (const f of ["backend-node", "architecture", "devops-cloud"]) {
  const src = readFileSync(`src/data/questions/${f}.ts`, "utf8");
  const re = /\{\s*q:\s*"(?:\\.|[^"\\])*"\s*,\s*a:\s*\[[\s\S]*?\]\s*,\s*correct:\s*(\d)\s*,?\s*\}/g;
  const counts = [0, 0, 0, 0];
  let m;
  while ((m = re.exec(src)) !== null) {
    counts[Number(m[1])]++;
  }
  const total = counts.reduce((a, b) => a + b, 0);
  console.log(
    `${f}: 0=${counts[0]} 1=${counts[1]} 2=${counts[2]} 3=${counts[3]} (total ${total})`
  );
}
