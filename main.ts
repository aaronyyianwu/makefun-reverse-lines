import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Reverse the lines of a file, byte for byte. Only LF ends a line;
// a final LF ends the last line rather than starting an empty one.
const name = readdirSync("/input").find((f) => f.endsWith(".in")) as string;
const data = readFileSync("/input/" + name);
let out: Buffer;
if (data.length === 0) {
  out = Buffer.alloc(0);
} else {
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
  const parts: Buffer[] = [];
  for (const line of lines) {
    parts.push(line, Buffer.from([10]));
  }
  out = Buffer.concat(parts);
}
writeFileSync("/output/" + name.slice(0, -3) + ".out", out);
