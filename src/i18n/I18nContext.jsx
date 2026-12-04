import { createContext, useContext, useMemo } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { routing } from "@/i18n/config";
import { createI18n } from "@/i18n/createI18n";
import { priceVars } from "@/lib/estimator";

const I18nContext = createContext(null);

/**
 * Makes one language's content available to everything below it. Mounted by the language route.
 * It follows the currency switch too: prices, and the {landingPrice}-style marks in sentences, are written in the
 * currency the visitor picked.
 */
export function I18nProvider({ locale, content, children }) {
  const { currency } = useCurrency();
  const value = useMemo(
    () => createI18n(locale, content, routing, { currency, vars: priceVars(currency) }),
    [locale, content, currency],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** The current language, its content, and the helpers for addresses, translated strings and prices. */
export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside the language route (see src/routes/router.jsx).");
  return value;
}

/** Just the content of the current language: `const { services, ui } = useContent();` */
export function useContent() {
  return useI18n().content;
}
