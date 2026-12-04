// Relative imports with extensions on purpose: this file is also loaded by Node (the tests), which has no "@" alias.
import { convert, DEFAULT_CURRENCY, formatMoney } from "../lib/currency.js";
import { LOCALE_META } from "./locales.js";
import { format, pluralize } from "./text.js";

/**
 * Everything a component needs to know about the current language, in one object.
 *
 * `routing` comes from createRouting() (src/i18n/locales.js). It is passed in, not imported, so this
 * file does not depend on the build environment.
 *
 * `currency` is the currency the visitor sees prices in (src/lib/currency.js). `vars` are values every string may
 * use on top of the studio's facts; the site passes the starting prices in that currency ({landingPrice},
 * {hostingPrice} ..., see priceVars() in src/lib/estimator.js), so a price inside a sentence follows the switch.
 */
export function createI18n(locale, content, routing, { currency = DEFAULT_CURRENCY, vars = {} } = {}) {
  const { site, ui } = content;

  // Values every string may use without being told: {name}, {email}, {responseTime}, {founded}, plus `vars`.
  const baseVars = { name: site.name, email: site.email, responseTime: site.responseTime, founded: site.founded, ...vars };

  return {
    locale,
    defaultLocale: routing.defaultLocale,
    meta: LOCALE_META[locale],
    // The published languages (src/i18n/locales.js): what the language switch and the hreflang tags list.
    languages: routing.locales.map((code) => LOCALE_META[code]),
    content,
    site,
    ui,
    baseVars,
    currency,

    /** Puts a site path into this language: "/work" -> "/ka/work". Other kinds of addresses pass through. */
    path: (to) => routing.localize(to, locale),
    /** The same, for a language of your choice. */
    pathIn: (to, targetLocale) => routing.localize(to, targetLocale),
    /** "/ka/work" -> "/work": the path as written in the content files. */
    neutralPath: (pathname) => routing.strip(pathname).path,
    /** Every language version of one site path, for hreflang tags. */
    alternates: (to) => routing.alternates(to),

    /** Fills {name} marks in a translated string. */
    t: (template, vars) => format(template, { ...baseVars, ...vars }),
    /** Chooses singular or plural: count({ one: "{count} page", other: "{count} pages" }, 3). */
    count: (forms, number, vars) => pluralize(locale, number, forms, { ...baseVars, ...vars }),

    /** An amount already in the visitor's currency, written out: money(1800) -> "$1,800" or "1,800₾". */
    money: (amount) => formatMoney(amount, currency),
    /** A price written in dollars, in the visitor's currency: price(300) -> "$300" or "800₾". `gel` fixes the lari. */
    price: (usd, gel) => formatMoney(convert(usd, currency, gel), currency),
  };
}
