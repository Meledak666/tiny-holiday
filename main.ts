import { mkdirSync, writeFileSync } from "node:fs";

const name = "Good-Enough Gala: ";
const act = "best socks on, toast on the fancy plate, and a formal toast to one thing you did merely adequately today.";

const entry = name + act;
if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`gate: ${entry.length} chars`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
