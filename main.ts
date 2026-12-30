import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Reverse the lines of a file, byte for byte. Only LF ends a line;
// a final LF ends the last line rather than starting an empty one.
const name = readdirSync("/input").find((f) => f.endsWith(".in")) as string;
const data = readFileSync("/input/" + name);
// Empty input yields no lines, so the concat below is empty too;
// no special case needed.
const lines: Buffer[] = [];
let start = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) {
    lines.push(data.subarray(start, i));
    start = i + 1;
  }
}
if (start < data.length) lines.push(data.subarray(start));
lines.reverse();
const out = Buffer.concat(lines.flatMap((line) => [line, Buffer.from([10])]));
writeFileSync("/output/" + name.slice(0, -3) + ".out", out);
