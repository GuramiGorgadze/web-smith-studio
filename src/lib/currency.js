// Prices in US dollars or Georgian lari. Plain JavaScript with no "@" imports, so the tests can load it in Node.

/** The currencies a visitor can see prices in, in the order the switch shows them. The first is the default. */
export const CURRENCIES = Object.freeze(["USD", "GEL"]);

export const DEFAULT_CURRENCY = CURRENCIES[0];

/** What the switch shows for each currency. The names, in each language, are in content.ui.currency. */
export const CURRENCY_META = Object.freeze({
  USD: Object.freeze({ code: "USD", symbol: "$" }),
  GEL: Object.freeze({ code: "GEL", symbol: "₾" }),
});

/**
 * Lari for one US dollar: the National Bank of Georgia's official rate on 4 December 2026 was 2.5903.
 * Every price is written in dollars and the lari prices are worked out with this rate, so update it when the
 * rate moves and the whole site follows.
 */
export const GEL_PER_USD = 2.59;

export function isCurrency(value) {
  return CURRENCIES.includes(value);
}

/**
 * A price written in dollars, in `currency`. Lari are rounded to an amount a person would pick: to the nearest
 * 10 below 300, to the nearest 50 from there up. `gel` fixes the lari price of one item instead (domain and
 * hosting is 200₾, whatever the rate does).
 */
export function convert(usd, currency, gel) {
  if (currency !== "GEL") return usd;
  if (typeof gel === "number") return gel;
  const amount = usd * GEL_PER_USD;
  const step = amount < 300 ? 10 : 50;
  return Math.round(amount / step) * step;
}

const grouped = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

/** An amount that is already in `currency`, written out: 1800 -> "$1,800" or "1,800₾". */
export function formatMoney(amount, currency) {
  const number = grouped.format(Math.round(amount));
  return currency === "GEL" ? `${number}₾` : `$${number}`;
}
