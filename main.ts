import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "If the smoke alarm goes off, that just means the toast is finally seasoned enough to serve to your guests.";

function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if ([...line].length < 1 || [...line].length > 280) {
    throw new Error("entry line must be 1-280 characters");
  }
}

function main(): void {
  validateLine(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
