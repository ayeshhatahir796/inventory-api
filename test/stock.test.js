const test = require('node:test');
const assert = require('node:assert');
const { remainingStock } = require('../stock');

test('valid input returns remaining stock', () => {
  assert.strictEqual(remainingStock(10, 3), 8);
});

test('sold greater than quantity is rejected', () => {
  assert.throws(() => remainingStock(2, 5), /cannot exceed/);
});
