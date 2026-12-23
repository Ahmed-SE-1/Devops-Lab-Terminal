'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateRemainingStock } = require('../src/stock');

test('valid case: returns quantity minus sold', () => {
  assert.equal(calculateRemainingStock(100, 30), 70);
});

test('invalid case: rejects sold greater than quantity', () => {
  assert.throws(() => calculateRemainingStock(10, 20), /sold cannot exceed quantity/);
});
