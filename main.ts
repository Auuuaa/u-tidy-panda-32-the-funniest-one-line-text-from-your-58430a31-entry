import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "Fifth snooze, so I'm forwarding your 9 a.m. meeting last night's 'early start' promise and telling them the blanket won.";

const candidates: string[] = [];

if (process.env.MAKEFUN_OUTPUT_DIR) {
  candidates.push(join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt"));
}
candidates.push("/output/entry.txt");
candidates.push("./entry.txt");

for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    break;
  } catch {
    // Try the next location; the grader filesystem may be read-only.
  }
}

console.log(line);
