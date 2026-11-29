import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import charpenteRender from "@/assets/visuels/auvent-charpente.jpg";
import { ArrowLeft, ArrowRight, ChecklistIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Schedule } from "@/components/schedule";
import { StationSection } from "@/components/station-section";
import { Typo } from "@/components/typo";
import { Figure, RequestBand, SectionHeading, SplitSection } from "@/components/ui";
import { primaryAction, routes } from "@/config/site";
import { expertises, getExpertise } from "@/content/expertises";
import { photosForExpertise } from "@/content/realisations";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

/** Titre et description de la page d'un métier, pour les moteurs de recherche. */
export function expertiseMetadata(slug: string): Metadata {
  const expertise = getExpertise(slug);
  if (!expertise) return {};
  return pageMetadata({
    title: expertise.seo.title,
    description: expertise.seo.description,
    path: routes.expertise(expertise.slug),
  });
}

/**
 * Page d'un métier. Les cinq pages (`src/app/expertises/<slug>/page.tsx`)
 * affichent ce composant ; leur contenu vient de `src/content/expertises.ts`.
 */
export function ExpertiseView({ slug }: { slug: string }) {
  const expertise = getExpertise(slug);
  if (!expertise) notFound();

  const index = expertises.indexOf(expertise);
  const previous = expertises[index - 1];
  const next = expertises[index + 1];

  // Visuel d'ouverture : une réalisation de 4S quand il y en a une, sinon un dessin ou une image de synthèse.
  const photos = photosForExpertise(expertise.slug);
  const headPhoto = photos.find((photo) => photo.wide);
  const gallery = photos.filter((photo) => photo !== headPhoto).slice(0, 8);
  const isTurnkey = index === 0;

  const scheduleDescription = `Planning indicatif d'un chantier de station : les études viennent d'abord, puis le génie civil ; la charpente est fabriquée pendant le génie civil et montée après les fondations ; la tuyauterie se pose avant le dallage puis se raccorde ; les équipements et les finitions terminent le chantier. ${expertise.timing.summary}`;

  return (
    <>
      <section aria-labelledby="titre-metier" className="container-site flex flex-col gap-7 pb-14 pt-6 lg:gap-9 lg:pb-20 lg:pt-8">
        <nav aria-label="Fil d'Ariane">
          <ol className="flex flex-wrap items-center gap-x-2.5 text-sm text-slate">
            <li>
              <Link href={routes.home} className="flex min-h-11 items-center underline underline-offset-4 hover:text-orange-deep">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={routes.expertises} className="flex min-h-11 items-center underline underline-offset-4 hover:text-orange-deep">
                Expertises
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-ink">
              {expertise.title}
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-x-[4.5rem] gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="flex flex-col gap-5 lg:gap-[1.375rem]">
            <p className="enter marker marker-orange flex items-center gap-3">
              <span className="axis axis-lg h-[2.125rem] w-[2.125rem] text-xs">{expertise.number}</span>
              Métier {expertise.number} sur {String(expertises.length).padStart(2, "0")}
            </p>
            <h1
              id="titre-metier"
              style={{ "--i": 1 } as React.CSSProperties}
              className="enter h-page text-[clamp(2.25rem,1.4rem+3.4vw,3.75rem)] leading-[1.02] tracking-[-0.028em]"
            >
              <Typo>{expertise.title}</Typo>
            </h1>
            <p className="enter lead max-w-[32.5rem]" style={{ "--i": 2 } as React.CSSProperties}>
              {expertise.lead}
            </p>
            <Link href={routes.studyRequest(expertise.slug)} className="enter btn btn-primary mt-1.5 self-start" style={{ "--i": 3 } as React.CSSProperties}>
              {isTurnkey ? primaryAction : "Demander une étude pour ce lot"}
              <ArrowRight />
            </Link>
          </div>

          {headPhoto ? (
            <Figure
              image={headPhoto.image}
              alt={headPhoto.alt}
              caption={headPhoto.caption}
              kind="realisation"
              sizes="(min-width: 1024px) 640px, (min-width: 640px) 560px, 100vw"
              // Les photos du dossier sont petites : sur tablette, elles ne s'étirent pas sur toute la largeur.
              className="max-w-[35rem] lg:max-w-none"
              imageClassName="aspect-[16/10]"
              eager
            />
          ) : expertise.slug === "charpente-metallique" ? (
            <Figure
              image={charpenteRender}
              alt="Vue sous un auvent : poteaux, poutres principales, traverses et pannes de la charpente métallique."
              kind="illustration"
              sizes="(min-width: 1024px) 640px, 100vw"
              imageClassName="aspect-[16/10]"
              eager
            />
          ) : (
            <figure className="enter flex min-w-0 flex-col gap-2.5" style={{ "--i": 2 } as React.CSSProperties}>
              <StationSection highlight={expertise.number} layout="column" />
              <figcaption className="caption">Coupe de principe, sans échelle — dessin d&apos;illustration</figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* A — ce que le maître d'ouvrage peut confier */}
      <SplitSection
        labelledBy="titre-confier"
        className="border-t border-rule"
        heading={<SectionHeading id="titre-confier" marker="A — Périmètre" title="Ce que vous pouvez nous confier" />}
      >
        <ul className="border-b border-rule">
          {expertise.scope.map((item) => (
            <li key={item.title} data-reveal className="flex flex-col gap-2 border-t border-rule py-6">
              <h3 className="h-item">
                <Typo>{item.title}</Typo>
              </h3>
              <p className="max-w-[40rem] text-slate">{item.text}</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[0.96875rem]">
                <span className="marker marker-orange">Exemple</span>
                <span className="min-w-[min(100%,18rem)] flex-1">{item.example}</span>
              </p>
            </li>
          ))}
        </ul>
      </SplitSection>

      {/* B — à quel moment la prestation intervient */}
      <section aria-labelledby="titre-moment" className="on-dark border-t-[3px] border-orange bg-ink text-paper">
        <div className="container-site flex flex-col gap-10 py-16 lg:gap-11 lg:py-20">
          <div data-reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
            <div className="flex flex-col gap-3.5">
              <p className="marker marker-orange">B — Calendrier</p>
              <h2 id="titre-moment" className="h-section max-w-[35rem]">
                <Typo>{expertise.timing.heading}</Typo>
              </h2>
            </div>
            <p className="max-w-[27.5rem] text-fog">{expertise.timing.summary}</p>
          </div>

          <div data-reveal>
            <Schedule highlight={expertise.timing.highlight} description={scheduleDescription} />
          </div>

          <dl className="grid gap-x-12 gap-y-7 md:grid-cols-3">
            {[
              ["Avant", expertise.timing.before],
              ["Pendant", expertise.timing.during],
              ["Après", expertise.timing.after],
            ].map(([term, detail]) => (
              <div key={term} data-reveal className="flex flex-col gap-2">
                <dt className="text-lg font-bold">{term}</dt>
                <dd className="text-fog">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* C — les informations qui permettent d'étudier la demande */}
      <SplitSection
        labelledBy="titre-infos"
        heading={
          <SectionHeading id="titre-infos" marker="C — Dossier" title="Les informations utiles pour étudier votre demande">
            <p className="mt-1.5 max-w-[22.5rem] text-slate">
              Vous n&apos;avez pas tout&nbsp;? Indiquez ce dont vous disposez&nbsp;: c&apos;est le point de départ de l&apos;étude.
            </p>
          </SectionHeading>
        }
      >
        <ul className="grid gap-x-12 md:grid-cols-2">
          {expertise.information.map((item) => (
            <li key={item} data-reveal className="flex gap-3.5 border-t border-rule py-[1.125rem]">
              <ChecklistIcon size={20} className="mt-0.5 shrink-0 text-orange-deep" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </SplitSection>

      {/* Travaux réalisés dans ce métier, quand le dossier de 4S en documente */}
      {gallery.length > 0 ? (
        <section aria-labelledby="titre-travaux" className="border-t border-rule">
          <div className="container-site py-16 lg:py-20">
            <div data-reveal className="mb-9 flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
              <div className="flex flex-col gap-3.5">
                <p className="marker marker-orange">D — Sur le terrain</p>
                <h2 id="titre-travaux" className="h-section">
                  Travaux réalisés
                </h2>
              </div>
              <Link href={routes.projects} className="link-arrow">
                Toutes les réalisations
                <ArrowRight />
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {gallery.map((photo) => (
                <li key={photo.image.src}>
                  <Figure
                    image={photo.image}
                    alt={photo.alt}
                    caption={photo.caption}
                    kind="realisation"
                    sizes="(min-width: 1024px) 290px, (min-width: 768px) 33vw, 50vw"
                    imageClassName="aspect-[4/3] md:aspect-square"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <RequestBand
        id="titre-etude"
        title={expertise.requestHeading}
        text="Le formulaire s'ouvre avec ce métier déjà sélectionné&nbsp;: il reste à décrire votre besoin."
        service={expertise.slug}
        serviceLabel={expertise.title}
      />

      <nav aria-label="Autres métiers" className="container-site pb-16 lg:pb-[5.5rem]">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-rule pt-7">
          {previous ? (
            <Link href={routes.expertise(previous.slug)} className="group flex min-h-12 items-center gap-3.5">
              <ArrowLeft />
              <span className="font-mono text-[0.8125rem] text-orange-deep">{previous.number}</span>
              <span className="text-lg font-bold group-hover:text-orange-deep">{previous.title}</span>
            </Link>
          ) : (
            <Link href={routes.expertises} className="group flex min-h-12 items-center gap-3.5">
              <ArrowLeft />
              <span className="text-lg font-bold group-hover:text-orange-deep">Tous les métiers</span>
            </Link>
          )}
          {next ? (
            <Link href={routes.expertise(next.slug)} className="group ml-auto flex min-h-12 items-center gap-3.5">
              <span className="font-mono text-[0.8125rem] text-orange-deep">{next.number}</span>
              <span className="text-lg font-bold group-hover:text-orange-deep">{next.title}</span>
              <ArrowRight />
            </Link>
          ) : (
            <Link href={routes.expertises} className="group ml-auto flex min-h-12 items-center gap-3.5">
              <span className="text-lg font-bold group-hover:text-orange-deep">Tous les métiers</span>
              <ArrowRight />
            </Link>
          )}
        </div>
      </nav>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: routes.home },
          { name: "Expertises", path: routes.expertises },
          { name: expertise.title, path: routes.expertise(expertise.slug) },
        ])}
      />
    </>
  );
}
