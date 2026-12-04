import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { DEFAULT_CURRENCY, isCurrency } from "@/lib/currency";

const STORAGE_KEY = "wss-currency";

const CurrencyContext = createContext(null);

function readStoredCurrency() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isCurrency(stored) ? stored : DEFAULT_CURRENCY;
  } catch {
    return DEFAULT_CURRENCY;
  }
}

/**
 * The currency every price on the site is shown in: US dollars (the default) or Georgian lari. The visitor picks it
 * with the currency switch (src/components/layout/CurrencySwitch.jsx), and the choice is remembered in the browser,
 * like the color theme. The language route reads it, so prices inside sentences follow it too.
 */
export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState(readStoredCurrency);

  const setCurrency = useCallback((next) => {
    if (!isCurrency(next)) return;
    setCurrencyState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies). The currency still applies for this visit.
    }
  }, []);

  const value = useMemo(() => ({ currency, setCurrency }), [currency, setCurrency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used inside <CurrencyProvider>.");
  return context;
}
