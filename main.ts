import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The character reviews its player: sprinted everywhere, posed mid-boss, died beautifully.
const ENTRY =
  "★★☆☆☆ He makes me sprint three feet to every door, jump over nothing, then pause mid-boss fight to rotate the camera and admire my outfit. I have died beautifully, repeatedly.";

function gate(t: string): boolean {
  if (!t || t.length > 199) return false;
  if (!/^[★☆]{5} /.test(t)) return false;
  const body = t.slice(6).toLowerCase();
  const keywords = ["sprint", "boss", "outfit"];
  return keywords.every((k) => body.includes(k));
}

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

assert(gate(ENTRY), "entry must pass gate");
assert(!gate(""), "empty must fail");
assert(!gate("★★☆☆☆ " + "x".repeat(250)), "overlong must fail");
assert(!gate("★★☆☆☆ Great player, would quest again any day."), "thin content must fail");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
assert(back === ENTRY, "readback must be identical");

console.log(ENTRY);
console.log(ENTRY.length);
