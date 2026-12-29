import assert from "node:assert/strict";
import {bisectLeft, copySign, serializeNumber, toPrecision} from "./src/util.js";

assert.equal(toPrecision(0.001234, 2), 0);
assert.equal(serializeNumber(0.001234, { precision: 2 }), "0");
assert.equal(copySign(5, +0), -5);
assert.equal(copySign(-5, +0), 5);
console.log("Two significant digits lost, and +0 gives inconsistent signs.");

// Only the one-element search interval needs storage.
const start = 2 ** 30;
const values = new Array(start + 1);
values[start] = 0;
assert.equal(bisectLeft(values, 1, start, start + 1), start);
console.log("Large search offset places 1 before 0.");
