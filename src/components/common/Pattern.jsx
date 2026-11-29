import { cn } from "@/lib/cn";
import styles from "./Pattern.module.scss";

/**
 * Decorative brand texture behind its (relatively positioned) parent's content: a dot grid or a line grid
 * in the brand ink, faded out with a soft mask so it never competes with the words.
 * `fade` picks where it is strongest: "top", "top-right", "bottom", "center" or "sides".
 */
export function Pattern({ variant = "dots", fade = "top", className }) {
  return (
    <div className={cn(styles.pattern, styles[`fade-${fade}`], className)} aria-hidden="true">
      <div className={cn(styles.texture, styles[variant])} />
    </div>
  );
}
