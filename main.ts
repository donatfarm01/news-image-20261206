// THE WORLD TODAY — entry program for news-image-20261206.
//
// The front page (entry.png, beside this file) was drawn at build time from
// live reporting of Sunday 6 December 2026: Bitcoin's rout to $43,185,
// Australia's 40°C+ heatwave, Modi's Madurai visit on the Babri anniversary,
// the Doha Forum's AI debate, the Reko Diq mine attack, and a double derby
// day in the Premier League. This program only copies that image to the
// output directory, so every run writes byte-identical output.
//
// Node 22, standard library only, no network. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SRC = new URL("./entry.png", import.meta.url);
const DEST = join(OUT_DIR, "entry.png");

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DEST);

// Self-check: the copied file must be a whole PNG inside the gate limits
// (at most 1 MiB, at most 1024 by 1024 pixels, ending in a proper IEND
// chunk). Fail loudly if it is not.
const bytes = readFileSync(DEST);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((v, i) => bytes[i] === v)) {
  throw new Error("entry.png is not a PNG file");
}
const iend = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
if (!bytes.subarray(bytes.length - 12).equals(iend)) {
  throw new Error("entry.png is truncated: no IEND chunk at the end");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (bytes.length > 1048576 || width > 1024 || height > 1024) {
  throw new Error(
    `entry.png is ${bytes.length} bytes, ${width}x${height} — past the gate limits`,
  );
}
console.log(`copied entry.png (${bytes.length} bytes, ${width}x${height}) to ${DEST}`);
