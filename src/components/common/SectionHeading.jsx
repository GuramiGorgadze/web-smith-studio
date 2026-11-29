import { Eyebrow } from "@/components/common/Eyebrow";
import { cn } from "@/lib/cn";
import styles from "./SectionHeading.module.scss";

/**
 * Eyebrow + title + description block used at the top of every section.
 * `title` can be a node so parts of it can use <GradientText>.
 * `layout="split"` (left-aligned headings only) puts the title on the left and the description and actions
 * on the right on wide screens, so a full-width section does not open with an empty half row.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  layout = "stack",
  as: Tag = "h2",
  actions,
  titleId,
  className,
}) {
  const hasSupport = Boolean(description || actions);
  const split = layout === "split" && align === "left" && hasSupport;

  return (
    <header className={cn(styles.heading, styles[align], split && styles.split, className)}>
      <div className={styles.lead}>
        {eyebrow ? <Eyebrow className={styles.eyebrow}>{eyebrow}</Eyebrow> : null}
        <Tag id={titleId} className={styles.title}>
          {title}
        </Tag>
      </div>
      {hasSupport ? (
        <div className={styles.support}>
          {description ? <p className={styles.description}>{description}</p> : null}
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
      ) : null}
    </header>
  );
}
