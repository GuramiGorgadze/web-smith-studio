import { CheckList } from "@/components/common/CheckList";
import { Icon } from "@/components/icons/Icon";
import { Badge, ButtonLink } from "@/components/ui";
import { useContent, useI18n } from "@/i18n/I18nContext";
import { cn } from "@/lib/cn";
import { getSiteType } from "@/lib/estimator";
import styles from "./PricingCard.module.scss";

/**
 * One package. Its price is the starting price of its site type in the estimator (src/lib/estimator.js), in the
 * visitor's currency. `withHosting` highlights the optional domain and hosting and carries it to the contact form.
 */
export function PricingCard({ tier, withHosting = false }) {
  const { t, price } = useI18n();
  const text = useContent().sections.pricingCard;
  const type = getSiteType(tier.type);

  const params = new URLSearchParams({ type: tier.type });
  if (withHosting) params.set("hosting", "yes");

  const titleId = `tier-${tier.id}`;

  return (
    <article className={cn(styles.card, tier.featured && styles.featured)} aria-labelledby={titleId}>
      {tier.badge ? (
        <Badge variant="solid" className={styles.badge}>
          {tier.badge}
        </Badge>
      ) : null}

      <header className={styles.head}>
        <h3 id={titleId} className={styles.name}>
          {tier.name}
        </h3>
        <p className={styles.tagline}>{tier.tagline}</p>
      </header>

      {/* "from $300 one-time". A language that puts "from" after the number uses fromAfter instead of fromBefore. */}
      <p className={styles.price}>
        {text.fromBefore ? <span className={styles.from}>{text.fromBefore}</span> : null}
        <span className={styles.figure}>
          <span className={cn(styles.amount, "tabular")}>{price(type.base, type.gel)}</span>
          {text.fromAfter ? <span className={styles.from}>{text.fromAfter}</span> : null}
        </span>
        <span className={styles.unit}>{text.oneTime}</span>
      </p>

      <div className={cn(styles.hosting, withHosting && styles.hostingOn)}>
        <span className={styles.hostingIcon}>
          <Icon name="globe" size={16} />
        </span>
        <span className={styles.hostingText}>
          <span className={styles.hostingLabel}>{withHosting ? text.hostingIncluded : text.hostingOptional}</span>
          <span className={styles.hostingNote}>{t(text.hostingPerYear)}</span>
        </span>
      </div>

      <CheckList items={tier.features} className={styles.features} />

      <ButtonLink
        to={`/contact?${params.toString()}`}
        variant={tier.featured ? "default" : "outline"}
        size="lg"
        className={styles.cta}
      >
        {tier.cta}
      </ButtonLink>
    </article>
  );
}
