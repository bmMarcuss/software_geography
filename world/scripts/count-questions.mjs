import { readFileSync } from "node:fs";
for (const f of ["backend-node", "architecture", "devops-cloud"]) {
  const src = readFileSync(`src/data/questions/${f}.ts`, "utf8");
  const re = /\{\s*q:\s*"((?:\\.|[^"\\])*)"\s*,\s*a:\s*\[/g;
  let n = 0;
  while (re.exec(src) !== null) n++;
  console.log(`${f}: ${n} questions`);
}
