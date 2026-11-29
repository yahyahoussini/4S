import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Figure, PageIntro, RequestBand } from "@/components/ui";
import { routes } from "@/config/site";
import { referenceLetters } from "@/content/company";
import { getExpertise } from "@/content/expertises";
import { photoCredit, projectGroups } from "@/content/realisations";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Réalisations : travaux de stations-service — 4S",
  description:
    "Installations carburant, tuyauterie de stations-service, levage de cuves, génie civil : les travaux réalisés par 4S au Maroc, en photos, et ses références.",
  path: routes.projects,
});

const letters = "ABCDEFGH";

export default function ProjectsPage() {
  return (
    <>
      <section aria-labelledby="titre-realisations-page" className="container-site flex flex-col gap-8 pb-12 pt-10 lg:pb-14 lg:pt-12">
        <PageIntro
          id="titre-realisations-page"
          marker="Réalisations"
          title="Travaux réalisés"
          lead="Installations carburant, tuyauterie de stations-service, levage de cuves et génie civil&nbsp;: des travaux menés par les équipes de 4S."
        />
        <nav aria-label="Sur cette page" className="enter" style={{ "--i": 3 } as React.CSSProperties}>
          <ul className="flex flex-wrap gap-x-2.5 gap-y-2.5">
            {projectGroups.map((group, index) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="chip flex min-h-11 items-center gap-2.5 border border-rule px-3.5 text-[0.9375rem] font-semibold"
                >
                  <span className="font-mono text-xs text-orange-deep">{letters[index]}</span>
                  {group.title}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#references"
                className="chip flex min-h-11 items-center gap-2.5 border border-rule px-3.5 text-[0.9375rem] font-semibold"
              >
                <span className="font-mono text-xs text-orange-deep">{letters[projectGroups.length]}</span>
                Références
              </a>
            </li>
          </ul>
        </nav>
      </section>

      {projectGroups.map((group, index) => {
        const expertise = getExpertise(group.expertise);
        return (
          <section key={group.id} id={group.id} aria-labelledby={`titre-${group.id}`} className="scroll-mt-24 border-t border-rule">
            <div className="container-site py-14 lg:py-[4.5rem]">
              <div data-reveal className="mb-9 flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
                <div className="flex flex-col gap-3.5">
                  <p className="marker marker-orange">
                    {letters[index]} — {group.photos.length} photos
                  </p>
                  <h2 id={`titre-${group.id}`} className="h-section max-w-[38rem]">
                    {group.title}
                  </h2>
                  <p className="max-w-[38rem] text-slate">{group.summary}</p>
                </div>
                {expertise ? (
                  <Link href={routes.expertise(expertise.slug)} className="link-arrow">
                    Métier&nbsp;: {expertise.title}
                    <ArrowRight />
                  </Link>
                ) : null}
              </div>
              {/*
                Les photos du dossier sont de petite définition : la grille ne les agrandit pas au-delà de leur taille.
                Le remplissage dense évite qu'une photo large laisse une case vide avant elle.
              */}
              <ul className="grid grid-flow-row-dense grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
                {group.photos.map((photo) => (
                  <li key={photo.image.src} className={photo.wide ? "col-span-2" : ""}>
                    <Figure
                      image={photo.image}
                      alt={photo.alt}
                      caption={photo.caption}
                      kind="realisation"
                      sizes={
                        photo.wide
                          ? "(min-width: 1024px) 600px, (min-width: 768px) 66vw, 100vw"
                          : "(min-width: 1024px) 290px, (min-width: 768px) 33vw, 50vw"
                      }
                      imageClassName={photo.wide ? "aspect-[2/1] md:aspect-[2.07/1] lg:aspect-[2.085/1]" : "aspect-[4/3] md:aspect-square"}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section id="references" aria-labelledby="titre-references" className="on-dark scroll-mt-24 border-t-[3px] border-orange bg-ink text-paper">
        <div className="container-site grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:py-20">
          <div data-reveal className="flex flex-col gap-3.5">
            <p className="marker marker-orange">{letters[projectGroups.length]} — Références</p>
            <h2 id="titre-references" className="h-section max-w-[24rem]">
              Attestations de référence
            </h2>
            <p className="mt-1.5 max-w-[23rem] text-fog">Délivrées à 4S par ses clients, elles sont communiquées sur demande.</p>
          </div>
          <ul className="border-b border-rule-light">
            {referenceLetters.map((letter) => (
              <li key={letter.client} data-reveal className="flex flex-col gap-2 border-t border-rule-light py-6">
                <p className="marker">Attestation du {letter.date}</p>
                <h3 className="h-item">
                  {letter.client}
                  {"clientFullName" in letter ? <span className="font-normal text-fog"> — {letter.clientFullName}</span> : null}
                </h3>
                <p className="max-w-[40rem] text-fog">{letter.scope}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="container-site caption pt-6">{photoCredit}</p>

      <RequestBand id="titre-demande-realisations" />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: routes.home },
          { name: "Réalisations", path: routes.projects },
        ])}
      />
    </>
  );
}
