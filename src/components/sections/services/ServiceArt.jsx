import { useId } from "react";
import { Pattern } from "@/components/common/Pattern";
import { cn } from "@/lib/cn";
import styles from "./ServiceArt.module.scss";

// Drawn illustrations of what each service delivers, one per service slug. They are pictures of interfaces
// made of shapes, with no words in them, so they need no translation and follow the light and dark themes.
// Every drawing uses the same 320 x 200 canvas. It fills the width of its frame and, in a wide frame, runs off the
// bottom edge (fading out), so the top of the interface is shown large instead of the whole of it small.

function Bar({ x, y, w, h = 3.5, tone = "ink", fill }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} className={styles[tone]} fill={fill} />;
}

function Window({ x, y, w, h, className }) {
  return (
    <g className={className}>
      <rect x={x} y={y} width={w} height={h} rx="9" className={styles.window} />
      <path d={`M${x} ${y + 16}H${x + w}`} className={styles.hairline} />
      <circle cx={x + 10} cy={y + 8} r="2.2" className={styles.dot1} />
      <circle cx={x + 17} cy={y + 8} r="2.2" className={styles.dot2} />
      <circle cx={x + 24} cy={y + 8} r="2.2" className={styles.dot3} />
    </g>
  );
}

function Check({ cx, cy, r = 6, fill }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <path d={`M${cx - r * 0.42} ${cy}l${r * 0.3} ${r * 0.3}l${r * 0.56} -${r * 0.6}`} className={styles.tick} />
    </g>
  );
}

function MiniCard({ x, y, w, h, fill }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="5" className={styles.card} />
      <circle cx={x + 9} cy={y + 10} r="3.2" fill={fill} />
      <Bar x={x + 7} y={y + 18} w={w * 0.62} h={3.5} tone="inkStrong" />
      <Bar x={x + 7} y={y + 25} w={w * 0.46} h={3} />
    </g>
  );
}

/** Business and organization websites: a multi-page site, more pages stacked behind the home page. */
function BusinessArt({ g }) {
  return (
    <>
      <Window x={82} y={8} w={156} h={120} className={styles.ghostFar} />
      <Window x={60} y={19} w={200} h={140} className={styles.ghost} />
      <Window x={40} y={32} w={240} h={156} />

      <circle cx="54" cy="60" r="4" fill={g} />
      {[166, 182, 198, 214].map((x) => (
        <Bar key={x} x={x} y={58.5} w={11} h={3} />
      ))}
      <rect x="236" y="55" width="32" height="10" rx="5" fill={g} />

      <Bar x={52} y={74} w={104} h={8} tone="inkStrong" />
      <Bar x={52} y={86} w={74} h={8} tone="inkStrong" />
      <Bar x={52} y={101} w={94} />
      <Bar x={52} y={108} w={70} />
      <rect x="52" y="118" width="36" height="10" rx="5" fill={g} />
      <rect x="92.5" y="118.5" width="30" height="9" rx="4.5" className={styles.outline} />

      <rect x="170" y="72" width="98" height="58" rx="6" className={styles.soft} />
      <circle cx="194" cy="89" r="7" fill={g} />
      <path d="M170 124l26-22 16 13 14-10 42 23v2a6 6 0 0 1-6 6h-86a6 6 0 0 1-6-6z" className={styles.image} />

      <MiniCard x={52} y={140} w={68} h={36} fill={g} />
      <MiniCard x={126} y={140} w={68} h={36} fill={g} />
      <MiniCard x={200} y={140} w={68} h={36} fill={g} />
    </>
  );
}

/** Landing pages: one focused page, the visitor clicks the call to action and an inquiry comes in. */
function LandingArt({ g }) {
  return (
    <>
      <path d="M86 70C104 70 104 100 124 101" className={styles.link} />
      <path d="M234 139C222 139 222 152 210 152" className={styles.link} />

      <Window x={98} y={8} w={124} h={184} />
      <circle cx="110" cy="33" r="3.5" fill={g} />
      <Bar x={180} y={31.5} w={30} h={3} />

      <Bar x={118} y={46} w={84} h={8} tone="inkStrong" />
      <Bar x={128} y={58} w={64} h={8} tone="inkStrong" />
      <Bar x={122} y={73} w={76} />
      <Bar x={132} y={80} w={56} />

      <ellipse cx="160" cy="112" rx="38" ry="5" className={styles.glow} />
      <rect x="124" y="92" width="72" height="16" rx="8" fill={g} />
      <Bar x={140} y={98.5} w={40} h={3} tone="onAccent" />
      <circle cx="183" cy="102" r="10" className={styles.ripple} />
      <circle cx="183" cy="102" r="17" className={cn(styles.ripple, styles.rippleFar)} />
      <path d="M181 99v16l4.2-4 3 6.4 2.8-1.3-3-6.3 5.8-.5z" className={styles.cursor} />

      <rect x="110" y="124" width="100" height="58" rx="7" className={styles.card} />
      <rect x="118" y="132" width="84" height="10" rx="3" className={styles.field} />
      <rect x="118" y="146" width="84" height="10" rx="3" className={styles.field} />
      <rect x="118" y="161" width="40" height="11" rx="5.5" fill={g} opacity="0.85" />

      <rect x="18" y="59" width="68" height="22" rx="11" className={styles.chip} />
      <Check cx={30} cy={70} r={6} fill={g} />
      <Bar x={41} y={66} w={36} h={3} tone="inkStrong" />
      <Bar x={41} y={72} w={24} h={3} />

      <rect x="234" y="128" width="68" height="22" rx="11" className={styles.chip} />
      <rect x="244" y="141" width="4" height="5" rx="1" className={styles.inkStrong} />
      <rect x="250" y="138" width="4" height="8" rx="1" className={styles.inkStrong} />
      <rect x="256" y="134" width="4" height="12" rx="1" fill={g} />
      <Bar x={265} y={135} w={28} h={3} tone="inkStrong" />
      <Bar x={265} y={141} w={18} h={3} />
    </>
  );
}

/** Redesigns: the same site before and after, split by a comparison handle. */
function RedesignArt({ g }) {
  return (
    <>
      <Window x={20} y={16} w={280} h={168} />

      {/* Before: cramped, grey, a broken image and a table layout */}
      <g className={styles.before}>
        <rect x="28" y="38" width="124" height="11" rx="1" className={styles.ink} />
        <rect x="28" y="55" width="124" height="24" rx="1" className={cn(styles.outline, styles.dashed)} />
        <Bar x={34} y={61} w={70} h={4} tone="inkStrong" />
        <Bar x={34} y={69} w={96} h={2.5} />
        <rect x="28" y="85" width="40" height="32" rx="1" className={cn(styles.outline, styles.dashed)} />
        <path d="M28 85l40 32M68 85l-40 32" className={styles.cross} />
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <Bar key={index} x={74} y={87 + index * 5} w={[74, 66, 76, 58, 70, 48][index]} h={2.5} />
        ))}
        <rect x="28" y="123" width="124" height="44" rx="1" className={styles.outline} />
        <path d="M28 134H152M28 145H152M28 156H152M69 123V167M110 123V167" className={styles.cross} />
      </g>

      {/* After: clean, on brand */}
      <circle cx="173" cy="43" r="3.5" fill={g} />
      {[222, 236, 250].map((x) => (
        <Bar key={x} x={x} y={41.5} w={10} h={3} />
      ))}
      <rect x="266" y="38" width="26" height="10" rx="5" fill={g} />
      <Bar x={168} y={58} w={76} h={8} tone="inkStrong" />
      <Bar x={168} y={70} w={54} h={8} tone="inkStrong" />
      <Bar x={168} y={84} w={68} />
      <Bar x={168} y={91} w={50} />
      <rect x="168" y="100" width="32" height="10" rx="5" fill={g} />
      <rect x="250" y="56" width="42" height="54" rx="6" className={styles.soft} />
      <circle cx="271" cy="78" r="11" fill={g} />
      <MiniCard x={168} y={122} w={38} h={36} fill={g} />
      <MiniCard x={212} y={122} w={38} h={36} fill={g} />
      <MiniCard x={256} y={122} w={36} h={36} fill={g} />

      {/* A solid stroke: a gradient sized to a straight line's box (zero width) would not paint at all. */}
      <path d="M160 32V184" className={styles.divider} />
      <circle cx="160" cy="108" r="10" className={styles.handle} />
      <path d="M157 104l-4 4 4 4M163 104l4 4-4 4" className={styles.arrows} />
    </>
  );
}

const C = 2 * Math.PI * 16;

function Ring({ cx, cy, value, g }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="16" className={styles.ringTrack} />
      <circle
        cx={cx}
        cy={cy}
        r="16"
        stroke={g}
        className={styles.ringValue}
        strokeDasharray={`${(C * value) / 100} ${C}`}
        transform={`rotate(-90 ${cx} ${cy})`}
      />
      <text x={cx} y={cy + 0.5} className={styles.num} textAnchor="middle" dominantBaseline="middle">
        {value}
      </text>
      <Bar x={cx - 12} y={cy + 24} w={24} h={3} />
    </g>
  );
}

function Result({ y, highlight = false, g, widths }) {
  return (
    <g>
      {highlight ? <rect x="24" y={y - 2} width="160" height="38" rx="7" className={styles.highlight} /> : null}
      <circle cx="36" cy={y + 7} r="3" className={highlight ? undefined : styles.inkStrong} fill={highlight ? g : undefined} />
      <Bar x={43} y={y + 5.5} w={40} h={3} tone={highlight ? "brandInk" : "ink"} />
      <Bar x={32} y={y + 14} w={widths[0]} h={5} tone="inkStrong" />
      <Bar x={32} y={y + 23} w={widths[1]} h={3} />
      <Bar x={32} y={y + 29} w={widths[2]} h={3} />
    </g>
  );
}

/** SEO and performance: the site first in the search results, with top performance scores. */
function SeoArt({ g }) {
  return (
    <>
      <rect x="16" y="18" width="176" height="164" rx="10" className={styles.window} />
      <rect x="28" y="30" width="152" height="16" rx="8" className={styles.field} />
      <circle cx="39" cy="37.5" r="3.6" className={styles.lens} />
      <path d="M41.6 40.1l2.6 2.6" className={styles.lens} />
      <Bar x={50} y={36.5} w={58} h={3} />

      <Result y={56} highlight g={g} widths={[108, 132, 98]} />
      <rect x="150" y="57" width="26" height="12" rx="6" fill={g} />
      <text x="163" y="63.5" className={cn(styles.num, styles.numOnAccent)} textAnchor="middle" dominantBaseline="middle">
        #1
      </text>
      <Result y={100} g={g} widths={[94, 126, 88]} />
      <Result y={142} g={g} widths={[102, 118, 76]} />

      <Ring cx={228} cy={60} value={98} g={g} />
      <Ring cx={280} cy={60} value={100} g={g} />
      <Ring cx={228} cy={124} value={100} g={g} />
      <Ring cx={280} cy={124} value={100} g={g} />
    </>
  );
}

const uptime = Array.from({ length: 40 }, (_, index) => index);

/** Domain and hosting: the site up and running, and the domain, certificate and renewal ticked off. */
function HostingArt({ g }) {
  return (
    <>
      <rect x="16" y="16" width="288" height="168" rx="10" className={styles.window} />

      <circle cx="32" cy="34" r="8" className={styles.pulse} />
      <circle cx="32" cy="34" r="4" className={styles.success} />
      <Bar x={44} y={30.5} w={56} h={3.5} tone="inkStrong" />
      <Bar x={44} y={37} w={36} h={3} />
      <text x="290" y="35" className={cn(styles.num, styles.numLarge)} textAnchor="end" dominantBaseline="middle">
        99.98%
      </text>

      {uptime.map((index) => {
        const dip = index === 27;
        return (
          <rect
            key={index}
            x={28 + index * 6.6}
            y={dip ? 60 : 52}
            width="4.6"
            height={dip ? 14 : 22}
            rx="1.5"
            className={dip ? styles.warning : styles.uptime}
          />
        );
      })}

      {[0, 1, 2].map((index) => {
        const y = 88 + index * 30;
        return (
          <g key={index}>
            {index > 0 ? <path d={`M28 ${y - 3}H292`} className={styles.hairline} /> : null}
            <Check cx={36} cy={y + 11} r={6} fill={g} />
            <Bar x={50} y={y + 6} w={[112, 92, 126][index]} h={4} tone="inkStrong" />
            <Bar x={50} y={y + 14} w={[72, 60, 84][index]} h={3} />
            <rect x="244" y={y + 5} width="48" height="12" rx="6" className={styles.soft} />
            <Bar x={252} y={y + 9.5} w={32} h={3} tone="brandInk" />
          </g>
        );
      })}
    </>
  );
}

const arts = {
  "business-websites": BusinessArt,
  "landing-pages": LandingArt,
  redesigns: RedesignArt,
  "seo-performance": SeoArt,
  "domain-hosting": HostingArt,
};

/** True when a service has a drawing, so callers can fall back to its icon. */
export function hasServiceArt(slug) {
  return Boolean(arts[slug]);
}

/**
 * The illustration for one service, in a framed panel with the brand glow and dot texture behind it.
 * Purely decorative (aria-hidden): the service's title and words next to it say the same thing.
 */
export function ServiceArt({ slug, className }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const Art = arts[slug];
  if (!Art) return null;

  const gradientId = `${uid}-brand`;
  const g = `url(#${gradientId})`;

  return (
    <div className={cn(styles.art, className)} aria-hidden="true">
      <Pattern variant="dots" fade="center" />
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMin slice" className={styles.svg} focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className={styles.stopSky} />
            <stop offset="0.5" className={styles.stopBlue} />
            <stop offset="1" className={styles.stopPeriwinkle} />
          </linearGradient>
        </defs>
        <Art g={g} />
      </svg>
    </div>
  );
}
