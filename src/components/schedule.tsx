import { schedule, type ScheduleLot } from "@/content/expertises";

/**
 * Planning indicatif d'un chantier de station, sur fond sombre.
 * Les lots du métier consulté sont en orange ; les autres restent gris.
 */
export function Schedule({ highlight, description }: { highlight: readonly ScheduleLot[]; description: string }) {
  const highlighted = schedule.filter((row) => highlight.includes(row.lot));
  const steps = highlighted.flatMap((row) => row.segments.map((segment) => segment.label).filter(Boolean));

  return (
    <figure className="flex flex-col gap-3.5">
      <div role="img" aria-label={description} className="border-t border-rule-light">
        {schedule.map((row) => {
          const active = highlight.includes(row.lot);
          return (
            <div
              key={row.lot}
              className="flex flex-col gap-x-6 gap-y-1.5 border-b border-rule-light py-3 sm:flex-row sm:items-center sm:py-0"
            >
              <span
                className={`shrink-0 sm:w-56 sm:py-4 ${active ? "text-base font-bold text-paper" : "text-[0.9375rem] text-fog"}`}
              >
                {row.label}
              </span>
              <span className={`relative block grow ${active ? "h-8" : "h-3.5"}`}>
                {row.segments.map((segment) => (
                  <span
                    key={segment.start}
                    style={{ left: `${segment.start}%`, width: `${segment.width}%` }}
                    className={`absolute top-0 flex h-full items-center overflow-hidden whitespace-nowrap px-2.5 font-mono text-xs ${
                      !active
                        ? "bg-ash"
                        : segment.offsite
                          ? "border-[1.5px] border-dashed border-orange-soft font-medium text-paper"
                          : "bg-orange font-semibold text-ink"
                    }`}
                  >
                    {active && segment.label ? <span className="hidden md:inline">{segment.label}</span> : null}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
      <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[0.71875rem] tracking-[0.04em] text-ash">
        <span>Planning indicatif, sans échelle de durée</span>
        {steps.length > 0 ? <span className="text-fog">En orange : {steps.join(", puis ").toLowerCase()}</span> : null}
      </figcaption>
    </figure>
  );
}
