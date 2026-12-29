import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

if (!process.argv[2]) throw new Error("Pass the path to an unmodified checkout of this study's base revision.");
const original = file => import(pathToFileURL(resolve(process.argv[2], "src", file)));
let seed = 47231;
const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 2 ** 32);
let comparisons = 0;
function compare(a, b, ...args) {
  assert.deepStrictEqual(a(...args), b(...args));
  comparisons++;
}
const {default: Before} = await original("index.js");
const {default: After} = await import("./src/index.js");
const oldUtil = await original("util.js");
const newUtil = await import("./src/util.js");
const oldHsl = await original("spaces/okhsl.js");
const newHsl = await import("./src/spaces/okhsl.js");
const oldAPCA = (await original("contrast/APCA.js")).default;
const newAPCA = (await import("./src/contrast/APCA.js")).default;
const inputs = [-1, -0, 0, Number.MIN_VALUE, 0.022, 0.5, 1, Infinity, -Infinity, NaN, ...Array.from({length: 2048}, () => random() * 2 - 1)];
for (const x of inputs) {
  compare(oldUtil.spow, newUtil.spow, x, 2.4);
  compare(oldHsl.toSt, newHsl.toSt, [x, 0.25]);
  compare(oldHsl.toeInv, newHsl.toeInv, x);
  if (!Number.isFinite(x)) continue;
  const coords = [x, random(), random()];
  const a = new Before("srgb", [...coords]);
  const b = new After("srgb", [...coords]);
  assert.deepStrictEqual(oldAPCA(a, "white"), newAPCA(b, "white"));
  assert.deepStrictEqual(a.deltas("white").coords, b.deltas("white").coords);
  comparisons += 2;
}
console.log(comparisons, "matching results");
