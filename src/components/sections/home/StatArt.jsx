import { CodeXml, Globe, PenTool, Zap } from "lucide-react";
import { useId } from "react";
import { cn } from "@/lib/cn";
import styles from "./StatArt.module.scss";

function BrandGradient({ id }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" className={styles.stopSky} />
      <stop offset="0.5" className={styles.stopBlue} />
      <stop offset="1" className={styles.stopPeriwinkle} />
    </linearGradient>
  );
}

/** "48h": a timeline from the first call to the written plan, ticked off well before the end. */
function PlanArt({ uid }) {
  const g = `url(#${uid}-g)`;

  return (
    <svg viewBox="0 0 120 40" className={styles.timeline} focusable="false">
      <defs>
        <BrandGradient id={`${uid}-g`} />
      </defs>
      <path d="M8 20H112" className={styles.track} />
      {[20, 32, 44, 56, 68, 80, 100].map((x) => (
        <path key={x} d={`M${x} 13V15M${x} 25V27`} className={styles.tick} />
      ))}
      <rect x="8" y="18" width="78" height="4" rx="2" fill={g} />
      <circle cx="8" cy="20" r="4.5" fill={g} />
      <circle cx="88" cy="20" r="8.5" fill={g} />
      <path d="M84.4 20.2l2.6 2.6 4.8-5.2" className={styles.check} />
    </svg>
  );
}

const RING = 2 * Math.PI * 24;

/** "95+": a performance score ring, nearly full. */
function SpeedArt({ uid }) {
  return (
    <span className={styles.ringWrap}>
      <svg viewBox="0 0 64 64" className={styles.ring} focusable="false">
        <defs>
          <BrandGradient id={`${uid}-g`} />
        </defs>
        <circle cx="32" cy="32" r="24" className={styles.ringTrack} />
        <circle
          cx="32"
          cy="32"
          r="24"
          stroke={`url(#${uid}-g)`}
          className={styles.ringValue}
          strokeDasharray={`${RING * 0.96} ${RING}`}
          transform="rotate(-90 32 32)"
        />
      </svg>
      <Zap size={18} strokeWidth={2} className={styles.ringIcon} />
    </span>
  );
}

/** "100%": the code, the design files and the domain, all handed over. */
function OwnershipArt() {
  return (
    <span className={styles.tiles}>
      {[CodeXml, PenTool, Globe].map((Icon, index) => (
        <span key={index} className={styles.tile}>
          <Icon size={15} strokeWidth={1.9} />
        </span>
      ))}
    </span>
  );
}

const arts = { plan: PlanArt, speed: SpeedArt, ownership: OwnershipArt };

/** A small picture beside one of the headline numbers, picked by the stat's id. Decorative. */
export function StatArt({ id, className }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const Art = arts[id];
  if (!Art) return null;

  return (
    <span className={cn(styles.art, className)} aria-hidden="true">
      <Art uid={uid} />
    </span>
  );
}
