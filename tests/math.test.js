const { test, describe } = require("node:test");
const assert = require("node:assert");
const { subtract } = require("../src/index.js");

describe("helpers", () => {
  test("subtract two numbers", () => {
    assert.strictEqual(5,1), 4);
    assert.strictEqual(8,3), 5);
  });
});
