import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It heard me call the plastic plant the reliable one and died of professional jealousy.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n");
} catch {
  // Printing the line is the entry; /output is best-effort.
}
console.log(line);
