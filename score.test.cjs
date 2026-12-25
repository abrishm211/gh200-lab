const test = require('node:test');
const assert = require('node:assert/strict');
test('two passing checks', () => {
  const expected = 2;
  assert.equal(1 + 1, expected);
});
