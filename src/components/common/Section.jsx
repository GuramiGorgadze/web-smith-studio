import { Container } from "@/components/common/Container";
import { Pattern } from "@/components/common/Pattern";
import { cn } from "@/lib/cn";
import styles from "./Section.module.scss";

/**
 * Vertical rhythm wrapper for page sections.
 * `tone="muted"` adds a subtly lifted background band; `divider` draws a hairline on top.
 * `pattern` lays a faint brand texture behind the content ("dots" or "grid", `false` for none). Muted bands get
 * the dots by default, so every band reads as one family; `patternFade` picks where the texture is strongest.
 */
export function Section({
  id,
  tone = "default",
  divider = false,
  size = "default",
  spacing = "default",
  pattern = tone === "muted" ? "dots" : false,
  patternFade = "top",
  className,
  children,
  ...props
}) {
  return (
    <section
      id={id}
      className={cn(styles.section, styles[tone], styles[`space-${spacing}`], divider && styles.divider, className)}
      {...props}
    >
      {pattern ? <Pattern variant={pattern} fade={patternFade} /> : null}
      <Container size={size}>{children}</Container>
    </section>
  );
}
