const test = require('node:test');
const assert = require('node:assert');
const { formatCryptoPrice } = require('../src/components/crypto/crypto.format.js');

const format = (price) => formatCryptoPrice(price, 'en-US');

test('prices from 1 up get two decimals', () => {
  assert.strictEqual(format(46326.031), '46,326.03');
  assert.strictEqual(format(1.5), '1.50');
  assert.strictEqual(format(1), '1.00');
});

test('prices below 1 keep up to four significant digits', () => {
  assert.strictEqual(format(0.04925), '0.04925');
  assert.strictEqual(format(0.0000123456), '0.00001235');
  assert.strictEqual(format(0.5), '0.5');
});

test('a price that rounds up to 1 is shown with two decimals', () => {
  assert.strictEqual(format(0.99996), '1.00');
});

test('the browser locale is used by default', () => {
  assert.strictEqual(formatCryptoPrice(1.5), (1.5).toLocaleString(undefined, { minimumFractionDigits: 2 }));
});
