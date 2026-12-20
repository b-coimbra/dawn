class CryptoExchangeClient {
  constructor() {
    this.baseUrl = 'https://api.coinbase.com/v2/prices';
  }

  /**
   * @param {string} from coin symbol, e.g. BTC
   * @param {string} to fiat currency, e.g. USD
   * @returns {Promise<number>} spot price
   * @throws {Error} on a non-2xx response or an unparseable price
   */
  async getExchangeRate(from, to) {
    const response = await fetch(`${this.baseUrl}/${from}-${to}/spot`);
    if (!response.ok) throw new Error(`Coinbase ${from}-${to}: HTTP ${response.status}`);

    return CryptoExchangeClient.parsePrice(await response.json());
  }

  /**
   * @param {{data?: {amount?: string}}} body Coinbase spot price response
   * @returns {number}
   * @throws {Error} if data.amount is missing or not numeric
   */
  static parsePrice(body) {
    const price = parseFloat(body?.data?.amount);
    if (!Number.isFinite(price)) throw new Error(`Unexpected price response: ${JSON.stringify(body)}`);

    return price;
  }
}

if (typeof module !== 'undefined') module.exports = { CryptoExchangeClient };
