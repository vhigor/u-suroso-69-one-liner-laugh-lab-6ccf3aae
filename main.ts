import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't eat the sock; I ran cleanup, and it was the only file with no backup.";

const codePointCount = [...line].length;

if (codePointCount < 1 || codePointCount > 200) {
  throw new Error(`entry must contain 1 to 200 characters, got ${codePointCount}`);
}

if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

if (/[\r\n]/.test(line)) {
  throw new Error("entry must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
