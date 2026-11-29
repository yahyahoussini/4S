import { schedule, type ScheduleLot } from "@/content/expertises";

/**
 * Planning indicatif d'un chantier de station, sur fond sombre.
 * Les lots du métier consulté sont en orange ; les autres restent gris.
 * Le nom de chaque phase est écrit sous sa barre, jamais dedans : il reste entier quelle que soit la largeur.
 */
export function Schedule({ highlight, description }: { highlight: readonly ScheduleLot[]; description: string }) {
  const highlighted = schedule.filter((row) => highlight.includes(row.lot));
  const steps = highlighted.flatMap((row) => row.segments.map((segment) => segment.label).filter(Boolean));

  return (
    <figure className="flex flex-col gap-3.5">
      <div role="img" aria-label={description} className="border-t border-rule-light">
        {schedule.map((row) => {
          const active = highlight.includes(row.lot);
          const labelled = active && row.segments.some((segment) => segment.label);
          return (
            <div
              key={row.lot}
              className="flex flex-col gap-x-6 gap-y-2 border-b border-rule-light py-3 sm:flex-row sm:items-start sm:py-0"
            >
              <span
                className={`shrink-0 leading-6 sm:w-56 sm:py-4 ${active ? "text-base font-bold text-paper" : "text-[0.9375rem] text-fog"}`}
              >
                {row.label}
              </span>
              <span className={`block grow sm:pb-[1.125rem] sm:pt-[1.125rem] ${labelled ? "md:pb-2.5" : ""}`}>
                <span className="relative block h-5">
                  {row.segments.map((segment) => (
                    <span
                      key={segment.start}
                      style={{ left: `${segment.start}%`, width: `${segment.width}%` }}
                      className={`absolute ${
                        !active
                          ? "top-[3px] h-3.5 bg-ash"
                          : segment.offsite
                            ? "top-0 h-5 border-[1.5px] border-dashed border-orange-soft"
                            : "top-0 h-5 bg-orange"
                      }`}
                    />
                  ))}
                </span>
                {labelled ? (
                  <span className="relative mt-1.5 hidden h-4 md:block">
                    {row.segments.map((segment) =>
                      segment.label ? (
                        <span
                          key={segment.start}
                          // Près du bord droit, le nom s'aligne sur la fin de sa barre pour rester dans le planning.
                          style={
                            segment.start >= 70 ? { right: `${100 - segment.start - segment.width}%` } : { left: `${segment.start}%` }
                          }
                          className="absolute top-0 whitespace-nowrap font-mono text-xs leading-4 text-paper"
                        >
                          {segment.label}
                        </span>
                      ) : null,
                    )}
                  </span>
                ) : null}
              </span>
            </div>
          );
        })}
      </div>
      <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[0.71875rem] tracking-[0.04em] text-ash">
        <span>Planning indicatif, sans échelle de durée</span>
        {steps.length > 0 ? <span className="text-fog">En orange&nbsp;: {steps.join(", puis ").toLowerCase()}</span> : null}
      </figcaption>
    </figure>
  );
}
