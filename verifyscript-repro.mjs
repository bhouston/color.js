import assert from "node:assert/strict";
import {copySign, serializeNumber, toPrecision} from "./src/util.js";

assert.equal(toPrecision(0.001234, 2), 0);
assert.equal(serializeNumber(0.001234, { precision: 2 }), "0");
assert.equal(copySign(5, +0), -5);
assert.equal(copySign(-5, +0), 5);
console.log("Two significant digits lost, and +0 gives inconsistent signs.");
