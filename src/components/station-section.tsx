import { expertises } from "@/content/expertises";

const INK = "#1b1d20";
const ORANGE = "#e8590c";
const ORANGE_DEEP = "#a33b06";
const PAPER = "#f4f1ea";
const STONE = "#eae6dc";

/** Position de chaque repère sur la coupe, par numéro de métier. */
const markers: Record<string, { x: number; y: number; leader?: [number, number, number, number]; label: [number, number, "start" | "middle"] }> = {
  "01": { x: 46, y: -46, label: [74, -56, "start"] },
  "02": { x: 785, y: -14, label: [812, -24, "start"] },
  "03": { x: 1052, y: 454, leader: [967, 390, 1040, 444], label: [1052, 492, "middle"] },
  "04": { x: 785, y: 167, leader: [785, 75, 785, 150], label: [785, 206, "middle"] },
  "05": { x: 490, y: 453, leader: [490, 378, 490, 436], label: [490, 491, "middle"] },
};

/** Libellés courts, qui tiennent sur le dessin. */
const shortLabels: Record<string, string[]> = {
  "01": ["Clés en main : l'ensemble"],
  "02": ["Bureau d'études"],
  "03": ["Génie civil"],
  "04": ["Charpente", "métallique"],
  "05": ["Tuyauterie"],
};

/**
 * Coupe de principe d'une station : où intervient chaque métier.
 * Dessin original, sans échelle. `highlight` met un métier en avant.
 */
export function StationSection({ highlight }: { highlight?: string }) {
  const description = `Coupe de principe d'une station-service. ${expertises
    .map((expertise) => `${expertise.number}, ${expertise.title.toLowerCase()}`)
    .join(" ; ")}. Le dessin montre l'auvent sur ses poteaux, les distributeurs sur leurs îlots, le dallage, les massifs de fondation, une cuve enterrée dans sa fosse et les tuyauteries qui la relient aux distributeurs.`;

  return (
    <div
      role="region"
      aria-label="Coupe de principe d'une station-service, défilante sur petit écran"
      tabIndex={0}
      className="overflow-x-auto"
    >
      <svg
        viewBox="0 0 1200 640"
        role="img"
        aria-label={description}
        className="block h-auto w-full min-w-[46rem]"
        fontFamily="var(--font-mono)"
      >
        <defs>
          <pattern id="coupe-hachures" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke={INK} strokeWidth="1.2" opacity="0.55" />
          </pattern>
          <pattern id="coupe-beton" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill={INK} opacity="0.5" />
            <circle cx="6.5" cy="6.5" r="1" fill={INK} opacity="0.5" />
          </pattern>
        </defs>

        <g transform="translate(0,70)">
          {/* 01 : l'ensemble de la station */}
          <rect x="46" y="-46" width="1108" height="590" fill="none" stroke={ORANGE_DEEP} strokeWidth="1.5" strokeDasharray="7 6" />

          {/* sol et dallage */}
          <line x1="46" y1="340" x2="1154" y2="340" stroke={INK} strokeWidth="2" />
          <rect x="455" y="340" width="660" height="13" fill="url(#coupe-hachures)" stroke={INK} strokeWidth="1.5" />

          {/* fosse et cuve enterrée */}
          <rect x="96" y="353" width="330" height="170" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 5" />
          <rect x="124" y="418" width="274" height="88" rx="44" fill={STONE} stroke={INK} strokeWidth="2" />
          <rect x="252" y="396" width="22" height="22" fill={STONE} stroke={INK} strokeWidth="1.5" />
          <text x="261" y="468" textAnchor="middle" fontSize="11" fill="#4a4f56" letterSpacing="0.9">
            CUVE
          </text>

          {/* tuyauteries */}
          <g fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="miter">
            <path d="M318 418 V378 H596 V331" />
            <path d="M596 378 H986 V331" />
            <path d="M170 418 V378 H72 V150" />
            <path d="M214 418 V340" />
          </g>
          <path d="M62 150 H82" stroke={INK} strokeWidth="3" />
          <rect x="203" y="331" width="22" height="9" fill={INK} />

          {/* massifs de fondation, devant la tuyauterie qui passe derrière eux */}
          {[603, 893].map((x) => (
            <g key={x}>
              <rect x={x} y="353" width="74" height="62" fill={PAPER} />
              <rect x={x} y="353" width="74" height="62" fill="url(#coupe-beton)" stroke={INK} strokeWidth="1.5" />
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
              <rect x={x - 19} y="290" width="38" height="41" fill="url(#coupe-beton)" stroke={INK} strokeWidth="1.5" />
              <rect x={x - 9} y="74" width="18" height="216" fill={INK} />
              <line x1={x} y1="130" x2={x - 52} y2="78" stroke={INK} strokeWidth="6" />
              <line x1={x} y1="130" x2={x + 52} y2="78" stroke={INK} strokeWidth="6" />
            </g>
          ))}

          {/* poutre, bandeau et filet */}
          <rect x="522" y="62" width="526" height="13" fill="#4a4f56" />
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
            const [labelX, labelY, anchor] = marker.label;
            return (
              <g key={expertise.number}>
                {marker.leader ? (
                  <line
                    x1={marker.leader[0]}
                    y1={marker.leader[1]}
                    x2={marker.leader[2]}
                    y2={marker.leader[3]}
                    stroke={ORANGE}
                    strokeWidth={active ? 3 : 2}
                  />
                ) : null}
                <circle cx={marker.x} cy={marker.y} r={active ? 21 : 17} fill={active ? ORANGE : PAPER} stroke={ORANGE} strokeWidth="2.5" />
                <text x={marker.x} y={marker.y + 4.5} textAnchor="middle" fontSize="13" fontWeight="600" fill={INK}>
                  {expertise.number}
                </text>
                {shortLabels[expertise.number].map((line, index) => (
                  <text
                    key={line}
                    x={labelX}
                    y={labelY + index * 17 + (active && anchor === "middle" ? 4 : 0)}
                    textAnchor={anchor}
                    fontSize="13"
                    fontWeight={active ? 600 : 500}
                    fill={INK}
                    letterSpacing="0.26"
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
