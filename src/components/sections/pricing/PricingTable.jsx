import { useState } from "react";
import { Eyebrow } from "@/components/common/Eyebrow";
import { Reveal } from "@/components/common/Reveal";
import { Icon } from "@/components/icons/Icon";
import { PricingCard } from "@/components/sections/pricing/PricingCard";
import { Label, Switch } from "@/components/ui";
import { useContent, useI18n } from "@/i18n/I18nContext";
import { Link } from "@/i18n/Link";
import { Rich } from "@/i18n/Rich";
import { cn } from "@/lib/cn";
import styles from "./PricingTable.module.scss";

/** What every package comes with, as a column beside the package cards. Words from content.included. */
function IncludedPanel() {
  const { included, sections } = useContent();
  const text = sections.included;

  return (
    <div className={styles.included} role="group" aria-labelledby="pricing-included-title">
      <div className={styles.includedHead}>
        <Eyebrow>{text.eyebrow}</Eyebrow>
        <h3 id="pricing-included-title" className={styles.includedTitle}>
          {text.title}
        </h3>
      </div>
      <ul className={styles.includedList}>
        {included.map((item) => (
          <li key={item.icon + item.title} className={styles.includedItem}>
            <span className={styles.includedIcon}>
              <Icon name={item.icon} size={16} />
            </span>
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The packages plus a switch that adds the optional domain and hosting to every card (and to the contact form).
 * `estimatorTo` is where the footnote link goes; pages that contain the estimator pass "#estimator".
 * `showIncluded` adds a column listing what every package includes: with only two packages the row would
 * otherwise leave a wide empty margin on both sides. Pages that show the full "included" section leave it off.
 */
export function PricingTable({ estimatorTo = "/#estimator", showIncluded = false }) {
  const { t, content } = useI18n();
  const { pricing, sections } = content;
  const text = sections.pricingTable;
  const [withHosting, setWithHosting] = useState(false);
  const tiers = pricing.tiers.length;

  return (
    <div className={styles.wrap}>
      <div className={styles.toggle}>
        <Switch id="pricing-hosting" checked={withHosting} onCheckedChange={setWithHosting} />
        <Label htmlFor="pricing-hosting" className={styles.toggleLabel}>
          <span className={styles.toggleTitle}>{text.hostingTitle}</span>
          <span className={styles.toggleNote}>{t(pricing.hostingNote)}</span>
        </Label>
      </div>

      <div
        className={cn(styles.row, showIncluded && styles.withIncluded)}
        style={{ "--tiers": tiers, "--columns": tiers + (showIncluded ? 1 : 0) }}
      >
        <ul className={styles.grid}>
          {pricing.tiers.map((tier, index) => (
            <Reveal as="li" key={tier.id} delay={index * 90} className={styles.cell}>
              <PricingCard tier={tier} withHosting={withHosting} />
            </Reveal>
          ))}
        </ul>

        {showIncluded ? (
          <Reveal delay={tiers * 90} className={styles.cell}>
            <IncludedPanel />
          </Reveal>
        ) : null}
      </div>

      <p className={styles.footnote}>
        <Rich text={text.footnote} tags={{ estimator: (children) => <Link to={estimatorTo}>{children}</Link> }} />
      </p>
    </div>
  );
}
