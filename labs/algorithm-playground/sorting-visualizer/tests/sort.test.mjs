import test from "node:test";
import assert from "node:assert/strict";
import {bubble, selection, insertion, trace, parseInput} from "../src/sort.js";

for (const sort of [bubble, selection, insertion]) {
  test(sort.name + " / example, counts and snapshots", () => {
    const data = Object.freeze([3,1,2]);
    const steps = trace(sort, data);
    assert.deepEqual(steps[0].values, [3,1,2]);
    assert.deepEqual(steps.at(-1).values, [1,2,3]);
    assert.equal(steps.at(-1).comparisons, 3);
    assert.equal(steps.at(-1).writes, 4);
    assert.equal(trace(sort, [3,2,1]).at(-1).writes, new Map([[bubble,6],[selection,2],[insertion,5]]).get(sort));
  });
  test(sort.name + " / all lists of length 0–5 over 0,1,2", () => {
    for (let length = 0; length <= 5; length++) {
      for (let n = 0; n < 3 ** length; n++) {
        const data = Array.from({length}, (_,i) => Math.floor(n / 3**i) % 3);
        const sorted = [...data].sort((a,b) => a - b);
        const steps = trace(sort, Object.freeze(data));
        assert.deepEqual(steps.at(-1).values, sorted);
        if (length <= 1) assert.equal(steps.length, 1);
      }
    }
  });
}
test("first bubble swap and duplicate values", () => {
  assert.deepEqual(trace(bubble,[3,1,2])[2].values, [1,3,2]);
  for (const sort of [bubble, selection, insertion])
    assert.deepEqual(trace(sort, [2,2,1]).at(-1).values, [1,2,2]);
});
test("empty lists, zero, upper bound and invalid input", () => {
  assert.deepEqual(parseInput(" "), []);
  assert.deepEqual(parseInput(" 99, 0,1 "), [99,0,1]);
  for (const s of ["1,,2","-1","3.2","x","100","1," ,"1,".repeat(12)+"2"])
    assert.throws(() => parseInput(s));
});
