import { Fragment } from "react";

const KEEP_TOGETHER = /(stations?-service|clés en main)/gi;

/**
 * Empêche la coupure d'un titre au milieu de « station-service » ou de
 * « clés en main », sans modifier le texte lu par les moteurs de recherche.
 */
export function Typo({ children }: { children: string }) {
  const parts = children.split(KEEP_TOGETHER);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
