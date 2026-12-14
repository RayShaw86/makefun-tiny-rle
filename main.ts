// Tiny RLE: run-length encode stdin, e.g. AAABBC -> 3A2B1C
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
const enc = (s: string) => s.replace(/(.)\1*/gs, (m, c) => m.length + c);
if (existsSync("/input")) {
  mkdirSync("/output", { recursive: true });
  for (const f of readdirSync("/input").filter((x) => x.endsWith(".in")))
    writeFileSync("/output/" + f.replace(/\.in$/, ".out"), enc(readFileSync("/input/" + f, "utf8").replace(/\n$/, "")));
} else {
  process.stdout.write(enc(readFileSync(0, "utf8").replace(/\n$/, "")));
}
