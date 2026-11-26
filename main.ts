import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't eat the sock; I ran a cleanup task, and it was the only file without a backup.";

const characterCount = [...line].length;

if (characterCount < 1 || characterCount > 200) {
  throw new Error(`entry must contain 1 to 200 characters, got ${characterCount}`);
}

if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

if (/[\r\n]/.test(line)) {
  throw new Error("entry must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
