import { useId } from "react";
import { cn } from "@/lib/cn";
import styles from "./DisciplineArt.module.scss";

// Small drawings for the four disciplines on the About page, in the order they are listed in
// src/content/<language>/values.js: strategy, design, engineering, hosting. A fifth discipline gets no drawing.

/** Strategy: a sitemap, the home page branching into the pages under it. */
function StrategyArt({ g }) {
  return (
    <>
      <path d="M60 20V28M24 28H96M24 28V36M60 28V36M96 28V36M24 48V54M14 54H34M14 54V58M34 54V58" className={styles.line} />
      <rect x="44" y="8" width="32" height="12" rx="4" fill={g} />
      <rect x="10" y="36" width="28" height="12" rx="4" className={styles.node} />
      <rect x="46" y="36" width="28" height="12" rx="4" className={styles.node} />
      <rect x="82" y="36" width="28" height="12" rx="4" className={styles.node} />
      <circle cx="14" cy="60" r="2.5" className={styles.ink} />
      <circle cx="34" cy="60" r="2.5" className={styles.ink} />
    </>
  );
}

/** Design: a pen-tool curve with its handles, beside the brand swatches. */
function DesignArt({ g }) {
  return (
    <>
      <path d="M10 50C22 14 50 12 64 32" className={styles.curve} stroke={g} />
      <path d="M10 50L18 24M64 32L52 16" className={styles.handleLine} />
      <rect x="6.5" y="46.5" width="7" height="7" rx="1.5" className={styles.anchor} />
      <rect x="60.5" y="28.5" width="7" height="7" rx="1.5" className={styles.anchor} />
      <circle cx="18" cy="24" r="2.6" className={styles.handle} />
      <circle cx="52" cy="16" r="2.6" className={styles.handle} />
      <circle cx="84" cy="44" r="11" className={styles.swatchSky} />
      <circle cx="98" cy="36" r="11" className={styles.swatchIndigo} />
      <circle cx="108" cy="50" r="9" className={styles.swatchLavender} />
    </>
  );
}

/** Engineering: a few lines of tidy, indented code. */
function EngineeringArt({ g }) {
  return (
    <>
      <rect x="4" y="6" width="112" height="54" rx="7" className={styles.panel} />
      <path d="M16 20l-5 5 5 5M26 20l5 5-5 5" className={styles.brackets} />
      <rect x="40" y="16" width="34" height="4" rx="2" fill={g} />
      <rect x="78" y="16" width="20" height="4" rx="2" className={styles.ink} />
      <rect x="48" y="25" width="44" height="4" rx="2" className={styles.inkStrong} />
      <rect x="48" y="34" width="28" height="4" rx="2" className={styles.brand} />
      <rect x="80" y="34" width="22" height="4" rx="2" className={styles.ink} />
      <rect x="40" y="43" width="18" height="4" rx="2" fill={g} />
      <rect x="14" y="43" width="14" height="4" rx="2" className={styles.ink} />
    </>
  );
}

/** Hosting: a steady pulse, the site up and healthy. */
function CareArt({ g }) {
  return (
    <>
      <path d="M4 36H30L38 20L48 52L58 28L64 36H88" className={styles.pulse} stroke={g} />
      <path d="M88 36H116" className={styles.faint} />
      <circle cx="102" cy="36" r="11" fill={g} />
      <path d="M97.5 36.3l3 3 5.8-6.2" className={styles.check} />
    </>
  );
}

const arts = [StrategyArt, DesignArt, EngineeringArt, CareArt];

export function DisciplineArt({ index, className }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const Art = arts[index];
  if (!Art) return null;

  // A user-space gradient, so straight lines (whose box has no height or width) still get painted.
  return (
    <svg viewBox="0 0 120 64" className={cn(styles.art, className)} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="120" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" className={styles.stopSky} />
          <stop offset="0.5" className={styles.stopBlue} />
          <stop offset="1" className={styles.stopPeriwinkle} />
        </linearGradient>
      </defs>
      <Art g={`url(#${uid}-g)`} />
    </svg>
  );
}
