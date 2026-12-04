import { useCurrency } from "@/context/CurrencyContext";
import { useI18n } from "@/i18n/I18nContext";
import { cn } from "@/lib/cn";
import { CURRENCIES, CURRENCY_META } from "@/lib/currency";
import styles from "./CurrencySwitch.module.scss";

/**
 * Shows every price on the site in US dollars or Georgian lari, and remembers the choice in the browser
 * (src/context/CurrencyContext.jsx). Both currencies are always visible with the current one filled, so the
 * visitor sees at a glance which one the prices are in.
 *
 * - `variant="compact"` (header): just the two symbols, the same height as the theme button.
 * - `variant="full"` (menu, footer): the symbols with their codes.
 */
export function CurrencySwitch({ variant = "compact", className }) {
  const { currency, setCurrency } = useCurrency();
  const { ui } = useI18n();

  return (
    <div role="group" aria-label={ui.currency.label} className={cn(styles.switch, styles[variant], className)}>
      {CURRENCIES.map((code) => {
        const { symbol } = CURRENCY_META[code];
        const name = ui.currency.names[code];
        const current = code === currency;

        return (
          <button
            key={code}
            type="button"
            aria-pressed={current}
            aria-label={name}
            title={name}
            className={cn(styles.option, current && styles.current)}
            onClick={() => setCurrency(code)}
          >
            <span className={styles.symbol} aria-hidden="true">
              {symbol}
            </span>
            {variant === "full" ? (
              <span className={styles.code} aria-hidden="true">
                {code}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
