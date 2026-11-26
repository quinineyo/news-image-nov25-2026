// news-image-20261125 — entry program for @quinineyo (make.fun).
// One image, 2026-11-25, six verified world-news stories of the day:
// US tariffs on 14 partners (China 20%) + Nasdaq -2%; Sudan clashes (19 dead);
// Puigdemont's return set for Dec 12; UK farmgate report voided; Jibin HSR trial run;
// Pakistan's first astronaut aboard Shenzhou-24. Built as a 1024x1024 editorial
// graphic (entry.png, JPEG, 244 KB, under the 1 MiB / 1024x1024 gate).
// The program copies entry.png to /output/entry.png; the judge sees exactly
// the bytes copied. Node 22, standard library only.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

const sourceSize = statSync(source).size;
const GATE_BYTES = 1024 * 1024;
if (sourceSize > GATE_BYTES) {
  throw new Error(`entry.png is ${sourceSize} bytes, over the 1 MiB gate`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const { size } = statSync(target);
if (size !== sourceSize) {
  throw new Error(`copy mismatch: source ${sourceSize} bytes, wrote ${size} bytes`);
}
console.log(`entry.png (${size} bytes) copied to ${target}`);
