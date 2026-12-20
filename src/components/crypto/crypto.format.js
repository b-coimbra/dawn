/**
 * Prices from 1 up get exactly two decimals; below 1, up to four significant
 * digits, so cheap coins (DOGE, SHIB) still show movement.
 * @param {number} price
 * @param {string} [locale] defaults to the browser locale
 * @returns {string}
 */
function formatCryptoPrice(price, locale) {
  // decide on the rounded value so 0.99996 shows as 1.00, not 1
  return price.toLocaleString(locale, Number(price.toPrecision(4)) >= 1
    ? { minimumFractionDigits: 2, maximumFractionDigits: 2 }
    : { maximumSignificantDigits: 4 });
}

if (typeof module !== 'undefined') module.exports = { formatCryptoPrice };
