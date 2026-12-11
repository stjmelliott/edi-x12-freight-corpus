import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateFreightX12 } from "../src/index.js";

const dir = path.dirname(fileURLToPath(import.meta.url));
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".edi")).sort();
let failed = 0;

for (const file of files) {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const check = validateFreightX12(raw);
  console.log(`${check.valid ? "PASS" : "FAIL"} | ${file} | ${check.summary}`);
  if (!check.valid) {
    console.error("  Errors:", check.errors);
    failed++;
  }
}

if (failed > 0) process.exit(1);
console.log(`\nALL ${files.length}/${files.length} ANSI X12 FREIGHT CORPUS SAMPLES PASSED.`);