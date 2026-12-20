const test = require('node:test');
const assert = require('node:assert');
const { CryptoExchangeClient } = require('../src/components/crypto/crypto.api.js');

test('parsePrice reads Coinbase spot amount', () => {
  const body = { data: { amount: '0.04925', base: 'DOGE', currency: 'USD' } };
  assert.strictEqual(CryptoExchangeClient.parsePrice(body), 0.04925);
});

test('parsePrice throws on an error body instead of returning NaN', () => {
  const body = { Data: {}, Err: { message: 'API key required' } };
  assert.throws(() => CryptoExchangeClient.parsePrice(body), /Unexpected price response/);
});

test('getExchangeRate requests the coin-currency pair and throws on HTTP error', async (t) => {
  const client = new CryptoExchangeClient();
  t.mock.method(globalThis, 'fetch', async (url) => {
    assert.strictEqual(url, 'https://api.coinbase.com/v2/prices/ETH-EUR/spot');
    return { ok: true, json: async () => ({ data: { amount: '1435.39' } }) };
  });
  assert.strictEqual(await client.getExchangeRate('ETH', 'EUR'), 1435.39);

  globalThis.fetch.mock.mockImplementation(async () => ({ ok: false, status: 401 }));
  await assert.rejects(client.getExchangeRate('ETH', 'EUR'), /HTTP 401/);
});
