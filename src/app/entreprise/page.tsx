import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight, ExternalArrow, PlusIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Fascia, PageIntro, RequestBand, SectionHeading, SplitSection } from "@/components/ui";
import { addressOneLine, directionsUrl, officeLines, routes, site } from "@/config/site";
import {
  fleet,
  hse,
  keyFacts,
  oilClients,
  organisation,
  partners,
  presentation,
  referenceLetters,
  siteEquipment,
  workshops,
} from "@/content/company";
import { complementaryServices, expertises } from "@/content/expertises";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "4S, Société du Spécialiste en Station Service — Casablanca",
  description:
    "4S, SARL créée en 2013 à Casablanca : 26 collaborateurs, un atelier à Nouaceur, un parc de véhicules, une politique HSE. Moyens, références, identité légale.",
  path: routes.company,
});

const sections = [
  { id: "presentation", label: "Présentation" },
  { id: "organisation", label: "Organisation" },
  { id: "moyens", label: "Moyens" },
  { id: "securite", label: "Sécurité" },
  { id: "references", label: "Références" },
  { id: "identite", label: "Identité" },
];

const fleetTotal = fleet.reduce((total, row) => total + row.quantity, 0);

const legalRows: [string, string][] = [
  ["Nom commercial", site.name],
  ["Raison sociale", site.legalName],
  ["Forme juridique", site.legalForm],
  ["Gérant", `M. ${site.manager.name}`],
  ["Registre du commerce", `${site.registration.registryCity}, n° ${site.registration.rc}`],
  ["Immatriculation", site.registration.label],
  ["ICE", site.ice],
  ["Identifiant fiscal", site.taxId],
  ["Taxe professionnelle", site.professionalTax],
  ["CNSS", site.cnss],
  ["Siège social", addressOneLine],
];

function Disclosure({ title, summary, children }: { title: string; summary: string; children: React.ReactNode }) {
  return (
    <details data-reveal className="disclosure border-t border-rule">
      <summary>
        <span className="flex flex-col gap-0.5">
          <h3 className="text-[1.1875rem] font-bold leading-snug">{title}</h3>
          <span className="text-[0.9375rem] text-slate">{summary}</span>
        </span>
        <span className="disclosure-icon flex h-11 w-11 shrink-0 items-center justify-center border-[1.5px] border-ink">
          <PlusIcon size={18} />
        </span>
      </summary>
      <div className="pb-7 pt-1">{children}</div>
    </details>
  );
}

export default function CompanyPage() {
  return (
    <>
      <section
        aria-labelledby="titre-entreprise-page"
        className="container-site grid items-end gap-x-[4.5rem] gap-y-10 pb-10 pt-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:pt-12"
      >
        <PageIntro
          id="titre-entreprise-page"
          marker="Entreprise"
          title={`${site.name}, ${site.legalName}`}
          lead={`Une entreprise de construction et d'aménagement de stations-service, créée en ${site.foundedYear} à Casablanca et active dans tout le Royaume.`}
        />
        <div className="flex flex-col gap-3.5">
          <Fascia />
          <p className="marker mt-2">Implantations</p>
          <p className="text-[1.875rem] font-extrabold leading-[1.1] tracking-[-0.02em]">Casablanca et Nouaceur</p>
          <dl className="grid gap-x-8 gap-y-4 text-graphite sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div>
              <dt className="font-semibold text-ink">Bureaux</dt>
              <dd>
                <address>
                  {officeLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Atelier</dt>
              <dd>
                <address>
                  <span className="block">{site.workshop.street}</span>
                  <span className="block">{site.workshop.city}</span>
                </address>
              </dd>
            </div>
          </dl>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm mt-1 self-start">
            Itinéraire vers les bureaux
            <ExternalArrow size={16} />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        </div>
      </section>

      <section aria-label="Repères" className="container-site pb-12">
        <dl className="enter grid grid-cols-2 gap-px border border-rule bg-rule lg:grid-cols-4" style={{ "--i": 3 } as React.CSSProperties}>
          {keyFacts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-2 bg-paper px-4 pb-6 pt-5 sm:px-6">
              <dt className="marker">{fact.label}</dt>
              <dd className="text-[1.25rem] font-bold leading-tight sm:text-2xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav aria-label="Sur cette page" className="container-site pb-12 lg:pb-14">
        <ul className="flex flex-wrap gap-2.5">
          {sections.map((section, index) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="chip flex min-h-11 items-center gap-2.5 border border-rule px-3.5 text-[0.9375rem] font-semibold"
              >
                <span className="font-mono text-xs text-orange-deep">{"ABCDEF"[index]}</span>
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* A — Présentation et activités */}
      <div id="presentation" className="scroll-mt-24">
        <SplitSection
          labelledBy="titre-presentation"
          className="border-t border-rule"
          heading={<SectionHeading id="titre-presentation" marker="A — Présentation" title="Ce que fait 4S" />}
        >
          <div className="flex flex-col gap-10">
            <div className="flex max-w-[44rem] flex-col gap-4">
              {presentation.paragraphs.map((paragraph) => (
                <p key={paragraph} className="first:text-[1.1875rem] first:leading-normal first:text-graphite">
                  {paragraph}
                </p>
              ))}
              <blockquote data-reveal className="mt-2 border-t border-rule pt-5">
                <p className="text-[1.375rem] font-bold leading-snug tracking-[-0.01em]">« {presentation.motto}&nbsp;»</p>
                <footer className="marker mt-3">La ligne de conduite de 4S</footer>
              </blockquote>
            </div>

            <div>
              <h3 className="marker mb-3.5">Cinq métiers</h3>
              <ul className="border-b border-rule">
                {expertises.map((expertise) => (
                  <li key={expertise.slug} data-reveal className="border-t border-rule">
                    <Link href={routes.expertise(expertise.slug)} className="row-link group flex min-h-[3.625rem] items-center gap-6 py-2">
                      <span className="w-8 shrink-0 font-mono text-[0.84375rem] text-orange-deep">{expertise.number}</span>
                      <span className="grow text-xl font-bold leading-snug group-hover:text-orange-deep">{expertise.title}</span>
                      <ArrowRight />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="marker mb-3.5">Prestations complémentaires</h3>
              <ul className="border-b border-rule">
                {complementaryServices.map((service) => (
                  <li key={service.slug} data-reveal className="flex flex-col gap-1 border-t border-rule py-4">
                    <span className="text-[1.125rem] font-bold leading-snug">{service.title}</span>
                    <span className="text-[0.96875rem] text-slate">{service.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SplitSection>
      </div>

      {/* B — Organisation */}
      <div id="organisation" className="scroll-mt-24">
        <SplitSection
          labelledBy="titre-organisation"
          className="bg-stone"
          heading={
            <SectionHeading id="titre-organisation" marker="B — Organisation" title="26 collaborateurs, quatre pôles">
              <p className="mt-1.5 max-w-[22.5rem] text-slate">
                Une équipe d&apos;un âge moyen de 32 ans, dirigée par M. {site.manager.name}, gérant et fondateur de l&apos;entreprise.
              </p>
            </SectionHeading>
          }
        >
          <ul data-reveal className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {organisation.map((group) => (
              <li key={group.title} className="flex flex-col gap-3 bg-stone p-6">
                <h3 className="text-[1.1875rem] font-bold leading-snug">{group.title}</h3>
                <ul className="flex flex-col gap-2 text-[0.96875rem] text-graphite">
                  {group.roles.map((role) => (
                    <li key={role} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.5625rem] h-1.5 w-1.5 shrink-0 bg-ink" />
                      {role}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </SplitSection>
      </div>

      {/* C — Moyens matériels */}
      <div id="moyens" className="scroll-mt-24">
        <SplitSection
          labelledBy="titre-moyens"
          heading={
            <SectionHeading id="titre-moyens" marker="C — Moyens" title="Véhicules, atelier et matériel de chantier">
              <p className="mt-1.5 max-w-[22.5rem] text-slate">
                Le parc de véhicules permet d&apos;intervenir sur tout le territoire&nbsp;; l&apos;atelier de Nouaceur prépare et répare.
              </p>
            </SectionHeading>
          }
        >
          <div className="border-b border-rule">
            <Disclosure title="Parc de véhicules" summary={`${fleetTotal} véhicules, dont un camion-grue à flèche télescopique`}>
              {/* Sans largeur minimale : le tableau tient dans un écran de téléphone, les intitulés passent à la ligne. */}
              <div>
                <table className="w-full border-collapse text-left text-[0.96875rem]">
                  <caption className="sr-only">Parc de véhicules de 4S</caption>
                  <thead>
                    <tr className="border-b border-rule">
                      <th scope="col" className="marker py-2.5 pr-4 font-medium">
                        Nombre
                      </th>
                      <th scope="col" className="marker py-2.5 pr-4 font-medium">
                        Véhicule
                      </th>
                      <th scope="col" className="marker py-2.5 font-medium">
                        Capacité maximale
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {fleet.map((row) => (
                      <tr key={row.vehicle} className="border-b border-rule last:border-0">
                        <td className="py-3 pr-4 font-mono">{row.quantity}</td>
                        <th scope="row" className="py-3 pr-4 font-semibold">
                          {row.vehicle}
                        </th>
                        <td className="whitespace-nowrap py-3">{row.capacity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Disclosure>

            <Disclosure title="Atelier de Nouaceur" summary="Réparation des flexibles, fabrication mécanique et chaudronnerie">
              <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
                {workshops.map((workshop) => (
                  <li key={workshop.name} className="flex flex-col gap-2">
                    <h4 className="font-bold">{workshop.name}</h4>
                    <ul className="flex flex-col gap-1 text-[0.96875rem] text-graphite">
                      {workshop.equipment.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </Disclosure>

            <Disclosure title="Matériel d'intervention sur station" summary="Outillage contrôlé, avec attestations de conformité">
              <div>
                <table className="w-full border-collapse text-left text-[0.96875rem]">
                  <caption className="sr-only">Matériel d&apos;intervention et organisme ayant délivré l&apos;attestation de conformité</caption>
                  <thead>
                    <tr className="border-b border-rule">
                      <th scope="col" className="marker py-2.5 pr-4 font-medium">
                        Matériel
                      </th>
                      <th scope="col" className="marker w-[38%] py-2.5 font-medium sm:w-[34%]">
                        Attestation de conformité
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {siteEquipment.map((row) => (
                      <tr key={row.item} className="border-b border-rule last:border-0">
                        <th scope="row" className="py-3 pr-4 font-semibold">
                          {row.item}
                        </th>
                        <td className="py-3 text-graphite">{row.attestation ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Disclosure>
          </div>
        </SplitSection>
      </div>

      {/* D — Hygiène, sécurité, environnement */}
      <section id="securite" aria-labelledby="titre-securite" className="on-dark scroll-mt-24 border-t-[3px] border-orange bg-ink text-paper">
        <div className="container-site flex flex-col gap-12 py-16 lg:py-20">
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]">
            <div className="flex flex-col gap-3.5">
              <p className="marker marker-orange">D — Sécurité</p>
              <h2 id="titre-securite" className="h-section max-w-[24rem]">
                Hygiène, sécurité et environnement
              </h2>
              <p className="mt-3 flex flex-col gap-1">
                <span className="marker">Objectif</span>
                <span className="text-[1.875rem] font-extrabold leading-[1.1] tracking-[-0.02em]">« {hse.objective}&nbsp;»</span>
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <p className="max-w-[44rem] text-[1.1875rem] leading-normal">{hse.statement}</p>
              <p className="marker">Politique HSE signée par le gérant le {hse.policyDate}</p>
              <ul className="grid gap-x-12 border-b border-rule-light md:grid-cols-2">
                {hse.commitments.map((commitment) => (
                  <li key={commitment} data-reveal className="flex gap-3.5 border-t border-rule-light py-4 text-fog">
                    <span aria-hidden="true" className="mt-[0.6875rem] h-1.5 w-1.5 shrink-0 bg-orange" />
                    {commitment}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {hse.practices.map((practice) => (
              <div key={practice.title} data-reveal className="flex flex-col gap-2">
                <h3 className="text-lg font-bold">{practice.title}</h3>
                <p className="text-[0.96875rem] text-fog">{practice.text}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-x-16 gap-y-10 border-t border-rule-light pt-10 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h3 className="marker">Résultats et distinctions</h3>
              <ul className="flex flex-col gap-5">
                {hse.results.map((result) => (
                  <li key={result.title} data-reveal className="flex flex-col gap-1">
                    <span className="font-mono text-[0.78125rem] text-orange-soft">{result.date}</span>
                    <span className="text-[1.125rem] font-bold leading-snug">{result.title}</span>
                    <span className="text-[0.96875rem] text-fog">{result.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="marker">Formations et habilitations</h3>
              <ul className="flex flex-col gap-2.5 text-fog">
                {hse.trainings.map((training) => (
                  <li key={training} data-reveal className="flex gap-3.5">
                    <span aria-hidden="true" className="mt-[0.6875rem] h-1.5 w-1.5 shrink-0 bg-orange" />
                    {training}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* E — Références */}
      <div id="references" className="scroll-mt-24">
        <SplitSection
          labelledBy="titre-references-entreprise"
          heading={
            <SectionHeading id="titre-references-entreprise" marker="E — Références" title="Ils ont confié des travaux à 4S">
              <p className="mt-1.5 max-w-[22.5rem] text-slate">
                Une clientèle de compagnies pétrolières&nbsp;: {oilClients.join(", ")}.
              </p>
              <Link href={routes.projects} className="link-arrow mt-1 self-start">
                Voir les réalisations
                <ArrowRight />
              </Link>
            </SectionHeading>
          }
        >
          <div className="flex flex-col gap-10">
            <div>
              <h3 className="marker mb-3.5">Attestations de référence</h3>
              <ul className="border-b border-rule">
                {referenceLetters.map((letter) => (
                  <li key={letter.client} data-reveal className="flex flex-col gap-1.5 border-t border-rule py-5">
                    <span className="font-mono text-[0.78125rem] text-orange-deep">{letter.date}</span>
                    <span className="h-item">
                      {letter.client}
                      {"clientFullName" in letter ? <span className="font-normal text-slate"> — {letter.clientFullName}</span> : null}
                    </span>
                    <span className="max-w-[40rem] text-slate">{letter.scope}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="marker mb-3.5">Références et fournisseurs</h3>
              <ul className="flex flex-wrap gap-2.5">
                {partners.map((partner) => (
                  <li key={partner} data-reveal className="border border-rule px-3.5 py-2 text-[0.96875rem] font-semibold">
                    {partner}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SplitSection>
      </div>

      {/* F — Identité légale */}
      <div id="identite" className="scroll-mt-24">
        <SplitSection
          labelledBy="titre-identite"
          className="bg-stone"
          heading={
            <SectionHeading id="titre-identite" marker="F — Identité" title="Informations légales">
              <ul className="mt-2.5 flex flex-col">
                <li>
                  <a href={site.links.companyListing} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    Fiche entreprise sur Charika
                    <ExternalArrow size={15} />
                    <span className="sr-only">(nouvel onglet)</span>
                  </a>
                </li>
                <li>
                  <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    Page LinkedIn
                    <ExternalArrow size={15} />
                    <span className="sr-only">(nouvel onglet)</span>
                  </a>
                </li>
              </ul>
            </SectionHeading>
          }
        >
          <dl className="border-b border-rule">
            {legalRows.map(([term, detail]) => (
              <div key={term} data-reveal className="flex flex-wrap gap-x-8 gap-y-0.5 border-t border-rule py-3.5">
                <dt className="marker w-60 shrink-0 leading-[2.2]">{term}</dt>
                <dd className="min-w-[min(100%,16rem)] flex-1 text-lg font-semibold">{detail}</dd>
              </div>
            ))}
          </dl>
        </SplitSection>
      </div>

      <RequestBand id="titre-demande-entreprise" />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: routes.home },
          { name: "Entreprise", path: routes.company },
        ])}
      />
    </>
  );
}
