import { LogoMark } from "@/components/brand/LogoMark";
import { BackdropGlow } from "@/components/common/BackdropGlow";
import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { Pattern } from "@/components/common/Pattern";
import { Reveal } from "@/components/common/Reveal";
import { cn } from "@/lib/cn";
import styles from "./PageHero.module.scss";

/**
 * Hero block for inner pages. `children` renders below the actions (badges, meta rows, etc.).
 * On wide screens a left-aligned hero puts the title on the left and the description and buttons on the
 * right, so the row is used edge to edge; `layout="stack"` keeps everything in one column.
 * Behind it: the brand glow, a dot texture and the logo mark as a large, faint watermark on the right.
 */
export function PageHero({ eyebrow, title, description, actions, children, align = "left", layout = "split", className }) {
  const hasSupport = Boolean(description || actions);
  const split = align === "left" && layout === "split" && hasSupport;

  return (
    <header className={cn(styles.hero, styles[align], split && styles.split, className)}>
      <BackdropGlow variant="hero" />
      <div className={styles.decor} aria-hidden="true">
        <Pattern variant="dots" fade="top-right" />
        <span className={styles.mark}>
          <LogoMark size={576} />
        </span>
      </div>
      <Container size="default">
        <Reveal className={styles.copy}>
          <div className={styles.lead}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            <h1 className={styles.title}>{title}</h1>
          </div>
          {hasSupport ? (
            <div className={styles.support}>
              {description ? <p className={styles.description}>{description}</p> : null}
              {actions ? <div className={styles.actions}>{actions}</div> : null}
            </div>
          ) : null}
        </Reveal>
        {children ? <Reveal delay={120}>{children}</Reveal> : null}
      </Container>
    </header>
  );
}
