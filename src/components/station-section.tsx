import { useId } from "react";

import { expertises } from "@/content/expertises";

const INK = "#1b1d20";
const ORANGE = "#e8590c";
const ORANGE_DEEP = "#a33b06";
const PAPER = "#f4f1ea";
const STONE = "#eae6dc";
const SLATE = "#4a4f56";

/** Libellés courts, qui tiennent sur le dessin. */
const shortLabels: Record<string, string[]> = {
  "01": ["Clés en main : l'ensemble"],
  "02": ["Bureau d'études"],
  "03": ["Génie civil"],
  "04": ["Charpente", "métallique"],
  "05": ["Tuyauterie"],
};

type Marker = {
  /** Centre du repère. */
  at: [number, number];
  /** Point du dessin que le repère désigne ; le trait part du bord du repère. */
  target?: [number, number];
  /** Libellé à droite du repère, posé au-dessus de sa ligne, ou centré sous le repère. */
  label: "right" | "below";
};

/**
 * Deux cadrages du même dessin :
 * - `ensemble` : toute la station, de la cuve enterrée à l'auvent, pour les grandes largeurs ;
 * - `auvent` : la zone de l'auvent seule, pour les colonnes étroites et les téléphones.
 */
const views = {
  ensemble: {
    frame: { x1: 46, y1: -46, x2: 1154, y2: 544 },
    markers: {
      "01": { at: [46, -46], label: "right" },
      "02": { at: [785, -14], label: "right" },
      "03": { at: [1052, 454], target: [967, 390], label: "below" },
      "04": { at: [785, 167], target: [785, 75], label: "below" },
      "05": { at: [490, 453], target: [490, 378], label: "below" },
    } as Record<string, Marker>,
  },
  auvent: {
    frame: { x1: 440, y1: -64, x2: 1160, y2: 544 },
    markers: {
      "01": { at: [484, -64], label: "right" },
      "02": { at: [600, -14], label: "right" },
      "03": { at: [1052, 455], target: [967, 390], label: "below" },
      "04": { at: [785, 170], target: [785, 75], label: "below" },
      "05": { at: [530, 455], target: [530, 378], label: "below" },
    } as Record<string, Marker>,
  },
};

/** Tailles du texte et des repères, en unités du dessin : plus grandes quand le dessin est affiché en petit. */
const scales = {
  ensemble: { label: 16, number: 14, radius: 19 },
  auvent: { label: 17, number: 15, radius: 20 },
  auventPhone: { label: 24, number: 21, radius: 27 },
};

const round = (value: number) => Math.round(value * 10) / 10;

function Drawing({
  view,
  scale,
  highlight,
  className,
}: {
  view: keyof typeof views;
  scale: keyof typeof scales;
  highlight?: string;
  className: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const hatch = `coupe-hachures-${uid}`;
  const concrete = `coupe-beton-${uid}`;

  const { frame, markers } = views[view];
  const size = scales[scale];
  const whole = view === "ensemble";

  // Le cadre du dessin laisse la place du repère 01 et de son libellé, posés sur le trait du haut.
  const top = whole ? -76 : Math.min(frame.y1 - 10 - size.label * 0.8, frame.y1 - size.radius - 4) - 6;
  const viewBox = whole ? `0 ${top} 1200 646` : `${frame.x1 - 4} ${round(top)} ${frame.x2 - frame.x1 + 8} ${round(frame.y2 + 4 - top)}`;

  const trades = expertises.map((expertise) => `${expertise.number}, ${expertise.title.toLowerCase()}`).join(" ; ");
  const description = whole
    ? `Coupe de principe d'une station-service. ${trades}. Le dessin montre l'auvent sur ses poteaux, les distributeurs sur leurs îlots, le dallage, les massifs de fondation, une cuve enterrée dans sa fosse et les tuyauteries qui la relient aux distributeurs.`
    : `Coupe de principe d'une station-service, côté auvent. ${trades}. Le dessin montre l'auvent sur ses poteaux, les distributeurs sur leurs îlots, le dallage, les massifs de fondation et les tuyauteries enterrées qui alimentent les distributeurs.`;

  return (
    <svg viewBox={viewBox} role="img" aria-label={description} className={`h-auto w-full ${className}`} fontFamily="var(--font-mono)">
      <defs>
        <pattern id={hatch} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke={INK} strokeWidth="1.2" opacity="0.55" />
        </pattern>
        <pattern id={concrete} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill={INK} opacity="0.5" />
          <circle cx="6.5" cy="6.5" r="1" fill={INK} opacity="0.5" />
        </pattern>
      </defs>

      {/* 01 : l'ensemble de la station */}
      <rect
        x={frame.x1}
        y={frame.y1}
        width={frame.x2 - frame.x1}
        height={frame.y2 - frame.y1}
        fill="none"
        stroke={ORANGE_DEEP}
        strokeWidth="1.5"
        strokeDasharray="7 6"
      />

      {/* sol et dallage */}
      <line x1={frame.x1} y1="340" x2={frame.x2} y2="340" stroke={INK} strokeWidth="2" />
      <rect x="455" y="340" width="660" height="13" fill={`url(#${hatch})`} stroke={INK} strokeWidth="1.5" />

      {whole ? (
        <>
          {/* fosse et cuve enterrée */}
          <rect x="96" y="353" width="330" height="170" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 5" />
          <rect x="124" y="418" width="274" height="88" rx="44" fill={STONE} stroke={INK} strokeWidth="2" />
          <rect x="252" y="396" width="22" height="22" fill={STONE} stroke={INK} strokeWidth="1.5" />
          <text x="261" y="468" textAnchor="middle" fontSize="13" fill={SLATE} letterSpacing="0.9">
            CUVE
          </text>

          {/* tuyauteries : alimentation des distributeurs, évent et dépotage */}
          <g fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="miter">
            <path d="M318 418 V378 H596 V331" />
            <path d="M596 378 H986 V331" />
            <path d="M170 418 V378 H72 V150" />
            <path d="M214 418 V340" />
          </g>
          <path d="M62 150 H82" stroke={INK} strokeWidth="3" />
          <rect x="203" y="331" width="22" height="9" fill={INK} />
        </>
      ) : (
        /* tuyauteries qui arrivent de la cuve, hors du cadrage */
        <g fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="miter">
          <path d={`M${frame.x1} 378 H596 V331`} />
          <path d="M596 378 H986 V331" />
        </g>
      )}

      {/* massifs de fondation, devant la tuyauterie qui passe derrière eux */}
      {[603, 893].map((x) => (
        <g key={x}>
          <rect x={x} y="353" width="74" height="62" fill={PAPER} />
          <rect x={x} y="353" width="74" height="62" fill={`url(#${concrete})`} stroke={INK} strokeWidth="1.5" />
        </g>
      ))}

      {/* îlots et distributeurs */}
      <rect x="560" y="331" width="160" height="9" fill={STONE} stroke={INK} strokeWidth="1.5" />
      <rect x="850" y="331" width="160" height="9" fill={STONE} stroke={INK} strokeWidth="1.5" />
      {[580, 970].map((x) => (
        <g key={x}>
          <rect x={x} y="246" width="32" height="85" fill={STONE} stroke={INK} strokeWidth="1.5" />
          <rect x={x + 5} y="254" width="22" height="26" fill="none" stroke={INK} strokeWidth="1.2" />
        </g>
      ))}

      {/* socles, poteaux et jarrets */}
      {[640, 930].map((x) => (
        <g key={x}>
          <rect x={x - 19} y="290" width="38" height="41" fill={PAPER} />
          <rect x={x - 19} y="290" width="38" height="41" fill={`url(#${concrete})`} stroke={INK} strokeWidth="1.5" />
          <rect x={x - 9} y="74" width="18" height="216" fill={INK} />
          <line x1={x} y1="130" x2={x - 52} y2="78" stroke={INK} strokeWidth="6" />
          <line x1={x} y1="130" x2={x + 52} y2="78" stroke={INK} strokeWidth="6" />
        </g>
      ))}

      {/* poutre, bandeau et filet */}
      <rect x="522" y="62" width="526" height="13" fill={SLATE} />
      <rect x="510" y="12" width="550" height="50" fill={INK} />
      <rect x="510" y="50" width="550" height="4" fill={ORANGE} />

      {/* cotes */}
      <g fill="none" stroke={ORANGE_DEEP} strokeWidth="1.5">
        <line x1="510" y1="-14" x2="1060" y2="-14" />
        <line x1="510" y1="-22" x2="510" y2="4" />
        <line x1="1060" y1="-22" x2="1060" y2="4" />
        <line x1="1094" y1="75" x2="1094" y2="340" />
        <line x1="1086" y1="75" x2="1102" y2="75" />
        <line x1="1086" y1="340" x2="1102" y2="340" />
      </g>

      {/* repères des métiers */}
      {expertises.map((expertise) => {
        const marker = markers[expertise.number];
        const active = highlight === expertise.number;
        const radius = active ? size.radius + 4 : size.radius;
        const [cx, cy] = marker.at;

        let leader = null;
        if (marker.target) {
          const [tx, ty] = marker.target;
          const distance = Math.hypot(cx - tx, cy - ty);
          leader = (
            <line
              x1={tx}
              y1={ty}
              x2={round(cx - ((cx - tx) / distance) * radius)}
              y2={round(cy - ((cy - ty) / distance) * radius)}
              stroke={ORANGE}
              strokeWidth={active ? 3 : 2}
            />
          );
        }

        const below = marker.label === "below";
        const labelX = below ? cx : cx + radius + 11;
        const labelY = below ? cy + radius + 8 + size.label * 0.8 : cy - 10;

        return (
          <g key={expertise.number} data-repere={expertise.number} className="coupe-repere">
            {leader}
            <circle cx={cx} cy={cy} r={radius} fill={active ? ORANGE : PAPER} stroke={ORANGE} strokeWidth="2.5" />
            <text x={cx} y={round(cy + size.number * 0.35)} textAnchor="middle" fontSize={size.number} fontWeight="600" fill={INK}>
              {expertise.number}
            </text>
            {shortLabels[expertise.number].map((line, index) => (
              <text
                key={line}
                x={labelX}
                y={round(labelY + index * size.label * 1.2)}
                textAnchor={below ? "middle" : "start"}
                fontSize={size.label}
                fontWeight={active ? 600 : 500}
                fill={INK}
                letterSpacing={round(size.label * 0.02)}
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Coupe de principe d'une station : où intervient chaque métier.
 * Dessin original, sans échelle. `highlight` met un métier en avant.
 *
 * Le dessin tient toujours dans la largeur disponible, sans défilement :
 * - `page` (pleine largeur) : la station entière sur tablette et ordinateur, la zone de l'auvent sur téléphone ;
 * - `column` (colonne d'un en-tête de page) : toujours la zone de l'auvent.
 */
export function StationSection({ highlight, layout }: { highlight?: string; layout: "page" | "column" }) {
  return (
    <>
      <Drawing view="auvent" scale="auventPhone" highlight={highlight} className="block min-[480px]:hidden" />
      {layout === "page" ? (
        <>
          <Drawing view="auvent" scale="auvent" highlight={highlight} className="hidden max-w-[34rem] min-[480px]:block md:hidden" />
          <Drawing view="ensemble" scale="ensemble" highlight={highlight} className="hidden md:block" />
        </>
      ) : (
        <Drawing view="auvent" scale="auvent" highlight={highlight} className="hidden max-w-[34rem] min-[480px]:block lg:max-w-none" />
      )}
    </>
  );
}
